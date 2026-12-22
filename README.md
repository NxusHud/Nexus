[README.md](https://github.com/user-attachments/files/36728253/README.md)
<h1 align="center">Nexus</h1>

<p align="center">
  <strong>Minimal, monochrome Windows HUD &amp; gaming utility by nxushud.</strong><br>
  <code>#09090B</code> · Windows 10/11 (x64) · Demo v1.0 · App v1.8.0 · Closed-source
</p>

<p align="center">
  <a href="https://github.com/NxusHud/Nexus/releases/download/v1.0/Nexus-Demo-Setup-1.8.0.exe">
    <img src="https://img.shields.io/badge/DOWNLOAD-Nexus_Demo_v1.0-27272A?style=for-the-badge&labelColor=09090B" alt="Download Nexus Demo v1.0 — Nexus-Demo-Setup-1.8.0.exe">
  </a>
  &nbsp;
  <a href="https://github.com/NxusHud/Nexus/releases/download/v1.0/SHA256SUMS.txt">
    <img src="https://img.shields.io/badge/CHECKSUM-SHA256SUMS.txt-27272A?style=for-the-badge&labelColor=09090B" alt="Download SHA256SUMS.txt">
  </a>
</p>

<p align="center">
  <sub><a href="#install">Install</a> · <a href="#verify-the-download">Verify SHA-256</a> · <a href="https://github.com/NxusHud/Nexus/releases/tag/v1.0">Release notes</a> · <a href="#license">License</a></sub>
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
  <code>#09090B</code> · monochrome · minimal · built to stay out of your way
</p>

| Main HUD | Crosshair Editor | Overlays |
| :---: | :---: | :---: |
| Clean, dark and distraction-free. | Live preview, presets and hotkeys. | In game, always in control. |

<!--
  Optional visuals — add them later, only when the files exist:
  1. Upload assets/nexus-preview.gif (short showcase loop, ~16:9).
  2. Upload assets/screenshot-main-hud.png, assets/screenshot-crosshair-editor.png and assets/screenshot-overlays.png
     (recommended 1600x900, #09090B background).
  3. Replace this comment with the block below.

  <p align="center">
    <img src="assets/nexus-preview.gif" alt="Nexus showcase — HUD, overlays and click sound in action" width="100%">
  </p>

  <table>
    <tr>
      <td width="33%" align="center">
        <img src="assets/screenshot-main-hud.png" alt="Nexus main HUD" width="100%"><br>
        <sub><strong>Main HUD</strong> — clean, dark, distraction-free</sub>
      </td>
      <td width="33%" align="center">
        <img src="assets/screenshot-crosshair-editor.png" alt="Nexus Crosshair Editor" width="100%"><br>
        <sub><strong>Crosshair Editor</strong> — live preview, presets, hotkeys</sub>
      </td>
      <td width="33%" align="center">
        <img src="assets/screenshot-overlays.png" alt="Nexus overlays" width="100%"><br>
        <sub><strong>Overlays</strong> — in game, always in control</sub>
      </td>
    </tr>
  </table>
-->

## Install

**Windows 10/11 (x64) · Demo v1.0 · App v1.8.0 · 86 MB**

1. Download **[Nexus-Demo-Setup-1.8.0.exe](https://github.com/NxusHud/Nexus/releases/download/v1.0/Nexus-Demo-Setup-1.8.0.exe)**.
2. Verify the SHA-256 checksum (recommended — see below).
3. Run the installer and launch Nexus.

**Release:** [Nexus Demo v1.0](https://github.com/NxusHud/Nexus/releases/tag/v1.0) · **Checksums:** [SHA256SUMS.txt](https://github.com/NxusHud/Nexus/releases/download/v1.0/SHA256SUMS.txt)

### Verify the download

1. Open **PowerShell** in the folder that contains the installer.
2. Run:

   ```powershell
   Get-FileHash .\Nexus-Demo-Setup-1.8.0.exe -Algorithm SHA256
   ```

3. Compare the `Hash` value with [SHA256SUMS.txt](https://github.com/NxusHud/Nexus/releases/download/v1.0/SHA256SUMS.txt) or with the expected value for **v1.0** (the hash is not case-sensitive):

   ```text
   092897d22acb0af8dfd4be588ce37efb6ebb24d0353f791ce925c72db19c83d6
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
