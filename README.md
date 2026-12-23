<h1 align="center">Nexus</h1>

<p align="center">
  <strong>Minimal, monochrome Windows HUD &amp; gaming utility by nxushud.</strong><br>
  <code>#09090B</code> · Windows 10/11 (x64) · Demo v1.9.6 · App v1.9.6 · Closed-source
</p>

<p align="center">
  <a href="https://github.com/NxusHud/Nexus/releases/download/v1.9.6/Nexus-Demo-Setup-1.9.6.exe">
    <img src="https://img.shields.io/badge/DOWNLOAD-Nexus_Demo_v1.9.6-27272A?style=for-the-badge&labelColor=09090B" alt="Download Nexus Demo v1.9.6 — Nexus-Demo-Setup-1.9.6.exe">
  </a>
  &nbsp;
  <a href="https://github.com/NxusHud/Nexus/releases/download/v1.9.6/SHA256SUMS.txt">
    <img src="https://img.shields.io/badge/CHECKSUM-SHA256SUMS.txt-27272A?style=for-the-badge&labelColor=09090B" alt="Download SHA256SUMS.txt">
  </a>
</p>

<p align="center">
  <sub><a href="#install">Install</a> · <a href="#verify-the-download">Verify SHA-256</a> · <a href="https://github.com/NxusHud/Nexus/releases/tag/v1.9.6">Release notes</a> · <a href="#license">License</a></sub>
</p>

---

## Highlights

- **#09090B monochrome UI** — Clean, dark and distraction-free.
- **Click Sound + Hold-to-Repeat** — Pew, Click and Peaceful sounds for LMB/RMB. Tune speed, pitch and volume, save weapon presets, and hold to repeat.
- **Overlays** — Crosshair overlay with a live editor, presets and global hotkeys.
- **Desktop & Visuals** — Display tuning, live wallpapers and client customization.
- **Spotify & Deals/Games** — Spotify playback control, free games and current deals.

## Showcase

<p align="center">
  <img src="https://raw.githubusercontent.com/NxusHud/Nexus/main/assets/screenshot-crosshair-editor.png" alt="Nexus Crosshair Creator with live preview, library and properties panel" width="100%">
</p>

<p align="center">
  <sub><strong>Crosshair Creator</strong> — live preview, 8 built-in presets, pixel editor and global hotkeys.</sub>
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="https://raw.githubusercontent.com/NxusHud/Nexus/main/assets/screenshot-click-sound.png" alt="Nexus Click Sound with weapon profiles, LMB/RMB controls and Hold-to-Repeat" width="100%"><br>
      <sub><strong>Click Sound</strong> — Pew, Click and Peaceful sounds, weapon profiles and Hold-to-Repeat.</sub>
    </td>
    <td width="50%" align="center">
      <img src="https://raw.githubusercontent.com/NxusHud/Nexus/main/assets/screenshot-deals.png" alt="Nexus Free Games & Deals with live giveaways and discounts" width="100%"><br>
      <sub><strong>Free Games &amp; Deals</strong> — live giveaways and current deals from Steam, Epic Games, GOG and more.</sub>
    </td>
  </tr>
</table>

## Install

**Windows 10/11 (x64) · Demo v1.9.6 · App v1.9.6 · 86 MB**

1. Download **[Nexus-Demo-Setup-1.9.6.exe](https://github.com/NxusHud/Nexus/releases/download/v1.9.6/Nexus-Demo-Setup-1.9.6.exe)**.
2. Verify the SHA-256 checksum (recommended — see below).
3. Run the installer and launch Nexus.

**Release:** [Nexus Demo v1.9.6](https://github.com/NxusHud/Nexus/releases/tag/v1.9.6) · **Checksums:** [SHA256SUMS.txt](https://github.com/NxusHud/Nexus/releases/download/v1.9.6/SHA256SUMS.txt)

### Verify the download

1. Open **PowerShell** in the folder that contains the installer.
2. Run:

   ```powershell
   Get-FileHash .\Nexus-Demo-Setup-1.9.6.exe -Algorithm SHA256
   ```

3. Compare the `Hash` value with [SHA256SUMS.txt](https://github.com/NxusHud/Nexus/releases/download/v1.9.6/SHA256SUMS.txt) or with the expected value for **v1.9.6** (the hash is not case-sensitive):

   ```text
   c3a5e5cf985c61447d755cb0c53bf96fe76668e4f5283131f7dda66d503f5510
   ```

4. If the values do not match, do not run the installer.

## Windows SmartScreen

Nexus is not code-signed yet. On first launch, Windows SmartScreen may show a warning for this reason. To continue:

- **English Windows:** More info → Run anyway
- **German Windows:** Weitere Informationen → Trotzdem ausführen

If you want to be sure, verify the installer's SHA-256 checksum first (see [Verify the download](#verify-the-download)).

## License

> **Free for personal, non-commercial use · Closed source · All rights reserved**
>
> No redistribution, re-uploading, mirroring or reverse engineering without written permission.
> Full terms: [LICENSE](LICENSE).

---

<p align="center">
  <sub>© 2026 nxushud · Nexus · Official releases only</sub>
</p>
