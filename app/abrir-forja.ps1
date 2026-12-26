# Abre Forja como una aplicación: arranca el servidor sin ventana (si no está ya encendido) y abre su ventana propia.
# Lo usa el acceso directo que crea "Instalar Forja.bat". El servidor se apaga solo cuando nadie usa Forja durante 20 minutos.
# Con -SoloServidor (lo usa el arranque automático al iniciar Windows) solo enciende el servidor, sin abrir ventana
# y sin apagado automático: así Forja está siempre lista.
# Con -Pagina abre esa pantalla (por ejemplo, 'iphone').
param([switch]$SoloServidor, [ValidatePattern('^[a-z]*$')][string]$Pagina = '')
$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot

# El puerto sale de .env (PORT=...), como en el servidor; si no hay, el 3000.
$puerto = 3000
$envFile = Join-Path $raiz '.env'
if (Test-Path $envFile) {
  $m = Select-String -Path $envFile -Pattern '^\s*PORT\s*=\s*["'']?(\d+)["'']?\s*$' | Select-Object -First 1
  if ($m) { $puerto = [int]$m.Matches[0].Groups[1].Value }
}
$url = "http://localhost:$puerto/?origen=escritorio" + $(if ($Pagina) { "#/$Pagina" })

function Aviso($texto) {
  Add-Type -AssemblyName PresentationFramework
  [System.Windows.MessageBox]::Show($texto, 'Forja', 'OK', 'Warning') | Out-Null
}

function Encendida {
  # Se pregunta a 127.0.0.1 directamente: con "localhost", Windows puede tardar segundos probando antes IPv6.
  try { return (Invoke-WebRequest "http://127.0.0.1:$puerto/api/ping" -UseBasicParsing -TimeoutSec 2).Content -match 'forja' } catch { return $false }
}

# Comprueba que quien escucha en el puerto es node ejecutando un server.js, y no otro programa haciéndose pasar por Forja.
function EsNuestra {
  try {
    $id = (Get-NetTCPConnection -LocalPort $puerto -State Listen -ErrorAction Stop | Select-Object -First 1).OwningProcess
    $proc = Get-CimInstance Win32_Process -Filter "ProcessId = $id"
    return ($proc.ExecutablePath -match '\\node\.exe$') -and ($proc.CommandLine -match 'server\.js')
  } catch { return $true } # si Windows no deja comprobarlo, no se bloquea el arranque
}

# El servidor lee el código al arrancar. Si algún .js o lección es más nuevo que el proceso, está ejecutando una versión anterior.
# Solo se cierra si Windows confirma que es node con el server.js de Forja; ante la duda, se deja como está.
function CerrarSiEsAntigua {
  try {
    $id = (Get-NetTCPConnection -LocalPort $puerto -State Listen -ErrorAction Stop | Select-Object -First 1).OwningProcess
    $proc = Get-CimInstance Win32_Process -Filter "ProcessId = $id" -ErrorAction Stop
    if ($proc.ExecutablePath -notmatch '\\node\.exe$' -or $proc.CommandLine -notmatch 'src[\\/]servidor[\\/]server\.js') { return }
    $nuevo = Get-ChildItem (Join-Path $raiz 'src'), (Join-Path $raiz 'public') -Recurse -File -Include *.js, *.md, *.py |
      Where-Object { $_.LastWriteTime -le (Get-Date) } | # una fecha futura reiniciaría siempre
      Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if ($nuevo.LastWriteTime -le $proc.CreationDate) { return }
    Stop-Process -Id $id -Force -ErrorAction Stop
    Wait-Process -Id $id -Timeout 5 -ErrorAction SilentlyContinue
  } catch { } # si no se puede comprobar o cerrar, se abre la que hay
}

if (Encendida) { CerrarSiEsAntigua }
if (Encendida) {
  if (-not (EsNuestra)) { Aviso "Otro programa está usando el puerto $puerto. Ciérralo, o cambia PORT en el archivo .env de Forja."; exit 1 }
} else {
  $node = Get-Command node -ErrorAction SilentlyContinue
  if (-not $node) { Aviso 'No encuentro Node.js. Instálalo desde nodejs.org (versión LTS) y vuelve a abrir Forja.'; exit 1 }
  # 0 = no se apaga nunca; 20 = se apaga tras 20 minutos sin uso. Si el arranque automático está activado,
  # tampoco se apaga cuando la enciende el acceso directo: el usuario la quiere siempre lista.
  # Misma ruta que usa instalar.ps1 (desde el menú Inicio: GetFolderPath('Startup') puede venir vacío).
  $siempre = $SoloServidor -or (Test-Path (Join-Path ([Environment]::GetFolderPath('Programs')) 'Startup\Forja (servidor).lnk'))
  $env:FORJA_AUTO_STOP = if ($siempre) { '0' } else { '20' }
  Start-Process -FilePath $node.Source -ArgumentList 'src\servidor\server.js' -WorkingDirectory $raiz -WindowStyle Hidden
  $intentos = 0
  while (-not (Encendida) -and $intentos -lt 40) { Start-Sleep -Milliseconds 250; $intentos++ }
  if (-not (Encendida)) { Aviso 'Forja no ha arrancado. Abre iniciar.bat para ver qué error da.'; exit 1 }
}

if ($SoloServidor) { exit 0 }

# Ventana propia, sin barra del navegador. Edge viene con Windows; si no estuviera, se abre el navegador normal.
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if ($edge) { Start-Process -FilePath $edge -ArgumentList "--app=$url", '--window-size=1280,860' }
else { Start-Process $url }
