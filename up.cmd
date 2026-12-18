@echo off
setlocal
set "GIT_PAGER=cat"
powershell.exe -NoLogo -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0tools\up.ps1" %*
exit /b %errorlevel%
