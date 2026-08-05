@echo off
setlocal

set "HOMEAI_NODE="
if exist "C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" set "HOMEAI_NODE=C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not defined HOMEAI_NODE for /f "delims=" %%I in ('where node.exe 2^>nul') do if not defined HOMEAI_NODE set "HOMEAI_NODE=%%I"

if not defined HOMEAI_NODE (
  echo ERROR: Node.js 20+ was not found. Reinstall Codex Desktop or install Node.js.
  exit /b 2
)

cd /d "%~dp0.."
"%HOMEAI_NODE%" %*
exit /b %ERRORLEVEL%
