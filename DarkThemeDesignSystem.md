---
name: Lumina Learning
colors:
  surface-background: "#0E1511"
  surface-container-lowest: "#09100C"
  surface-container-low: "#161D19"
  surface-container-high: "#242C27"
  outline-muted: "#3C4A42"
  on-surface-variant: "#BBCABF"
  success-glow: rgba(78, 222, 163, 0.3)
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: "700"
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 28px
  title-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "700"
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: "700"
    lineHeight: 12px
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: "500"
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  stack-sm: 8px
  stack-md: 16px
  container-padding: 32px
  section-gap: 24px
---

## Brand & Style

Lumina Learning is a high-performance educational dashboard designed for focused, data-driven students. The brand personality is **Systematic, Encouraging, and Technical**. It utilizes a **Modern Corporate** aesthetic with a heavy focus on "Dark Mode Efficiency," reducing eye strain during long study sessions while using vibrant neon accents to highlight progress and achievements.

The visual style leans into a refined dark interface that avoids pure black in favor of deep, "inky" greens and charcoals. This creates a sophisticated, layered environment where information density is high but remains legible through clear typographic hierarchy and purposeful use of "Emerald" energy.

## Colors

The palette is built on a "Fidelity" dark-mode logic.

- **Primary (#4EDE93):** A vibrant emerald green used for high-action items, progress indicators, and "streak" branding. It symbolizes growth and completion.
- **Secondary (#F59E0B):** A warm amber used sparingly for secondary focus areas or alerts to prevent the UI from feeling too mono-chromatic.
- **Neutral/Surface:** The system uses a multi-tiered dark green scale. The background starts at a deep `#0E1511`, with interactive components resting on a slightly lighter `#161D19` to provide subtle contrast.
- **Outlines:** Instead of shadows, the system relies on low-contrast borders (`#3C4A42`) to define shapes without breaking the dark-mode immersion.

## Typography

The system uses **Inter** exclusively to maintain a utilitarian, "pro-tool" feel.

- **Hierarchy:** High contrast is achieved through weight rather than size variation. Bold (700) is used for "Good Morning" greetings and key stats, while Medium (500) and Regular (400) handle secondary metadata.
- **Micro-copy:** The use of uppercase, tracked-out labels for category headers (e.g., "TIME SPENT") provides a technical, dashboard-like feel.
- **Clarity:** Line heights are kept tight (1.2x to 1.4x) to ensure that the data-heavy layout remains compact and scannable on mobile devices.

## Layout & Spacing

The layout follows a **Fluid Content Model** with standard lateral margins of 24px (gutter).

- **Vertical Rhythm:** A base unit of 8px is used. Related items (like a header and its subtext) use 4px or 8px gaps, while major sections are separated by 24px.
- **Grid:** On mobile, components utilize a 2-column grid for statistics to maximize vertical real estate. Content cards (Recent Materials) utilize an overflow-x "carousel" pattern to allow for infinite horizontal scrolling without cluttering the vertical flow.
- **Safe Zones:** The bottom of the screen maintains a 48px padding buffer to ensure accessibility and clear breathing room for the final content blocks.

## Elevation & Depth

Lumina Learning uses **Tonal Layering and Inner Shadows** rather than traditional drop shadows.

- **The Ground:** The base background is the darkest layer (`#0E1511`).
- **The Raised Surface:** Cards and containers use `#09100C` (Lowest) with a 1px border of `#3C4A42`. This creates a "recessed" or "carved" look.
- **Interactive Depth:** Buttons and active states utilize subtle inner shadows (`shadow-inner`) to appear tactile and pressed.
- **Glow Effects:** Critical success metrics (like the active day in the mastery chart) use a primary-colored outer glow (bloom) to draw the eye without needing extreme elevation.

## Shapes

The shape language is **Rounded and Modern**, using a tiered approach to corner radii:

- **Primary Cards:** 12px (0.75rem / `xl`) for main containers like the Streak Card and Stats items.
- **Small Components:** 8px (0.5rem / `lg`) for buttons, search bars, and input fields.
- **Avatars/Icons:** Full circle (9999px) for user profiles and decorative circular elements to provide organic contrast to the structured grid.
- **Data Bars:** Fully rounded ends (pill-shaped) for progress bars and chart indicators.

## Components

### Buttons

- **Primary:** Background `#4EDE93`, Text `#003824`. High-contrast, bold weight.
- **Ghost/Surface:** Background `#242C27`, Text `#DDE4DD`. Used for secondary actions like "View Progress History."

### Cards

- **Stat Cards:** 1px border `#3C4A42`, Background `#09100C`. Icons within these cards should use a 40px rounded box with a subtle background tint.
- **Material Cards:** Feature a top-aligned image area (h-24) with a grayscale/overlay filter to keep the focus on the title text below.

### Progress Indicators

- **Linear Bars:** 8px height, container background `#2F3632`, fill color `#4EDE93`.
- **Mastery Chart:** Vertical bars with 2px top-rounding. The active/current day is highlighted with a primary glow effect.

### Focus List Items

- **Accented Items:** Use a 4px left-border (Primary or Secondary) to denote specific categories or urgency. Backgrounds should be slightly lighter than the main page background to indicate interactivity.
