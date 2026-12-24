#requires -Version 7.0
param([switch]$SemInstalar, [switch]$Offline)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot/ambiente.ps1"
$config = Get-ConfiguracaoProjeto
if ($Offline) { $SemInstalar = $true }
& "$PSScriptRoot/diagnostico.ps1" -SemInstalar:$SemInstalar
$previousPath = $env:Path
$previousJava = $env:JAVA_HOME
$previousAnalytics = $env:NG_CLI_ANALYTICS
$previousMaven = $env:MAVEN_OPTS
$settings = $null
$cache = Join-Path (Split-Path $PSScriptRoot) '.cache'
New-Item -ItemType Directory -Force -Path $cache | Out-Null
$lock = [IO.File]::Open("$cache/build.lock",'OpenOrCreate','ReadWrite','None')
$mudouPasta = $false
$senhaLocal = $env:DB_PASSWORD
try {
    # Nao repasse a senha da aplicacao a npm, Maven ou seus subprocessos.
    Remove-Item Env:DB_PASSWORD -ErrorAction SilentlyContinue
    Push-Location -LiteralPath $config.Frontend
    $mudouPasta = $true
    $env:JAVA_HOME = Split-Path (Split-Path (Get-FerramentaProjeto JAVA_HOME java.exe))
    $nodeDir = Split-Path (Get-FerramentaProjeto NODE_HOME node.exe)
    $mavenDir = Split-Path (Get-FerramentaProjeto MAVEN_HOME mvn.cmd)
    $env:Path = "$nodeDir;$mavenDir;$env:JAVA_HOME\bin;$env:Path"
    $env:NG_CLI_ANALYTICS = 'false'
    node -v
    if ($LASTEXITCODE) { throw 'Node indisponível' }
    mvn.cmd -v
    if ($LASTEXITCODE) { throw 'Maven indisponível' }
    if (!$SemInstalar) {
        npm.cmd ci
        if ($LASTEXITCODE) { throw 'Dependências do Angular indisponíveis' }
    }
    npm.cmd test
    if ($LASTEXITCODE) { throw 'Falha nos testes Angular' }
    npm.cmd run build
    if ($LASTEXITCODE -or !(Test-Path -LiteralPath "$($config.Web)/index.html")) { throw 'Build Angular incompleto' }
    Set-Location -LiteralPath $config.Servico
    $options = @('-B','-ntp',"-Dmaven.repo.local=$cache/maven")
    if ($Offline) { $options += '-o' }
    if ($env:HTTPS_PROXY -and !(Test-Path "$HOME/.m2/settings.xml")) {
        $proxy = [uri]$env:HTTPS_PROXY
        if ($proxy.Scheme -eq 'http' -and !$proxy.UserInfo) {
            $settings = "$cache/proxy-$PID.xml"
            "<settings><proxies><proxy><id>session</id><active>true</active><protocol>http</protocol><host>$($proxy.Host)</host><port>$($proxy.Port)</port></proxy></proxies></settings>" | Set-Content $settings -Encoding utf8
            $options += @('-s',$settings)
            if ($IsWindows -and $env:MAVEN_OPTS -notmatch 'trustStore') {
                $env:MAVEN_OPTS = "$previousMaven -Djavax.net.ssl.trustStoreType=Windows-ROOT -Djavax.net.ssl.trustStore=NONE"
            }
        }
    }
    mvn.cmd @options clean verify
    if ($LASTEXITCODE) { throw 'Falha no Maven' }
    $zip = [IO.Compression.ZipFile]::OpenRead($config.Jar)
    try {
        foreach ($arquivo in Get-ChildItem -LiteralPath $config.Web -File -Recurse -Force) {
            $relativo = [IO.Path]::GetRelativePath($config.Web, $arquivo.FullName).Replace('\','/')
            $entrada = $zip.GetEntry("BOOT-INF/classes/static/$relativo")
            if (!$entrada) { throw "Recurso ausente no JAR: $relativo" }
            $stream = $entrada.Open()
            try {
                if ((Get-FileHash -InputStream $stream).Hash -ne (Get-FileHash -LiteralPath $arquivo.FullName).Hash) {
                    throw "Conteúdo divergente no JAR: $($arquivo.Name)"
                }
            } finally { $stream.Dispose() }
        }
    } finally { $zip.Dispose() }
    Get-FileHash -LiteralPath $config.Jar -Algorithm SHA256
} finally {
    $env:DB_PASSWORD = $senhaLocal
    $senhaLocal = $null
    if ($mudouPasta) { Pop-Location }
    $env:Path = $previousPath
    $env:JAVA_HOME = $previousJava
    $env:NG_CLI_ANALYTICS = $previousAnalytics
    $env:MAVEN_OPTS = $previousMaven
    $lock.Dispose()
    if ($settings -and (Test-Path $settings)) { Remove-Item -LiteralPath $settings }
}
