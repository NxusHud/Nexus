<h1 align="center">Nexus</h1>

<p align="center">
  <strong>Minimal, monochrome Windows HUD and gaming utility by nxushud.</strong><br>
  <code>#09090B</code> · Windows 10/11 (x64) · Closed-source · Official Demo releases only
</p>

---

## Features

- **Crosshair Overlay** — Custom crosshairs in a separate click-through overlay, with a live editor, presets and global hotkeys.
- **Click Sound Feedback** — Pew, Click and Peaceful sounds with LMB/RMB controls, speed/pitch/volume, Hold-to-Repeat and weapon presets.
- **Desktop & Visuals** — Display tuning, live wallpapers and client customization.
- **Spotify Integration** — View and control your Spotify playback from Nexus.
- **Deals / Games** — Free games and current deals with filters and search.

## Installation

1. Open the **Releases** tab of this repository.
2. Download the latest Demo installer: `Nexus-Demo-Setup-*.exe`.
3. Run the installer and follow the setup steps.

> **Note:** Nexus is not code-signed yet, so Windows SmartScreen may show a warning on first launch. Choose **More info → Run anyway** to continue.

## Verify the download

Compare the installer checksum with `SHA256SUMS.txt` (attached to the release and stored in [`release/SHA256SUMS.txt`](release/SHA256SUMS.txt)):

1. Open **PowerShell** in the folder that contains `Nexus-Demo-Setup-1.8.0.exe`.
2. Run:

   ```powershell
   Get-FileHash .\Nexus-Demo-Setup-1.8.0.exe -Algorithm SHA256
   ```

3. Compare the `Hash` value with the line for `Nexus-Demo-Setup-1.8.0.exe` in `SHA256SUMS.txt`.
4. If the values do not match, do not run the installer.

## Repository

This repository distributes official Demo releases only. Nexus is closed-source; no source code is published here. Demo builds are free for personal, non-commercial use — see [LICENSE](LICENSE) for the full terms and [RELEASE_NOTES.md](RELEASE_NOTES.md) for the release notes.

<p align="center"><sub>© 2026 nxushud · All rights reserved</sub></p>
