$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

docker compose -f pwd.yml exec backend bench --site ahmed.localhost list-apps
curl.exe -I http://ahmed.localhost
