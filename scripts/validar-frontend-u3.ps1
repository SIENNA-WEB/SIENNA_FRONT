$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$folder = Join-Path (Get-Location) ('docs/evidencias/qa-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $folder -Force | Out-Null
function Invoke-Check([string]$name,[string[]]$cmdArgs) {
    Write-Host "=== $name ===" -ForegroundColor Cyan
    $old = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    & npm.cmd @cmdArgs 2>&1 | Tee-Object -FilePath (Join-Path $folder "$name.txt") | Out-Host
    $code = $LASTEXITCODE
    $ErrorActionPreference = $old
    Add-Content -Path (Join-Path $folder 'resultados.txt') -Value "$name : exit=$code"
    return ($code -eq 0)
}
node --version | Set-Content (Join-Path $folder 'entorno.txt')
git rev-parse --short HEAD | Add-Content (Join-Path $folder 'entorno.txt')
$test = Invoke-Check 'unitarias' @('test','--','--watch=false')
$dev = Invoke-Check 'build-development' @('run','build','--','--configuration','development')
$prod = Invoke-Check 'build-production' @('run','build','--','--configuration','production')
Write-Host "Evidencias guardadas en $folder"
if (-not ($test -and $dev -and $prod)) { Write-Host 'Hay comprobaciones pendientes de corregir.' -ForegroundColor Yellow; exit 1 }
Write-Host 'Pruebas y builds aprobados.' -ForegroundColor Green
