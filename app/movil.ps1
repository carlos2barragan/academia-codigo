# Activa o apaga el uso de Forja desde el iPhone (u otro móvil) en la red de casa.
# Lo abre "Forja en el iPhone.bat". Pide permiso de administrador solo para la regla del cortafuegos de Windows:
# deja entrar al puerto de Forja desde tu propia red. Si Node.js ya tenía permiso en esa red, no añade nada.
# Forja guarda en qué red se activó y solo escucha en ella: en otra Wi-Fi se queda cerrada.
param([switch]$Regla, [switch]$Quitar, [int]$Puerto = 3000)
$ErrorActionPreference = 'Stop'
$nombre = 'Forja en el movil'
$raiz = Split-Path -Parent $PSScriptRoot

# Esta parte corre en la ventana de administrador.
if ($Regla) {
  Get-NetFirewallRule -DisplayName $nombre -ErrorAction SilentlyContinue | Remove-NetFirewallRule
  if (-not $Quitar) {
    New-NetFirewallRule -DisplayName $nombre -Direction Inbound -Action Allow -Protocol TCP -LocalPort $Puerto -Profile Private -RemoteAddress LocalSubnet | Out-Null
  }
  exit 0
}

$envFile = Join-Path $raiz '.env'
if (Test-Path $envFile) {
  $m = Select-String -Path $envFile -Pattern '^\s*PORT\s*=\s*["'']?(\d+)["'']?\s*$' | Select-Object -First 1
  if ($m) { $Puerto = [int]$m.Matches[0].Groups[1].Value }
}

function Cortafuegos([switch]$Quitar) {
  $orden = "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`" -Regla -Puerto $Puerto"
  if ($Quitar) { $orden += ' -Quitar' }
  try {
    $p = Start-Process "$PSHOME\powershell.exe" -Verb RunAs -ArgumentList $orden -WindowStyle Hidden -Wait -PassThru
    return $p.ExitCode -eq 0
  } catch { return $false } # se respondió "No" a la pregunta de Windows
}

$datos = Join-Path $raiz 'data'
$archivo = Join-Path $datos 'movil.json'
if ((Test-Path $envFile) -and (Select-String -Path $envFile -Pattern '^\s*HOST\s*=\s*\S' -Quiet)) {
  Write-Host '  En .env está definido HOST: Forja ya está abierta a la red a mano y este ajuste no se usa.'
  exit 1
}
$activo = (Test-Path $archivo) -and ((Get-Content $archivo -Raw) -match '"activo"\s*:\s*true')

Write-Host ''
Write-Host '  Forja en el iPhone'
Write-Host '  ------------------'
if ($activo) {
  $r = Read-Host '  Ya está activado. Escribe A para apagarlo, o pulsa Intro para ver el código'
  if ($r -match '^\s*a') {
    [IO.File]::WriteAllText($archivo, '{"activo":false}')
    if (Cortafuegos -Quitar) { Write-Host '  Apagado. Forja vuelve a funcionar solo en este ordenador.' }
    else { Write-Host '  Apagado. La regla del cortafuegos sigue puesta porque no diste permiso, pero ya no hay nada escuchando.' }
    exit 0
  }
}

# ¿Qué dice ya el cortafuegos sobre Node.js en la red a la que está conectado este equipo?
Write-Host '  Mirando la red y el cortafuegos...'
# (ConvertFrom-Json devuelve la lista entera como un solo objeto: se recorre para separarla.)
$conectadas = @((& (Join-Path $PSScriptRoot 'redes.ps1')) | ConvertFrom-Json | ForEach-Object { $_ })
if (-not $conectadas.Count) { Write-Host '  Este ordenador no está conectado a ninguna red. Conéctalo a tu Wi-Fi y vuelve a abrir este archivo.'; exit 1 }
$redes = @($conectadas | ForEach-Object { $_.tipo })
$nodeExe = (Get-Command node -ErrorAction SilentlyContinue).Source
$reglasNode = @(if ($nodeExe) {
  Get-NetFirewallApplicationFilter -Program $nodeExe -ErrorAction SilentlyContinue | Get-NetFirewallRule |
    Where-Object { "$($_.Enabled)" -eq 'True' -and "$($_.Direction)" -eq 'Inbound' }
})
function ReglaPara($accion, $red) { @($reglasNode | Where-Object { "$($_.Action)" -eq $accion -and "$($_.Profile)" -match "Any|$red" }).Count -gt 0 }
$abierto = $redes.Count -gt 0 -and @($redes | Where-Object { -not (ReglaPara 'Allow' $_) }).Count -eq 0
$bloqueado = @($redes | Where-Object { ReglaPara 'Block' $_ }).Count -gt 0

$reglaForja = Get-NetFirewallRule -DisplayName $nombre -ErrorAction SilentlyContinue
$puertoRegla = if ($reglaForja) { ($reglaForja | Get-NetFirewallPortFilter).LocalPort } else { $null }
if (-not $abierto -and $puertoRegla -ne "$Puerto") {
  Write-Host '  Windows te va a pedir permiso para dejar entrar a tu móvil desde la red de casa. Pulsa Sí.'
  if (-not (Cortafuegos)) { Write-Host '  Sin ese permiso el móvil no puede conectarse. No se ha activado nada.'; exit 1 }
}

New-Item -ItemType Directory -Force $datos | Out-Null
# Se autoriza la red de ahora. Si ya había otras autorizadas (casa y trabajo, por ejemplo), se conservan.
$autorizadas = @($conectadas | ForEach-Object { $_.id })
if ($activo) { try { $autorizadas += @((Get-Content $archivo -Raw | ConvertFrom-Json).redes) } catch { } }
$ajuste = [pscustomobject]@{ activo = $true; redes = @($autorizadas | Where-Object { $_ } | Select-Object -Unique) }
[IO.File]::WriteAllText($archivo, (ConvertTo-Json -InputObject $ajuste -Compress))

if ($abierto -and $redes -contains 'Public') {
  Write-Host ''
  Write-Host '  Ojo: Windows tiene esta red marcada como "pública". Déjalo activado solo si es la de tu casa.'
}
if (-not $abierto -and $redes -contains 'Public') {
  Write-Host ''
  Write-Host '  Ojo: Windows tiene esta red marcada como "pública" y no dejará entrar al móvil.'
  Write-Host '  Si es la de tu casa: Configuración > Red e Internet > Propiedades > Red privada.'
}
if ($bloqueado) {
  Write-Host ''
  Write-Host '  Ojo: el cortafuegos tiene bloqueado Node.js y eso manda sobre cualquier permiso.'
  Write-Host '  Cámbialo en: Permitir una aplicación a través de Firewall de Windows > Node.js.'
}

Write-Host ''
Write-Host '  Listo. Se abre Forja con el código para tu iPhone.'
& (Join-Path $PSScriptRoot 'abrir-forja.ps1') -Pagina 'iphone'
