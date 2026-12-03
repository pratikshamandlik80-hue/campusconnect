---
name: "CampusConnect Design System"
description: "A clean, modern, and accessible light-mode design system for CampusConnect, a university event discovery and registration platform."
---

## Overview

CampusConnect is built for university students discovering workshops, hackathons, and club meetups across campus. The interface balances clarity and warmth: crisp white cards rest on a cool light-slate canvas (`#F8FAFC`), anchored by a vibrant Violet brand accent (`#6D5EF8`) and high-contrast Dark Navy typography (`#111827`). The design style is **Corporate / Modern Minimalism**, emphasizing generous whitespace, scannable event metadata, and unambiguous registration states.

## Colors

The palette pairs a signature **Violet** primary (`#6D5EF8`) with a cool **Light Slate** background (`#F8FAFC`) and **Dark Navy** (`#111827`) / **Slate** (`#475569`) typography. Semantic hues are reserved strictly for status feedback: **Emerald Green** (`#10B981`) for confirmed registrations and **Coral** (`#F97360`) for full-capacity warnings.

- **Primary:** `#6D5EF8` — Used for primary actions, active navigation indicators, and selected category chips.
- **Surface & Background:** Pure white (`#FFFFFF`) elevated cards over `#F8FAFC` canvas with `#E2E8F0` hairline borders.
- **Semantic Status:** Emerald Green (`#10B981`) for "Registered" and "Confirmed" states; Coral (`#F97360`) for capacity alerts ("Registration is full").

```yaml
colors:
  primary: "#6D5EF8"
  on-primary: "#FFFFFF"
  primary-hover: "#5543DF"
  primary-container: "#F3EEFF"
  on-primary-container: "#3C22C7"
  background: "#F8FAFC"
  on-background: "#111827"
  surface: "#FFFFFF"
  on-surface: "#111827"
  on-surface-variant: "#475569"
  surface-container-low: "#F8FAFC"
  surface-container: "#F1F5F9"
  surface-container-high: "#E2E8F0"
  outline: "#94A3B8"
  outline-variant: "#E2E8F0"
  success: "#10B981"
  on-success: "#393939"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  coral: "#F97360"
  on-coral: "#343434"
  coral-container: "#FFF1F0"
  on-coral-container: "#9A2516"
  disabled-bg: "#E2E8F0"
  disabled-text: "#475569"
```

## Typography

CampusConnect pairs **Wix Madefor Display** for confident, geometric headings with **Instrument Sans** for highly legible body copy, metadata, and form controls, and **Source Code Pro** for timestamps or technical identifiers.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a responsive **12-column Fluid Grid** constrained to a `1200px` max-width container (`max-w-6xl`) on desktop, collapsing smoothly to 2 columns on tablet and 1 column on mobile. Every spacing decision adheres to an **8px grid** (`8px`, `16px`, `24px`, `32px`), with a `4px` micro-step for tight icon-to-label alignment.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
```

## Elevation & Depth

Hierarchy is established primarily through **low-contrast hairline borders** (`#E2E8F0`) on crisp white surfaces (`#FFFFFF`) resting against the `#F8FAFC` background, paired with subtle ambient shadows (`0 1px 3px rgba(17, 24, 39, 0.05)`) on interactive cards and sticky navigation.

## Shapes

A clear two-tier radius system keeps containers and interactive controls distinct:
- **Cards & Containers:** `12px` (`rounded-md` / `rounded-xl` mapped to `12px`)
- **Buttons & Inputs:** `8px` (`rounded` / `rounded-lg` mapped to `8px`)
- **Pills & Badges:** `9999px` (`rounded-full`)

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 12px
  xl: 12px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and purposeful, animating only color, opacity, and subtle transform. Hover states on cards and buttons respond in `150ms` with `ease-out`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Friendly, clear, and student-centric. Avoid corporate jargon.
- **Capitalisation:** Title Case for event names and primary navigation links; Sentence case for descriptions and alerts.
- **Button labels:** Action-oriented verb phrases (`View Details →`, `Register Now`, `Go to My Registrations`).
- **Dates & Capacity:** Concise, consistent formats (`Apr 12, 2025` or `12 Nov`, `5:00 PM`, `8 seats left`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
