# Commits every change with your signature and pushes it.
#   .\commit.ps1 "What changed"
#   .\commit.ps1 "What changed" -Body "More detail" -Branch my-branch
param(
  [Parameter(Mandatory)] [string]$Message,
  [string]$Body,
  [string]$Branch
)

function Invoke-Git {
  git @args
  if ($LASTEXITCODE) { throw "git $($args[0]) failed" }
}

Set-Location $PSScriptRoot
if ($Branch) { Invoke-Git switch -c $Branch }

Invoke-Git add -A
$text = if ($Body) { "$Message`n`n$Body" } else { $Message }
Invoke-Git commit -S -m $text
Invoke-Git verify-commit HEAD
Invoke-Git push -u origin HEAD
