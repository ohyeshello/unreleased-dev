# Unreleased Dev

Personal dev build of [Unreleased](https://github.com/Juice-WRLD-API/Unreleased) — a music player for Juice WRLD — for Windows.

Unreleased Dev has its own identity, so it can sit next to the normal Unreleased app:

- App name: **Unreleased Dev**
- App id: `com.juicewrldapi.player.dev`
- Data folder: `%APPDATA%\Unreleased Dev`
- Install folder: `%LOCALAPPDATA%\Programs\Unreleased Dev`

## Auto-updates

Unreleased Dev updates itself from the **Releases** of this repository.

- On start, every 4 hours, and after sleep, it asks GitHub for the latest release here.
- If the release has a newer version, it downloads the installer and asks to restart.
- Each release needs the tag `v<version>`, marked as **latest**, with these files attached:
  - `latest.yml`
  - `Unreleased-Dev-Setup-<version>.exe`
  - `Unreleased-Dev-Setup-<version>.exe.blockmap`

This repository is public because the installed app reads releases without a login.

## What's new page

`src/renderer/src/lib/whatsNew.ts` holds the notes for each version:

```ts
export const WHATS_NEW: Record<string, string[]> = {
  '2.7.9': ['test'],
}
```

The page opens by itself the first time the app runs a version that has notes. Open it again from **Settings → About → What's new**.

## Source

The full source stays in the local Freebuff project. This repository holds the update feed (releases) and the What's new page files.
