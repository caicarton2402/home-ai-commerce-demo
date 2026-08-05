[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [string]$Command = "help",

    [Parameter(Position = 1, ValueFromRemainingArguments = $true)]
    [string[]]$CommandArguments
)

$ErrorActionPreference = "Stop"
$toolPath = Join-Path $PSScriptRoot ".codex-web-engineering\src\codex-web.mjs"

$nodeCandidates = @(
    (Get-Command node -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source -ErrorAction SilentlyContinue),
    "C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
) | Where-Object { $_ -and (Test-Path $_) }

if (-not $nodeCandidates) {
    Write-Error "Node.js was not found. Install Node.js 20+ or use the Codex Desktop bundled runtime."
}

if (-not (Test-Path $toolPath)) {
    Write-Error "The Codex Web Engineering entrypoint does not exist: $toolPath"
}

& $nodeCandidates[0] $toolPath $Command @CommandArguments
exit $LASTEXITCODE
