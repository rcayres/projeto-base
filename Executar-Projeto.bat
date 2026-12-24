@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0" || exit /b 1
set "PS=powershell.exe"
where.exe /q "$PATH:pwsh.exe" && set "PS=pwsh.exe"
:menu
echo.
echo ===== PROJETO BASE =====
echo 1 - Compilar, testar e executar
echo 2 - Executar ultima compilacao
echo 3 - Compilar e testar
echo 4 - Verificar ambiente e dependencias
echo 5 - Verificar disponibilidade da aplicacao
echo 0 - Sair
choice /C 123450 /N /M "Escolha uma opcao: "
if errorlevel 255 exit /b 1
if errorlevel 6 exit /b 0
if errorlevel 5 goto smoke
if errorlevel 4 goto diagnostico
if errorlevel 3 goto build
if errorlevel 2 goto iniciar
if not errorlevel 1 exit /b 0
if not "%PS%"=="pwsh.exe" goto falta
pwsh.exe -NoProfile -ExecutionPolicy RemoteSigned -File ".\scripts\local.ps1" -SemInstalar -AbrirNavegador
goto resultado
:iniciar
call ".\Iniciar-Projeto.cmd"
goto menu
:build
if not "%PS%"=="pwsh.exe" goto falta
pwsh.exe -NoProfile -ExecutionPolicy RemoteSigned -File ".\scripts\build.ps1" -SemInstalar
goto resultado
:diagnostico
if not "%PS%"=="pwsh.exe" goto falta
pwsh.exe -NoProfile -ExecutionPolicy RemoteSigned -File ".\scripts\diagnostico.ps1" -SemInstalar
goto resultado
:smoke
%PS% -NoProfile -ExecutionPolicy RemoteSigned -Command "$ProgressPreference='SilentlyContinue'; & '.\scripts\smoke.ps1'"
:resultado
if errorlevel 1 echo Falha na operacao. Confira a mensagem acima.
goto menu
:falta
echo Esta opcao requer PowerShell 7 ^(pwsh.exe^) no PATH. Use 2 se o JAR ja existe.
goto menu
