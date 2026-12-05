---
title: Install
description: Install the Layang desktop app on Windows or Linux, or the portable CLI.
---

Every release on [GitHub Releases](https://github.com/flik-lab/layang/releases) has the desktop app and the portable CLI for Windows and Linux.

## Desktop app on Windows

1. Download `LayangSetup.exe`.
2. Run it.
3. Open Layang from the Start Menu.
4. Choose a workspace folder. The default is `Documents/Layang/Workspace`.

The app only opens folders you granted it.

## Desktop app on Linux

Install the `.deb` or `.rpm` from the release with your package manager.

## Portable CLI

The CLI runs without the desktop app and without an installed Node.js; it carries its own.

**Windows:** download `layang-cli-windows-x64.zip`, unzip it, then:

```powershell
.\layang.exe --help
powershell -ExecutionPolicy Bypass -File .\install-windows.ps1
```

The installer puts the CLI in `%LOCALAPPDATA%\Layang-CLI` (or `LAYANG_CLI_HOME`) and adds it to your user `PATH`. Open a new terminal afterwards.

**Linux:** download `layang-cli-linux-x64.tar.gz`, unpack it, then:

```bash
./layang --help
./install-linux.sh
```

This installs to `~/.local/share/layang-cli` with a link at `~/.local/bin/layang`. A desktop `layang` command that already exists is kept as `layang-gui`.

## Check a download

Each release has a `SHA256SUMS` file:

```bash
sha256sum -c SHA256SUMS --ignore-missing
```
