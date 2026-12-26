@echo off
rem Activa Forja en el iPhone por la red de casa y ensena el codigo QR. Vuelve a abrirlo para apagarlo.
cd /d "%~dp0"
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File "app\movil.ps1"
pause
