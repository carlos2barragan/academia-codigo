# Crea los accesos directos de Forja en el escritorio y en el menú Inicio. Se puede ejecutar otra vez sin problema.
$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot
$abrir = Join-Path $PSScriptRoot 'abrir-forja.ps1'
$icono = Join-Path $PSScriptRoot 'forja.ico'
$powershell = Join-Path $env:WINDIR 'System32\WindowsPowerShell\v1.0\powershell.exe'

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Warning 'No encuentro Node.js. Instálalo desde nodejs.org (versión LTS) antes de abrir Forja.'
}

$shell = New-Object -ComObject WScript.Shell
foreach ($carpeta in @([Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('Programs'))) {
  $acceso = $shell.CreateShortcut((Join-Path $carpeta 'Forja.lnk'))
  $acceso.TargetPath = $powershell
  $acceso.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$abrir`""
  $acceso.WorkingDirectory = $raiz
  $acceso.IconLocation = "$icono,0"
  $acceso.Description = 'Forja de código'
  $acceso.WindowStyle = 7   # minimizada: la consola de PowerShell no llega a verse
  $acceso.Save()
}

Write-Host ''
Write-Host 'Listo: tienes Forja en el escritorio y en el menú Inicio.' -ForegroundColor Green
Write-Host 'Ábrela desde ahí: se abrirá en su propia ventana, como una app.'
