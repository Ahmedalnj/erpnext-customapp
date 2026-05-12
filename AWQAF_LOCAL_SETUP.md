# Awqaf Local Frappe Stack

This setup runs ERPNext with the custom `awqaf` app baked into a local Docker image.

## Important files

- `custom_apps/awqaf`: local source for the Awqaf app.
- `images/custom/Containerfile.awqaf`: builds the custom ERPNext image with Awqaf installed.
- `.env`: defines the image name and tag used by Compose.
- `pwd.yml`: single Compose file for the local development stack.

## Common commands

Build the custom image:

```powershell
.\scripts\build-awqaf.ps1
```

Start the stack:

```powershell
.\scripts\up.ps1
```

Stop the stack without deleting data:

```powershell
.\scripts\down.ps1
```

Check containers:

```powershell
.\scripts\status.ps1
```

Check the site and installed apps:

```powershell
.\scripts\check-awqaf.ps1
```

## Safety

Do not run `docker compose down -v` unless you intentionally want to delete site/database volumes.
