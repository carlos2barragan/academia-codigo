@echo off
rem Arranca Forja con la consola visible (util para ver errores) y abre su ventana de app cuando el servidor ya escucha.
cd /d "%~dp0"
where node >nul 2>nul || (echo No encuentro Node.js. Instalalo desde nodejs.org ^(version LTS^) y vuelve a abrir este archivo. & pause & exit /b 1)
set "PUERTO=3000"
if exist .env for /f "tokens=1,* delims== " %%a in ('findstr /r /b /c:"PORT *=" .env') do set "PUERTO=%%~b"
set "PUERTO=%PUERTO: =%"
rem La ventana se abre en segundo plano tras esperar a que el servidor responda (hasta unos 10 segundos).
start "" /b powershell -NoProfile -Command "for($i=0;$i -lt 40;$i++){try{Invoke-WebRequest 'http://127.0.0.1:%PUERTO%/api/ping' -UseBasicParsing -TimeoutSec 1 | Out-Null; try{Start-Process msedge -ArgumentList '--app=http://localhost:%PUERTO%/','--window-size=1280,860' -ErrorAction Stop}catch{Start-Process 'http://localhost:%PUERTO%/'}; break}catch{Start-Sleep -Milliseconds 250}}"
node src\servidor\server.js
pause
