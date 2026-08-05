@echo off
setlocal

set "CODEX_WEB_NODE="
where node >nul 2>nul
if not errorlevel 1 set "CODEX_WEB_NODE=node"

if not defined CODEX_WEB_NODE if exist "C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" set "CODEX_WEB_NODE=C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if not defined CODEX_WEB_NODE (
  echo ERROR: Node.js 20+ was not found. Use Codex Desktop bundled runtime or install Node.js.
  exit /b 2
)

"%CODEX_WEB_NODE%" "%~dp0.codex-web-engineering\src\codex-web.mjs" %*
exit /b %ERRORLEVEL%
