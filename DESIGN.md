# DESIGN.md — HLD (Humanized Linux Distro)

## Design Read
Reading this as: bilingual (EN / RU) public Linux distribution website for HLD (Humanized Linux Distro), structured like a modern distro portal (top navigation bar, split hero with interactive XDE desktop/spotlight/terminal showcase, 4 architecture pillars, editions matrix, system stack & mirror index, and releases/channels) and styled with the HLD DE visual language (neutral gray layered surfaces, `1px` structural hairlines, monochrome primary controls, monoline `1.8px` SVG icons, and a single Teal `#008080` accent), dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Layout & Component Architecture
1. **Top Website Navigation Bar (`56px` height)**: Brand mark + title left, anchor links (`Architecture`, `Editions`, `Stack`, `Releases`, `Links`) center, Search (`Ctrl+K`), `EN / RU` language toggle, direct one-click Light/Dark theme toggle, and primary monochrome CTA (`Select ISO`) right.
2. **Hero + 3D XDE Screenshot**: Asymmetric split hero introducing HLD (`LLVM/Clang 19.1.7`, `uutils`, `runit 2.1.2`, `XDE` over `XLibre 25.2.0` + `XScale`) alongside the clean `assets/xde-desktop.jpg` screenshot presented in subtle 3D perspective (`rotateY(-11deg) rotateX(5deg)`) with a single grounded elevation shadow (`R-12`).
3. **Architecture Pillars (`#architecture`)**: 2-column `1px`-bordered card layout covering Base System & Kernel, Humanized Desktop Layer (XDE + XLibre fork), Apps & System Updates (Flatpak / AppImage + CI/CD), and Storage & Boot (ext4 + Limine 12.11.3 + `hld-install`).
4. **Editions & Downloads (`#editions`)**: Segmented control (`Workstation (XDE)`, `Console Base (TTY)`) over a split verification command + metadata card and `<dialog>` spec viewer.
5. **System Stack & Mirror Index (`#index`)**: Filterable table of real HLD stack components and pending mirrors with search input, segmented category filter, and Ready / Loading / Empty / Error states.
6. **Releases & Project Channels (`#releases`)**: 60/40 asymmetric split pairing current `0.1 Pre-alpha` status with pending project channel links, followed by a compact distro colophon footer.

## Color System & Contrast
- **Light Mode**: Canvas `#D7D7DC`, Elevated Surface `#F6F6F9` (`#FFFFFF` navbar), Inset Well `#ECECF2`, Overlay `rgba(242, 243, 247, 0.91)`, Borders `#BEBEC8` / `#DEDEE6`, Primary Ink `#1A1A20`, Card Muted Ink `#666672` (`#52525C` on `#D7D7DC` canvas for WCAG AA >= 4.5:1), Nav Ink `#3A3A42`.
- **Dark Mode**: Canvas `#18181C`, Elevated Surface `#222228`, Inset Well `#2C2C34`, Overlay `rgba(28, 30, 36, 0.88)`, Borders `#363640` / `#2E2E36`, Primary Ink `#ECECF2`, Muted Ink `#9898A6`, Nav Ink `#A2A2B0`.
- **Signature Monochrome Controls**: Primary buttons (`#26262C` light / `#EEEEF4` dark with inverted text), switches, and sliders stay stark monochrome; single Teal accent (`#008080`, `#3AC4C4` dark text / `#006B6B` light text) highlights active segments, focused inputs, and status pills.

## Typography & Radii
- **Font Family**: `'Google Sans', 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif` — Regular (`400`) and Medium (`500`) weights with clean scale steps (`clamp(2rem, 4vw, 3rem)` hero H1, `22px` section headings, `14px–15px` rows/buttons, `12px–13px` secondary copy).
- **Radius Scale**: `14px` (Command Palette), `12px` (Modal), `10px` (Cards / Showcase frame), `8px` (Buttons / Segmented Track), `7px` (Inputs / Chips), `6px` (Inner Segments), `9999px` (Switches / Pill indicators).

## R-31 Decision Ledger
- **Why website navbar + split hero instead of a sidebar settings shell**: Keeps the site unmistakably a Linux distribution homepage while bringing the DE's neutral grays, monochrome buttons, and single Teal accent into the page and OS showcase.
- **Why `backdrop-filter: blur(18px)` only on floating modals**: Preserves crisp `1px` flat layering across page cards while keeping dialogs faithful to the DE spec (`R-10`).
- **Why interactive OS showcase in the hero**: Demonstrates the HLD DE aesthetic directly inside a Linux desktop/launcher/terminal preview without cluttering the site chrome.
