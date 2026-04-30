@echo off
rem Arranca Forja con la consola visible (util para ver errores) y abre su ventana de app.
cd /d "%~dp0"
start "" msedge --app=http://localhost:3000/ --window-size=1280,860
node server.js
