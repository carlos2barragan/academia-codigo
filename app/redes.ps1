# Las redes a las que está conectado este equipo y que tienen salida (Wi-Fi o cable), en JSON.
# "id" es el identificador que Windows da a cada red: distingue la de casa de la de un café aunque se llamen igual.
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
$lista = @(Get-NetIPConfiguration -ErrorAction SilentlyContinue | Where-Object { $_.IPv4DefaultGateway -and $_.NetProfile } | ForEach-Object {
  [pscustomobject]@{ id = "$($_.NetProfile.InstanceID)"; interfaz = $_.InterfaceAlias; tipo = "$($_.NetProfile.NetworkCategory)" }
})
ConvertTo-Json -InputObject $lista -Compress
