param(
    [ValidateRange(1024,65535)][int]$Porta,
    [switch]$SemBuild,
    [switch]$SemInstalar,
    [switch]$Offline,
    [switch]$AbrirNavegador,
    [string]$MensagemEsperada
)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
. "$PSScriptRoot/ambiente.ps1"
$config = Get-ConfiguracaoProjeto
if (!$Porta) { $Porta = $config.PortaApi }
$url = "http://127.0.0.1:$Porta"
Assert-PortaLivre $Porta
if (!$env:DB_URL -and (Select-String -LiteralPath "$($config.Servico)/src/main/resources/application-local.yml" -SimpleMatch 'jdbc:postgresql://localhost:5432/' -Quiet)) {
    $tcp = [Net.Sockets.TcpClient]::new()
    try {
        if (!$tcp.ConnectAsync('localhost',5432).Wait(3000)) { throw 'Timeout' }
    } catch { throw 'PostgreSQL inacessivel em localhost:5432. Confira o servico e a porta.' }
    finally { $tcp.Dispose() }
}
if (!$SemBuild) { & "$PSScriptRoot/build.ps1" -SemInstalar:$SemInstalar -Offline:$Offline }
if (!(Test-Path -LiteralPath $config.Jar -PathType Leaf)) { throw 'JAR ausente. Execute scripts/build.ps1 antes de iniciar.' }
$java = Get-FerramentaProjeto JAVA_HOME java.exe
$inicio = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$dir = "$($config.Raiz)/.cache/local/$Porta/$inicio-$PID"
New-Item -ItemType Directory -Path $dir -ErrorAction Stop | Out-Null
# A instancia usa sua propria copia para nao bloquear o proximo clean do Maven.
$jar = Join-Path $dir (Split-Path $config.Jar -Leaf)
Copy-Item -LiteralPath $config.Jar -Destination $jar -ErrorAction Stop
function Get-JarSha256([string]$Caminho) {
    $sha = [Security.Cryptography.SHA256]::Create()
    try {
        $arquivo = [IO.File]::OpenRead($Caminho)
        try { return [BitConverter]::ToString($sha.ComputeHash($arquivo)).Replace('-', '') }
        finally { $arquivo.Dispose() }
    } finally { $sha.Dispose() }
}
$hash = Get-JarSha256 $jar
if ($hash -ne (Get-JarSha256 $config.Jar)) { throw 'JAR alterado durante a copia.' }
$saida = Join-Path $dir 'local.log'
$erros = Join-Path $dir 'local-error.log'
$registro = Join-Path $dir 'instancia.json'
Assert-PortaLivre $Porta
$opcoes = @{
    FilePath = $java
    ArgumentList = @('-jar',('"' + $jar + '"'),'--spring.profiles.active=local','--server.address=127.0.0.1',"--server.port=$Porta")
    WorkingDirectory = $config.Raiz
    RedirectStandardOutput = $saida
    RedirectStandardError = $erros
    NoNewWindow = $true
    PassThru = $true
}
if ($env:DB_PASSWORD) {
    $processo = Start-Process @opcoes
} else {
    $senha = Read-Host 'Senha local do PostgreSQL (DB_PASSWORD)' -AsSecureString
    try {
        if (!$senha -or !$senha.Length) { throw 'DB_PASSWORD obrigatoria.' }
        $credencial = [PSCredential]::new('local', $senha)
        if ($PSVersionTable.PSVersion -ge [version]'7.4') {
            $opcoes.Environment = @{ DB_PASSWORD = $credencial.GetNetworkCredential().Password }
            try { $processo = Start-Process @opcoes }
            finally { $opcoes.Environment.Clear() }
        } else {
            # Windows PowerShell nao possui Start-Process -Environment.
            try {
                $env:DB_PASSWORD = $credencial.GetNetworkCredential().Password
                $processo = Start-Process @opcoes
            } finally { Remove-Item Env:DB_PASSWORD -ErrorAction SilentlyContinue }
        }
    } finally {
        $credencial = $null
        if ($senha) { $senha.Dispose() }
    }
}
Write-Host "PID Java $($processo.Id), versao $($config.Versao), porta $Porta. Logs: $dir"
$dados = [ordered]@{
    pid = $processo.Id
    inicioUtc = $processo.StartTime.ToUniversalTime().ToString('o')
    versao = $config.Versao
    porta = $Porta
    jar = $jar
    sha256 = $hash
    estado = 'iniciando'
}
try {
    $dados | ConvertTo-Json | Set-Content -LiteralPath $registro -Encoding utf8
    $limite = (Get-Date).AddSeconds(90)
    do {
        if ($processo.HasExited) { throw "Java saiu com codigo $($processo.ExitCode). Consulte $dir" }
        try { $health = Invoke-RestMethod "$url/actuator/health" -TimeoutSec 2 -UseBasicParsing }
        catch { $health = $null }
        if ($health.status -eq 'UP' -and (Select-String -LiteralPath $saida -Pattern 'Started Application in ' -Quiet)) { break }
        Start-Sleep -Seconds 1
    } while ((Get-Date) -lt $limite)
    if ($health.status -ne 'UP' -or !(Select-String -LiteralPath $saida -Pattern 'Started Application in ' -Quiet)) {
        throw "Inicializacao nao confirmada. Verifique $dir"
    }
    & "$PSScriptRoot/smoke.ps1" -BaseUrl $url -MensagemEsperada $MensagemEsperada
    if ($processo.HasExited) { throw "Java encerrou durante o teste. Consulte $dir" }
    $dados.estado = 'smoke-aprovado'
    $dados | ConvertTo-Json | Set-Content -LiteralPath $registro -Encoding utf8
    if ($AbrirNavegador) {
        try { Start-Process -FilePath $url }
        catch { Write-Host "Nao foi possivel abrir o navegador. Acesse $url manualmente." }
    }
    Write-Host "Acesse $url . Mantenha esta janela aberta. Para encerrar manualmente, use Ctrl+C e confira o PID."
    while (!$processo.HasExited) { Start-Sleep -Seconds 1 }
    if ($processo.ExitCode) { throw "Java encerrou com codigo $($processo.ExitCode). Consulte $dir" }
} finally {
    if ($processo.HasExited) {
        $dados.estado = 'encerrado'
        $dados.codigoSaida = $processo.ExitCode
    } else {
        $dados.estado = 'sem-monitoramento'
        Write-Warning "Verifique o PID $($processo.Id) antes de encerrar a instancia. Nao foi enviado comando de parada."
    }
    $dados | ConvertTo-Json | Set-Content -LiteralPath $registro -Encoding utf8
    $processo.Dispose()
}
