param([int]$Port = 5173)
$ErrorActionPreference = 'Stop'
$installedNode = Get-Command node -ErrorAction SilentlyContinue
if ($installedNode) {
    $nodeDirectory = Split-Path $installedNode.Source
} else {
    $nodeDirectory = Join-Path $PSScriptRoot '..\tmp\portfolio-tools\node-v22.16.0-win-x64'
}
$nodeExecutable = Join-Path $nodeDirectory 'node.exe'
$npmCli = Join-Path $nodeDirectory 'node_modules\npm\bin\npm-cli.js'
if (!(Test-Path -LiteralPath $nodeExecutable) -or !(Test-Path -LiteralPath $npmCli)) {
    throw 'Install Node.js 22.12 or newer, reopen PowerShell, then run this script again.'
}
$previousPath = $env:PATH
Push-Location $PSScriptRoot
try {
    $env:PATH = $nodeDirectory + ';' + $env:PATH
    if (!(Test-Path -LiteralPath (Join-Path $PSScriptRoot 'node_modules'))) {
        & $nodeExecutable $npmCli ci
        if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
    }
    & $nodeExecutable $npmCli run dev -- --port $Port
} finally {
    Pop-Location
    $env:PATH = $previousPath
}
