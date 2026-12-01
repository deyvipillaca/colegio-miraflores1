@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Instala Node.js 24 desde https://nodejs.org y vuelve a ejecutar este archivo. & pause & exit /b 1)
if not exist node_modules (
  echo Instalando dependencias, solo la primera vez...
  call npm.cmd ci || (pause & exit /b 1)
)
echo Abriendo el puerto 8080 en el Firewall de Windows (acepta el permiso si lo pide)...
netsh advfirewall firewall show rule name="Colegio Miraflores 8080" >nul 2>nul || netsh advfirewall firewall add rule name="Colegio Miraflores 8080" dir=in action=allow protocol=TCP localport=8080 >nul 2>nul
call npm.cmd run servidor
pause
