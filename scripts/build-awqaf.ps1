param(
  [string]$Tag = "v16.15.0"
)

$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

docker build `
  -f images/custom/Containerfile.awqaf `
  --build-arg ERPNEXT_VERSION=$Tag `
  -t "local/erpnext-awqaf:$Tag" `
  .
