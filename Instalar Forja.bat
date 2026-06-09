@echo off
rem Crea los accesos directos de Forja (escritorio y menu Inicio) y pregunta si debe arrancar sola al iniciar Windows.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "app\instalar.ps1"
pause
