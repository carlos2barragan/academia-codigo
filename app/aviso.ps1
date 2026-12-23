# Shows one Windows notification. Texts arrive in environment variables and are escaped before entering the XML.
# Used by src/servidor/recordatorio.js. Clicking it opens Forja in the default browser.
$ErrorActionPreference = 'Stop'
$id = 'Forja.Codigo'
# Name and icon that Windows shows for the notification (current user only).
$clave = "HKCU:\Software\Classes\AppUserModelId\$id"
if (-not (Test-Path $clave)) { New-Item -Path $clave -Force | Out-Null }
Set-ItemProperty -Path $clave -Name DisplayName -Value 'Forja'
Set-ItemProperty -Path $clave -Name IconUri -Value (Join-Path (Split-Path -Parent $PSScriptRoot) 'public\icon-192.png')

[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
[Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom, ContentType = WindowsRuntime] | Out-Null
$titulo = [Security.SecurityElement]::Escape($env:FORJA_AVISO_TITULO)
$texto = [Security.SecurityElement]::Escape($env:FORJA_AVISO_TEXTO)
$url = [Security.SecurityElement]::Escape($env:FORJA_AVISO_URL)
$xml = New-Object Windows.Data.Xml.Dom.XmlDocument
$xml.LoadXml("<toast activationType=`"protocol`" launch=`"$url`"><visual><binding template=`"ToastGeneric`"><text>$titulo</text><text>$texto</text></binding></visual><actions><action content=`"Empezar`" activationType=`"protocol`" arguments=`"$url`"/><action content=`"Luego`" activationType=`"system`" arguments=`"dismiss`"/></actions></toast>")
$emisor = [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($id)
# Setting is empty until the first notification is shown, so only an explicit "Disabled..." counts as off.
if ("$($emisor.Setting)" -like 'Disabled*') { exit 2 }
$emisor.Show((New-Object Windows.UI.Notifications.ToastNotification $xml))
Start-Sleep -Milliseconds 700
