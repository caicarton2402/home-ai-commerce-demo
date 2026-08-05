@echo off
setlocal

set "HOMEAI_PYTHON="
if exist "C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" set "HOMEAI_PYTHON=C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
if not defined HOMEAI_PYTHON for /f "delims=" %%I in ('where python.exe 2^>nul') do if not defined HOMEAI_PYTHON set "HOMEAI_PYTHON=%%I"

if not defined HOMEAI_PYTHON (
  echo ERROR: Python 3.10+ was not found. Reinstall Codex Desktop or install Python.
  exit /b 2
)

cd /d "%~dp0.."
"%HOMEAI_PYTHON%" %*
exit /b %ERRORLEVEL%
