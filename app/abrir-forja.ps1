# Abre Forja como una aplicación: arranca el servidor sin ventana (si no está ya encendido) y abre su ventana propia.
# Lo usa el acceso directo que crea "Instalar Forja.bat". El servidor se apaga solo cuando nadie usa Forja durante 20 minutos.
$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot

# El puerto sale de .env (PORT=...), como en el servidor; si no hay, el 3000.
$puerto = 3000
$envFile = Join-Path $raiz '.env'
if (Test-Path $envFile) {
  $m = Select-String -Path $envFile -Pattern '^\s*PORT\s*=\s*["'']?(\d+)["'']?\s*$' | Select-Object -First 1
  if ($m) { $puerto = [int]$m.Matches[0].Groups[1].Value }
}
$url = "http://localhost:$puerto/"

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

if (Encendida) {
  if (-not (EsNuestra)) { Aviso "Otro programa está usando el puerto $puerto. Ciérralo, o cambia PORT en el archivo .env de Forja."; exit 1 }
} else {
  $node = Get-Command node -ErrorAction SilentlyContinue
  if (-not $node) { Aviso 'No encuentro Node.js. Instálalo desde nodejs.org (versión LTS) y vuelve a abrir Forja.'; exit 1 }
  $env:FORJA_AUTO_STOP = '20'
  Start-Process -FilePath $node.Source -ArgumentList 'src\servidor\server.js' -WorkingDirectory $raiz -WindowStyle Hidden
  $intentos = 0
  while (-not (Encendida) -and $intentos -lt 40) { Start-Sleep -Milliseconds 250; $intentos++ }
  if (-not (Encendida)) { Aviso 'Forja no ha arrancado. Abre iniciar.bat para ver qué error da.'; exit 1 }
}

# Ventana propia, sin barra del navegador. Edge viene con Windows; si no estuviera, se abre el navegador normal.
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if ($edge) { Start-Process -FilePath $edge -ArgumentList "--app=$url", '--window-size=1280,860' }
else { Start-Process $url }
