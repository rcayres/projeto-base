param([string]$BaseUrl, [string]$MensagemEsperada)
$ErrorActionPreference = 'Stop'
if (!$BaseUrl) {
    . "$PSScriptRoot/ambiente.ps1"
    $BaseUrl = "http://127.0.0.1:$((Get-ConfiguracaoProjeto).PortaApi)"
}
$BaseUrl = $BaseUrl.TrimEnd('/')
$opcoes = @{ TimeoutSec = 10; MaximumRedirection = 0; UseBasicParsing = $true }
if ((Invoke-RestMethod "$BaseUrl/actuator/health" @opcoes).status -ne 'UP') { throw 'Saude invalida' }
function Get-SaudacaoJson([string]$Caminho) {
    $api = Invoke-WebRequest "$BaseUrl$Caminho" @opcoes
    if ($api.StatusCode -ne 200 -or $api.Headers['Content-Type'] -notmatch 'application/json') {
        throw "Contrato HTTP incorreto em $Caminho."
    }
    [Text.Encoding]::UTF8.GetString($api.RawContentStream.ToArray()) | ConvertFrom-Json
}
$corpo = Get-SaudacaoJson '/api/saudacao/1'
if (($corpo.id -isnot [long] -and $corpo.id -isnot [int]) -or $corpo.id -ne 1 -or
    $corpo.descricao -isnot [string] -or [string]::IsNullOrWhiteSpace($corpo.descricao)) {
    throw 'Esperados id numerico 1 e descricao preenchida.'
}
$legado = Get-SaudacaoJson '/api/saudacao'
if ($legado.mensagem -isnot [string] -or !$corpo.descricao.Equals($legado.mensagem)) {
    throw 'Saudacao por ID e mensagem legada divergentes.'
}
if ($MensagemEsperada -and !$corpo.descricao.Equals($MensagemEsperada)) {
    throw 'Descricao divergente do valor esperado.'
}
$html = Invoke-WebRequest "$BaseUrl/" @opcoes
if ($html.StatusCode -ne 200 -or $html.Content -notmatch '<app-root' -or
    $html.Content -notmatch 'src="(?:\./|/)?(main(?:-[a-z0-9_-]+)?\.js)"') { throw 'HTML Angular ausente ou incompleto' }
$arquivo = $Matches[1]
$javascript = Invoke-WebRequest "$BaseUrl/$arquivo" @opcoes
if ($javascript.StatusCode -ne 200 -or !$javascript.RawContentLength -or $javascript.Headers['Content-Type'] -notmatch 'javascript') {
    throw 'Bundle Angular indisponivel ou com tipo incorreto'
}
Write-Output 'Saude, saudacao por ID 1, API legada, HTML e JavaScript verificados. Valide a interacao visual separadamente.'
