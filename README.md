<h1 align="center">Nexus</h1>

<p align="center">
  <strong>Minimal, monochrome Windows HUD &amp; gaming utility by nxushud.</strong><br>
  <code>#09090B</code> · Windows 10/11 (x64) · Demo v1.9.8 · App v1.9.8 · Closed-source
</p>

<p align="center">
  <a href="https://github.com/NxusHud/Nexus/releases/download/v1.9.8/Nexus-Demo-Setup-1.9.8.exe">
    <img src="https://img.shields.io/badge/DOWNLOAD-Nexus_Demo_v1.9.8-27272A?style=for-the-badge&labelColor=09090B" alt="Download Nexus Demo v1.9.8 — Nexus-Demo-Setup-1.9.8.exe">
  </a>
  &nbsp;
  <a href="https://github.com/NxusHud/Nexus/releases/download/v1.9.8/SHA256SUMS.txt">
    <img src="https://img.shields.io/badge/CHECKSUM-SHA256SUMS.txt-27272A?style=for-the-badge&labelColor=09090B" alt="Download SHA256SUMS.txt">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/downloads/NxusHud/Nexus/latest/Nexus-Demo-Setup-1.9.8.exe?displayAssetName=false&style=for-the-badge&label=DOWNLOADS&labelColor=09090B&color=27272A&logo=github&logoColor=white" alt="Nexus Demo installer downloads">
</p>

<p align="center">
  <sub><a href="#install">Install</a> · <a href="#update">Update</a> · <a href="#verify-the-download">Verify SHA-256</a> · <a href="https://github.com/NxusHud/Nexus/releases/tag/v1.9.8">Release notes</a> · <a href="#license">License</a></sub>
</p>

---

## Highlights

- **#09090B monochrome UI** — Clean, dark and distraction-free.
- **Click Sound + Hold-to-Repeat** — Pew, Click, Peaceful, Balloon, Good, Pew-Pew and Zombie sounds for LMB/RMB. Tune speed, pitch and volume, save weapon presets, and hold to repeat.
- **Overlays** — Crosshair overlay with a live editor, 8 presets, pixel editor and global hotkeys. Animations are available in Publish; the Demo keeps them locked.
- **Desktop & Visuals** — Display tuning, live wallpapers and client customization (the client and music customizers are locked in the Demo).
- **Free Games & Deals** — Visible in the Demo, but locked in the Demo preview.

## Demo limits

- **Free Games & Deals:** locked in the Demo (only the lock panel shows).
- **Crosshair animations:** locked in the Demo.
- **Custom crosshair presets:** only one custom preset can be saved in the Demo; the 8 built-in presets still work.
- **Own click-sound files (.wav/.mp3):** locked in the Demo; all built-in sounds work.
- **Client-Customizer and Music-Customizer:** locked in the Demo (music background and Nexus logo). YouTube Music and the mini-player still work.

Spotify is not a Demo lock. It is removed from the UI in all builds (Demo, Publish and Admin) right now. The code stays in the project.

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

**Windows 10/11 (x64) · Demo v1.9.8 · App v1.9.8 · 86 MB**

1. Download **[Nexus-Demo-Setup-1.9.8.exe](https://github.com/NxusHud/Nexus/releases/download/v1.9.8/Nexus-Demo-Setup-1.9.8.exe)**.
2. Verify the SHA-256 checksum (recommended — see below).
3. Run the installer and launch Nexus.

**Release:** [Nexus Demo v1.9.8](https://github.com/NxusHud/Nexus/releases/tag/v1.9.8) · **Checksums:** [SHA256SUMS.txt](https://github.com/NxusHud/Nexus/releases/download/v1.9.8/SHA256SUMS.txt)

## Update

Nexus updates itself. When a new version is ready, Nexus downloads it in the background and shows a **Restart now** button. One click installs the update, and Nexus opens again by itself. If you fully quit Nexus while an update is ready, it installs on quit.

If the automatic update does not start, download the new installer from the [Releases](https://github.com/NxusHud/Nexus/releases) page and run it over your current install. Your settings, crosshairs and profiles stay.

If you update from an older version that still shows the installer windows, click through them once. After that, updates install with one click.

### Verify the download

1. Open **PowerShell** (press `Win + X` and choose **Terminal** or **Windows PowerShell**).
2. Type `Get-FileHash` and press **Enter**. SHA-256 is the default, so you do not need any extra options.
3. At `Path[0]:`, drag the downloaded installer (`Nexus-Demo-Setup-1.9.8.exe`) from your Downloads folder into the PowerShell window. You can also paste its full path, for example `C:\Users\<you>\Downloads\Nexus-Demo-Setup-1.9.8.exe`. Then press **Enter**.
4. At `Path[1]:`, press **Enter** again to finish the input.
5. PowerShell now shows the `Hash` value. Compare it with [SHA256SUMS.txt](https://github.com/NxusHud/Nexus/releases/download/v1.9.8/SHA256SUMS.txt) or with the expected value for **v1.9.8** (the hash is not case-sensitive):

   ```text
   7c77e91601d070e1aea5a81595166dfde5ea248ad2660d1df77746b86ef3d2bf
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
