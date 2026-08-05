@echo off
setlocal
cd /d "%~dp0"
call tools\node-runtime.cmd tools\stop.mjs
exit /b %ERRORLEVEL%
