# Crea los accesos directos de Forja en el escritorio y en el menú Inicio. Se puede ejecutar otra vez sin problema.
# También pregunta si Forja debe arrancar sola al iniciar Windows (o lo decide -ArranqueAutomatico / -SinArranqueAutomatico).
param([switch]$ArranqueAutomatico, [switch]$SinArranqueAutomatico)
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
# Aislamiento de los ejercicios: Python y Java se ejecutan en un AppContainer de Windows, que necesita leer
# sus carpetas de instalación (permiso de solo lectura para las apps encerradas; ver scripts/preparar-jaula.js).
if (Get-Command node -ErrorAction SilentlyContinue) {
  & node (Join-Path $raiz 'scripts\preparar-jaula.js')
  if ($LASTEXITCODE -ne 0) { Write-Warning 'No se pudo preparar el aislamiento: los retos de Python y Java no se ejecutarán hasta que funcione "npm run preparar-jaula".' }
}

Write-Host 'Listo: tienes Forja en el escritorio y en el menú Inicio.' -ForegroundColor Green
Write-Host 'Ábrela desde ahí: se abrirá en su propia ventana, como una app.'

# Arranque automático: un acceso directo en la carpeta Inicio de Windows enciende el servidor oculto al entrar en tu sesión.
# Se calcula desde el menú Inicio: si la carpeta Inicio aún no existe, GetFolderPath('Startup') devuelve una cadena vacía.
$carpetaInicio = Join-Path ([Environment]::GetFolderPath('Programs')) 'Startup'
$inicio = Join-Path $carpetaInicio 'Forja (servidor).lnk'
if ($ArranqueAutomatico) { $quiere = $true }
elseif ($SinArranqueAutomatico) { $quiere = $false }
else {
  Write-Host ''
  $respuesta = Read-Host '¿Quieres que Forja arranque sola al encender Windows y esté siempre lista? (S/N)'
  $quiere = $respuesta -match '^\s*[sSyY]'
}

if ($quiere) {
  New-Item -ItemType Directory -Force -Path $carpetaInicio | Out-Null
  $acceso = $shell.CreateShortcut($inicio)
  $acceso.TargetPath = $powershell
  $acceso.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$abrir`" -SoloServidor"
  $acceso.WorkingDirectory = $raiz
  $acceso.IconLocation = "$icono,0"
  $acceso.Description = 'Enciende el servidor de Forja al iniciar Windows'
  $acceso.WindowStyle = 7
  $acceso.Save()
  # Se enciende ya, para no tener que reiniciar el equipo.
  & $powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File $abrir -SoloServidor
  Write-Host 'Arranque automático activado: Forja se encenderá sola cada vez que entres en Windows.' -ForegroundColor Green
  Write-Host 'Para quitarlo, vuelve a ejecutar "Instalar Forja.bat" y responde N.'
} elseif (Test-Path $inicio) {
  Remove-Item $inicio -Confirm:$false
  Write-Host 'Arranque automático quitado: Forja ya no se encenderá sola.'
}
