@echo off
setlocal
cd /d "%~dp0" || exit /b 1
echo Iniciando o perfil local. Se solicitado, digite a senha do PostgreSQL. Mantenha esta janela aberta.
set "SHELL_LOCAL=pwsh.exe"
where.exe /q "$PATH:pwsh.exe"
if errorlevel 1 set "SHELL_LOCAL=powershell.exe"
if "%~1"=="" (
  %SHELL_LOCAL% -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0scripts\local.ps1" -SemBuild -AbrirNavegador
) else (
  %SHELL_LOCAL% -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0scripts\local.ps1" -SemBuild -AbrirNavegador -Porta "%~1"
)
set "RESULTADO=%ERRORLEVEL%"
if not "%RESULTADO%"=="0" pause
exit /b %RESULTADO%

