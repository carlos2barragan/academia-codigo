@echo off
rem Crea los accesos directos de Forja (escritorio y menu Inicio) para abrirla como una app.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "app\instalar.ps1"
pause
