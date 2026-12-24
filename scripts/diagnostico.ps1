#requires -Version 7.0
param([ValidateRange(1024,65535)][int]$Porta, [switch]$SemInstalar)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot/ambiente.ps1"
$config = Get-ConfiguracaoProjeto
$frontend = $config.Frontend
$java = Get-FerramentaProjeto JAVA_HOME java.exe
$node = Get-FerramentaProjeto NODE_HOME node.exe
$mvn = Get-FerramentaProjeto MAVEN_HOME mvn.cmd
$jdk = Split-Path (Split-Path $java)
$nodeHome = Split-Path $node
$maven = Split-Path (Split-Path $mvn)
Write-Host "PowerShell $($PSVersionTable.PSVersion). Projeto $($config.Artefato) $($config.Versao). Angular $($config.ProjetoAngular)."
foreach ($executavel in $java,$node,$mvn) {
    $nome = Split-Path $executavel -Leaf
    $atual = (Get-Command $nome -ErrorAction SilentlyContinue | Select-Object -First 1).Source
    Write-Host "Selecionado: $executavel"
    if ($atual -ne $executavel) { Write-Warning "PATH da sessao diferente para $nome. O build usa a selecao acima." }
}
if (!(Test-Path -LiteralPath "$jdk/bin/javac.exe") -or
    !(Select-String -LiteralPath "$jdk/release" -Pattern ('^JAVA_VERSION="' + $config.Jdk + '(\.|")') -Quiet)) {
    throw "Selecione o JDK $($config.Jdk) completo em JAVA_HOME."
}
$nodeVersion = [version](Get-Item -LiteralPath $node).VersionInfo.ProductVersion
if (!(($nodeVersion.Major -eq 22 -and $nodeVersion -ge [version]'22.22.3') -or
      ($nodeVersion.Major -eq 24 -and $nodeVersion -ge [version]'24.15.0') -or $nodeVersion.Major -eq 26)) {
    throw "Node $nodeVersion fora da matriz do Angular 22."
}
if (!(Test-Path -LiteralPath "$nodeHome/npm.cmd")) { throw 'npm.cmd ausente na pasta do Node.' }
$npm = (Get-Content -LiteralPath "$nodeHome/node_modules/npm/package.json" -Raw | ConvertFrom-Json).version
$core = @(Get-ChildItem -LiteralPath "$maven/lib" -Filter 'maven-core-*.jar')
if ($core.Count -ne 1 -or $core[0].Name -notmatch '^maven-core-(\d+\.\d+\.\d+)\.jar$' -or
    [version]$Matches[1] -lt [version]'3.6.3') { throw 'Esperado Maven 3.6.3 ou superior.' }
Write-Host "Node $nodeVersion, npm $npm, Maven $($Matches[1]), JDK $($config.Jdk)"
$pacote = Get-Content -LiteralPath "$frontend/package.json" -Raw | ConvertFrom-Json
$lock = Get-Content -LiteralPath "$frontend/package-lock.json" -Raw | ConvertFrom-Json -AsHashtable
if ($config.Versao -ne $pacote.version -or $pacote.version -ne $lock.version -or
    $lock.packages[''].version -ne $pacote.version) { throw 'Versoes divergentes entre POM, package.json e lockfile.' }
if ($SemInstalar) {
    foreach ($grupo in 'dependencies','devDependencies') {
        foreach ($dep in $pacote.$grupo.PSObject.Properties.Name) {
            $chave = "node_modules/$dep"
            $instalada = Get-Content -LiteralPath "$frontend/$chave/package.json" -Raw | ConvertFrom-Json
            if ($instalada.version -ne $lock.packages[$chave].version) { throw "Versao local divergente: $dep" }
        }
    }
}
Write-Host "Portas configuradas: API $($config.PortaApi), Angular $($config.PortaWeb). JAR presente: $(Test-Path -LiteralPath $config.Jar)"
if ($Porta) {
    Assert-PortaLivre $Porta
    Write-Host "Porta local $Porta livre neste instante."
}
