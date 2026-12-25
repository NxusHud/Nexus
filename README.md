<h1 align="center">Nexus</h1>

<p align="center">
  <strong>Minimal, monochrome Windows HUD &amp; gaming utility by nxushud.</strong><br>
  <code>#09090B</code> · Windows 10/11 (x64) · Demo v1.9.7 · App v1.9.7 · Closed-source
</p>

<p align="center">
  <a href="https://github.com/NxusHud/Nexus/releases/download/v1.9.7/Nexus-Demo-Setup-1.9.7.exe">
    <img src="https://img.shields.io/badge/DOWNLOAD-Nexus_Demo_v1.9.7-27272A?style=for-the-badge&labelColor=09090B" alt="Download Nexus Demo v1.9.7 — Nexus-Demo-Setup-1.9.7.exe">
  </a>
  &nbsp;
  <a href="https://github.com/NxusHud/Nexus/releases/download/v1.9.7/SHA256SUMS.txt">
    <img src="https://img.shields.io/badge/CHECKSUM-SHA256SUMS.txt-27272A?style=for-the-badge&labelColor=09090B" alt="Download SHA256SUMS.txt">
  </a>
</p>

<p align="center">
  <sub><a href="#install">Install</a> · <a href="#verify-the-download">Verify SHA-256</a> · <a href="https://github.com/NxusHud/Nexus/releases/tag/v1.9.7">Release notes</a> · <a href="#license">License</a></sub>
</p>

---

## Highlights

- **#09090B monochrome UI** — Clean, dark and distraction-free.
- **Click Sound + Hold-to-Repeat** — Pew, Click, Peaceful, Balloon, Good, Pew-Pew and Zombie sounds for LMB/RMB. Tune speed, pitch and volume, save weapon presets, and hold to repeat.
- **Overlays** — Crosshair overlay with a live editor, 8 presets, pixel editor and global hotkeys. Animations are available in Publish; the Demo keeps them locked.
- **Desktop & Visuals** — Display tuning, live wallpapers and client customization.
- **Spotify** — Spotify playback control with an optional sidebar mini player.
- **Free Games & Deals** — Visible in the Demo, but locked in the Demo preview.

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
      <sub><strong>Free Games &amp; Deals</strong> — live giveaways and current deals from Steam, Epic Games, GOG and more (locked in the Demo preview).</sub>
    </td>
  </tr>
</table>

## Install

**Windows 10/11 (x64) · Demo v1.9.7 · App v1.9.7 · 86 MB**

1. Download **[Nexus-Demo-Setup-1.9.7.exe](https://github.com/NxusHud/Nexus/releases/download/v1.9.7/Nexus-Demo-Setup-1.9.7.exe)**.
2. Verify the SHA-256 checksum (recommended — see below).
3. Run the installer and launch Nexus.

**Release:** [Nexus Demo v1.9.7](https://github.com/NxusHud/Nexus/releases/tag/v1.9.7) · **Checksums:** [SHA256SUMS.txt](https://github.com/NxusHud/Nexus/releases/download/v1.9.7/SHA256SUMS.txt)

### Verify the download

1. Open **PowerShell** (press `Win + X` and choose **Terminal** or **Windows PowerShell**).
2. Type `Get-FileHash` and press **Enter**. SHA-256 is the default, so you do not need any extra options.
3. At `Path[0]:`, drag the downloaded installer (`Nexus-Demo-Setup-1.9.7.exe`) from your Downloads folder into the PowerShell window. You can also paste its full path, for example `C:\Users\<you>\Downloads\Nexus-Demo-Setup-1.9.7.exe`. Then press **Enter**.
4. At `Path[1]:`, press **Enter** again to finish the input.
5. PowerShell now shows the `Hash` value. Compare it with [SHA256SUMS.txt](https://github.com/NxusHud/Nexus/releases/download/v1.9.7/SHA256SUMS.txt) or with the expected value for **v1.9.7** (the hash is not case-sensitive):

   ```text
   673cc50f7ecfd8b2acbe76b59a89aa1cde52e9bcf1ffb885760e7223467c867c
   ```

6. If the values do not match, do not run the installer.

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
