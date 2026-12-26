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

## 🩸 From a Terminal to an Agentic Terminal — macOS v1.2.0

Smaller, faster, and better Myanmar typing. The redesigned native experience has no bundled fonts; choose installed terminal and Myanmar fonts separately in Settings. The Apple-notarized Apple Silicon ZIP is 912 KB and requires macOS 15 or later.

Mterm is now an agentic terminal for Apple Silicon: split panes right or down, drag separators to resize, and navigate your local agent histories grouped by folder or agent. Click or use the keyboard to resume supported Codex, Claude Code, OpenCode, Pi, and Hermes sessions. The sidebar is independently opaque, theme-aware and resizable. Native window dragging and resizing are easier, blank-only regions no longer create selections, and Myanmar selection/copy is preserved.

Run `mterm --learn` for keyboard shortcuts and `mterm --changelog` for release notes. What's New appears the first time an updated version is opened. No Electron runtime or bundled fonts. The macOS build is stable. Windows and Linux native agentic builds are available separately as **1.2.0-beta.1**.

## ✅ What mterm fixes

- 📝 **Type and read Myanmar properly**  
  Compose and read Burmese in `nano`, `vim`, or your shell with clean clusters and correct shaping.

- 🎨 **True 24-bit color**  
  Themes, syntax highlighting, and terminal UI apps render the way they were meant to.

- 🌗 **Built-in themes**  
  Press `⌘ + ,` on macOS or `Ctrl + ,` on Windows/Linux to switch themes instantly.

- 🔤 **Choose installed fonts**  
  On current macOS, select terminal and Myanmar fonts separately in Settings. For Powerline/Nerd icons, install your preferred Nerd Font first. The optional native Windows/Linux beta also uses installed system fonts; earlier downloads remain available.

- 🪟 **Native macOS windows**
  Command + T opens an independent terminal window. Drag the top edge to move the window.

- 🌍 **Local-first feel**  
  Burmese logs, Unicode paths, and localized terminal output stay readable.

### Download
Latest macOS Apple Silicon stable version: **v1.2.0**. Windows and Linux: **v1.2.0-beta.1** (optional beta).

- **First-party download (recommended for Myanmar)**: [mterm.thelapyae.com](https://mterm.thelapyae.com/). No GitHub access required for the macOS download.
- **macOS (Apple Silicon / M-series Macs)**: [mterm-mac-arm64.dmg](https://github.com/thelapyae/mterm/releases/download/v1.2.0/mterm-mac-arm64.dmg)
- **Homebrew (macOS Apple Silicon)**: `brew install --cask thelapyae/mterm/mterm`
- **Windows and Linux native beta**: [1.2.0-beta.1 release](https://github.com/thelapyae/mterm/releases/tag/v1.2.0-beta.1) · [first-party downloads](https://mterm.thelapyae.com/). These are optional beta builds; please report issues.
- **Windows previous release (most Intel/AMD PCs)**: [mterm-Setup.exe](https://github.com/thelapyae/mterm/releases/download/v1.0.7/mterm-Setup.exe)
- **Linux x64 previous release (most Intel/AMD PCs)**: [mterm-linux.AppImage](https://github.com/thelapyae/mterm/releases/download/v1.0.7/mterm-linux.AppImage)
- **Linux ARM64 previous release (Apple Silicon VMs, ARM laptops, Raspberry Pi class devices)**: [mterm-linux-arm64.tar.gz](https://github.com/thelapyae/mterm/releases/download/v1.0.7/mterm-linux-arm64.tar.gz)

### Which one should I install?

- 🍎 **Use macOS ARM64** if you are on a modern MacBook, Mac mini, or Mac Studio with an M1, M2, M3, M4, or M5 chip.
- **Update after installing 1.0.9 or newer:** Run `mterm --update` to check for a signed update on the first-party website. Old GitHub-only clients or 1.0.8 apps opened outside Applications may need one manual install from the website first.
- 🪟 **Use Windows** if you are on a normal Windows laptop or desktop with Intel or AMD.
- 🐧 **Use Linux x64 AppImage** if your Linux machine reports `x86_64` from `uname -m`.
- ⚙️ **Use Linux ARM64** if your Linux machine reports `aarch64` or `arm64` from `uname -m`.

### Linux note

- Native beta uses X11/XWayland and existing OS graphics libraries and installed fonts. Extract the architecture-appropriate `.tar.xz` and run `mterm`. Native Wayland-only and physical Myanmar IME testing remain beta limitations.
- Previous release downloads remain available below.

- 📦 **Linux x64** ships as an AppImage and is the easiest option for normal desktop Linux PCs.
- 🧩 **Linux ARM64** currently ships as a `.tar.gz` archive instead of AppImage. Extract it and run `mterm` from the unpacked folder.

---
## 🚀 Learn more

- Official website: [mterm.thelapyae.com](https://mterm.thelapyae.com/)
- Latest release page: [GitHub Releases](https://github.com/thelapyae/mterm/releases/latest)

---

*A modern terminal with proper Burmese script support.*
