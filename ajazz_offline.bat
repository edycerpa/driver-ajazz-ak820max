@echo off
echo Iniciando el Servidor Offline de AJAZZ...
call npm install
start http://localhost:8080
node server.js
pause
