@echo off
setlocal
cd /d "%~dp0"
call tools\python-runtime.cmd tools\launch.py --open
exit /b %ERRORLEVEL%
