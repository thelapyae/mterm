<div align="center">
  <img src="build/icon.png" alt="mterm Logo" width="128"/>

  # mterm
  ## The terminal that finally speaks Burmese.

  [Website](https://mterm.thelapyae.com/) · [Latest Releases](https://github.com/thelapyae/mterm/releases/latest)

</div>

---

## ✨ What is mterm?

mterm is a modern terminal emulator built for people who need to **type and read Myanmar script natively** in the terminal without broken glyphs, duplicated characters, or messy shaping.

It is designed for developers, sysadmins, and Burmese-speaking technical users who want a terminal that feels professional while actually handling Myanmar text correctly.

---

## 😤 The Problem

Most terminals still break Burmese text.

- You print `မင်္ဂလာပါ` and the shaping falls apart
- Characters get duplicated into separate cells
- Reading logs, editing files in `nano` or `vim`, and using localized shell output becomes frustrating

With standard terminals, Burmese often looks broken.

With **mterm**, Burmese stays readable, clean, and correctly shaped.

---

## 🩸 Made with Blood — macOS v1.0.11

The Apple Silicon edition replaces bundled Electron and Node.js with a native Blood PTY and the system WebKit host while retaining mterm's Myanmar-aware renderer. Requires macOS 15 or newer. Signed and notarized by Apple. The macOS ZIP is just 2.03 MiB.

1.0.11 changes Cmd+Q: one distinct press closes only the selected window; a second within 0.75 seconds quits Mterm. Held-key repeats are ignored. The app stays open when its last window closes and can reopen from the Dock.

1.0.10 removes the title strip and all three native window buttons. Drag the invisible top area to move the window; Cmd+T opens an independent terminal window instead of an overlapping native tab bar.

The 1.0.9 hotfix restores native glass/opacity and title-free chrome, adds the Blood theme, fixes custom-location CLI discovery, and composes standalone Myanmar pre-vowel input at ZLE boundaries.

The prototype measured 4.36× faster first shell response and 29.3× lower helper memory versus the old node-pty benchmark. The optimized Blood prototype improved PTY round-trip latency by 62.3× relative to its earlier version. These are component measurements, not total application or model-inference speed.

## ✅ What mterm fixes

- 📝 **Type and read Myanmar properly**  
  Compose and read Burmese in `nano`, `vim`, or your shell with clean clusters and correct shaping.

- 🎨 **True 24-bit color**  
  Themes, syntax highlighting, and terminal UI apps render the way they were meant to.

- 🌗 **5 built-in themes**  
  Press `⌘ + ,` on macOS or `Ctrl + ,` on Windows/Linux to switch themes instantly.

- 🔤 **Nerd Fonts built in**  
  Icons, powerline glyphs, and patched-font workflows work out of the box.

- 🪟 **Native macOS windows and tabs**
  The macOS Blood edition uses the system WebKit view and native shell sessions.

- 🌍 **Local-first feel**  
  Burmese logs, Unicode paths, and localized terminal output stay readable.

### Download
Latest macOS Apple Silicon version: **v1.0.11**. Windows and Linux: **v1.0.7**.

- **First-party download (recommended for Myanmar)**: [mterm.thelapyae.com](https://mterm.thelapyae.com/). No GitHub access required for the macOS download.
- **macOS (Apple Silicon / M-series Macs)**: [mterm-mac-arm64.dmg](https://github.com/thelapyae/mterm/releases/download/v1.0.11/mterm-mac-arm64.dmg)
- **Homebrew (macOS Apple Silicon)**: `brew install --cask thelapyae/mterm/mterm`
- **Windows (most Intel/AMD PCs)**: [mterm-Setup.exe](https://github.com/thelapyae/mterm/releases/download/v1.0.7/mterm-Setup.exe)
- **Linux x64 (most Intel/AMD PCs)**: [mterm-linux.AppImage](https://github.com/thelapyae/mterm/releases/download/v1.0.7/mterm-linux.AppImage)
- **Linux ARM64 (Apple Silicon VMs, ARM laptops, Raspberry Pi class devices)**: [mterm-linux-arm64.tar.gz](https://github.com/thelapyae/mterm/releases/download/v1.0.7/mterm-linux-arm64.tar.gz)

### Which one should I install?

- 🍎 **Use macOS ARM64** if you are on a modern MacBook, Mac mini, or Mac Studio with an M1, M2, M3, M4, or M5 chip.
- **Update after installing 1.0.11:** Run `mterm --update` to check for a signed update on the first-party website. Old GitHub-only clients or 1.0.8 apps opened outside Applications may need one manual install from the website first.
- 🪟 **Use Windows** if you are on a normal Windows laptop or desktop with Intel or AMD.
- 🐧 **Use Linux x64 AppImage** if your Linux machine reports `x86_64` from `uname -m`.
- ⚙️ **Use Linux ARM64** if your Linux machine reports `aarch64` or `arm64` from `uname -m`.

### Linux note

- 📦 **Linux x64** ships as an AppImage and is the easiest option for normal desktop Linux PCs.
- 🧩 **Linux ARM64** currently ships as a `.tar.gz` archive instead of AppImage. Extract it and run `mterm` from the unpacked folder.

---
## 🚀 Learn more

- Official website: [mterm.thelapyae.com](https://mterm.thelapyae.com/)
- Latest release page: [GitHub Releases](https://github.com/thelapyae/mterm/releases/latest)

---

*A modern terminal with proper Burmese script support.*
