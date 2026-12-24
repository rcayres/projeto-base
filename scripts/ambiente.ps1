# Funções compartilhadas. Carregar este arquivo não inicia processos.
function Get-ConfiguracaoProjeto {
    $raiz = Split-Path $PSScriptRoot
    $pastas = Get-ChildItem -LiteralPath $raiz -Directory
    $servicos = @($pastas | Where-Object { $_.Name -like '*-service' -or $_.Name -eq 'backend' })
    $interfaces = @($pastas | Where-Object { $_.Name -like '*-frontend' -or $_.Name -eq 'frontend' })
    if ($servicos.Count -ne 1 -or $interfaces.Count -ne 1 -or $servicos[0].LinkType -or $interfaces[0].LinkType) {
        throw 'Esperado um modulo de servico e um de frontend na raiz, sem links.'
    }
    $servico = $servicos[0].FullName
    $interfaceWeb = $interfaces[0].FullName
    $pom = ([xml](Get-Content -LiteralPath "$servico/pom.xml" -Raw -Encoding UTF8)).project
    $angular = Get-Content -LiteralPath "$interfaceWeb/angular.json" -Raw -Encoding UTF8 | ConvertFrom-Json
    $proxy = Get-Content -LiteralPath "$interfaceWeb/proxy.json" -Raw -Encoding UTF8 | ConvertFrom-Json
    $projetos = @($angular.projects.PSObject.Properties)
    if ($projetos.Count -ne 1) { throw 'Esperado um projeto Angular.' }
    $tarefas = $projetos[0].Value.architect
    $saida = $tarefas.build.options.outputPath
    $porta = ([uri]$proxy.'/api/**'.target).Port
    $portaWeb = if ($tarefas.serve.options.port) { [int]$tarefas.serve.options.port } else { 4200 }
    if ($porta -lt 1024 -or $portaWeb -lt 1024 -or $portaWeb -gt 65535 -or $porta -eq $portaWeb) {
        throw 'Verifique as portas do proxy e do servidor Angular.'
    }
    $versao = $pom.version
    $artefato = $pom.artifactId
    if ($versao -notmatch '^[0-9][A-Za-z0-9.+-]*$' -or $artefato -notmatch '^[A-Za-z0-9][A-Za-z0-9_.-]*$' -or
        $saida -notmatch '^dist/[A-Za-z0-9][A-Za-z0-9_.-]*$') { throw 'Identificador, versao ou saida Angular invalida.' }
    [pscustomobject]@{
        Raiz = $raiz
        Versao = $versao
        Artefato = $artefato
        ProjetoAngular = $projetos[0].Name
        PortaApi = $porta
        PortaWeb = $portaWeb
        Jdk = [int]$pom.properties.'java.version'
        Servico = $servico
        Frontend = $interfaceWeb
        Jar = "$servico/target/$versao/$artefato-$versao.jar"
        Web = "$interfaceWeb/$saida/browser"
    }
}

function Get-FerramentaProjeto([string]$Variavel, [string]$Nome) {
    $relativo = if ($Variavel -eq 'NODE_HOME') { $Nome } else { "bin/$Nome" }
    foreach ($nivel in 'User','Process','Machine') {
        $pasta = [Environment]::GetEnvironmentVariable($Variavel, $nivel)
        if ($pasta -and (Test-Path -LiteralPath "$pasta/$relativo" -PathType Leaf)) {
            return (Get-Item -LiteralPath "$pasta/$relativo").FullName
        }
    }
    $comando = Get-Command $Nome -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if (!$comando) { throw "Nao encontrado: $Nome. Confira $Variavel e PATH." }
    return $comando.Source
}

function Assert-PortaLivre([int]$Numero) {
    $teste = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,$Numero)
    try { $teste.Start() }
    catch { throw "Porta $Numero indisponivel. Escolha outra com -Porta." }
    finally { $teste.Stop() }
}
