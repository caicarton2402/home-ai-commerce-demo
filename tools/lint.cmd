@echo off
setlocal
cd /d "%~dp0.."

call tools\node-runtime.cmd tools\lint.mjs
if errorlevel 1 exit /b %ERRORLEVEL%

for %%F in (tools\serve.mjs tools\stop.mjs tools\validate-app.mjs tools\build-check.mjs tools\smoke.mjs tests\store.test.mjs) do (
  call tools\node-runtime.cmd --check %%F
  if errorlevel 1 exit /b %ERRORLEVEL%
  echo PASS syntax %%F
)

call tools\python-runtime.cmd -c "import ast,pathlib; ast.parse(pathlib.Path(r'tools/launch.py').read_text(encoding='utf-8'))"
if errorlevel 1 exit /b %ERRORLEVEL%
echo PASS syntax tools\launch.py

exit /b 0
