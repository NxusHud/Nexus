# Nexus — v1.9.8 Demo

**GitHub release:** v1.9.8  
**App version:** 1.9.8  
**Installer:** `Nexus-Demo-Setup-1.9.8.exe`

Minimal, monochrome Windows HUD and gaming utility by nxushud. The public Demo build is free and includes the core tools.

> **Version note:** v1.9.8 is the GitHub release tag. 1.9.8 is the app version shown in the installer and in the app.

## See it in action

![Nexus Demo v1.9.8 hero clip: crosshair editor, click sound and live overlay](https://raw.githubusercontent.com/NxusHud/Nexus/main/assets/hero-clip.gif)

Crosshair editor, click sound and live click-through overlay in 14 seconds. The clip is silent (no audio track); Click Sound plays in the app. [Watch the MP4](https://github.com/NxusHud/Nexus/blob/main/assets/hero-clip.mp4).

## What's new in 1.9.8

- **Automatic backup restore** — After a backup import, Nexus keeps the previous database as a `.bak` file. You can restore that file in Settings, in full or with selected areas.
- **Clear Game Mode delete warnings** — Deleting a crosshair or visual profile now lists the Game Mode profiles that use it. Nexus removes the dead selection from those profiles, and the crosshair picker shows a disabled entry for missing presets.
- **Backup upgrades** — The backup limit is now 512 MB. Skipped and missing files are listed clearly, and file work runs in a helper process with progress.
- **Game Mode refinements** — Game ON replaces the old OFF profile, auto-fullscreen remembers the return profile, and profiles can set a visual preset.
- **More wallpaper options** — Live wallpapers can run on all monitors or show a separate wallpaper on each screen.
- **Correct version per build** — Demo shows 1.9.8, Publish and Admin show 5.0.1.

## Highlights

- **#09090B monochrome UI** — Clean, dark and distraction-free.
- **Click Sound + Hold-to-Repeat** — Seven built-in sounds for LMB/RMB, with speed, pitch, volume, weapon presets and hold-to-repeat.
- **Overlays** — Crosshair overlay with a live editor, 8 built-in presets, pixel editor and global hotkeys.
- **Desktop & Visuals** — Display tuning, live wallpapers and client customization (the client and music customizers are locked in the Demo).
- **Free Games & Deals** — Visible in the Demo, but locked in the Demo preview.

## Download

Download `Nexus-Demo-Setup-1.9.8.exe` from the Assets section and run the installer. The SHA-256 checksum is in `SHA256SUMS.txt`.

## Demo limits

- **Free Games & Deals:** locked in the Demo (only the lock panel shows).
- **Crosshair animations:** locked in the Demo.
- **Custom crosshair presets:** only one custom preset can be saved in the Demo; the 8 built-in presets still work.
- **Own click-sound files (.wav/.mp3):** locked in the Demo; all built-in sounds work.
- **Client-Customizer and Music-Customizer:** locked in the Demo (music background and Nexus logo). YouTube Music and the mini-player still work.

Spotify is not a Demo lock. It is removed from the UI in all builds (Demo, Publish and Admin) right now. The code stays in the project.

## Known note

Nexus is not code-signed yet. Windows SmartScreen may show a warning on first launch — choose **More info → Run anyway** to continue.

---

Free for personal, non-commercial use. Closed-source; redistribution and reverse engineering are not allowed. See `LICENSE` for details.
