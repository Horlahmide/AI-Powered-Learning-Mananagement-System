---
name: Academic Intelligence System
colors:
  surface: "#f9f9ff"
  surface-dim: "#cfdaf2"
  surface-bright: "#f9f9ff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f0f3ff"
  surface-container: "#e7eeff"
  surface-container-high: "#dee8ff"
  surface-container-highest: "#d8e3fb"
  on-surface: "#111c2d"
  on-surface-variant: "#45464d"
  inverse-surface: "#263143"
  inverse-on-surface: "#ecf1ff"
  outline: "#76777d"
  outline-variant: "#c6c6cd"
  surface-tint: "#565e74"
  primary: "#000000"
  on-primary: "#ffffff"
  primary-container: "#131b2e"
  on-primary-container: "#7c839b"
  inverse-primary: "#bec6e0"
  secondary: "#006a61"
  on-secondary: "#ffffff"
  secondary-container: "#86f2e4"
  on-secondary-container: "#006f66"
  tertiary: "#000000"
  on-tertiary: "#ffffff"
  tertiary-container: "#2f1500"
  on-tertiary-container: "#c76c00"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  primary-fixed: "#dae2fd"
  primary-fixed-dim: "#bec6e0"
  on-primary-fixed: "#131b2e"
  on-primary-fixed-variant: "#3f465c"
  secondary-fixed: "#89f5e7"
  secondary-fixed-dim: "#6bd8cb"
  on-secondary-fixed: "#00201d"
  on-secondary-fixed-variant: "#005049"
  tertiary-fixed: "#ffdcc3"
  tertiary-fixed-dim: "#ffb77d"
  on-tertiary-fixed: "#2f1500"
  on-tertiary-fixed-variant: "#6e3900"
  background: "#f9f9ff"
  on-background: "#111c2d"
  surface-variant: "#d8e3fb"
typography:
  h1:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: "600"
    lineHeight: "1.2"
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: "600"
    lineHeight: "1.3"
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: "600"
    lineHeight: "1.4"
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: "400"
    lineHeight: "1.6"
    letterSpacing: "0"
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: "1.6"
    letterSpacing: "0"
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "400"
    lineHeight: "1.5"
    letterSpacing: "0"
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: "600"
    lineHeight: "1"
    letterSpacing: 0.05em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "500"
    lineHeight: "1"
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

The design system is engineered to evoke a sense of focused intelligence and quiet confidence. It targets a demographic that values academic rigor and productivity, moving away from the "toy-like" aesthetics of casual apps toward a professional, high-end SaaS environment.

The style is a synthesis of **Minimalism** and **Corporate Modernism**. It prioritizes high-density information architecture through generous whitespace, exceptional legibility, and a restrained decorative palette. The interface mimics the tactile quality of premium physical stationery through soft shadows and subtle layering, ensuring the user feels a sense of "calm productivity" rather than cognitive overload.

## Colors

The color strategy uses a deep, authoritative foundation contrasted with functional accents.

- **Primary (Midnight Blue):** Used for navigation, headers, and core branding elements to establish trust and intellectual depth.
- **Secondary (Muted Teal):** Reserved exclusively for progress indicators, success states, and growth-related metrics.
- **Support (Warm Gold):** Utilized sparingly for high-value highlights, achievements, and "lightbulb" AI moments.
- **Surface & Background:** The system utilizes a dual-layer white approach. The base background is a cool off-white, while interactive cards and containers use pure white to "pop" via elevation.
- **Text:** Graphite is used instead of pure black to reduce eye strain during long study sessions while maintaining a high contrast ratio.

## Typography

This design system leverages **Inter** for its mathematical precision and neutral character. The hierarchy is built on tight line heights for headlines and generous, breathable line heights for body copy to facilitate deep reading.

- **Headlines:** Feature subtle negative letter-spacing to create a "locked-in" premium feel.
- **Body:** Optimized for legibility with a slightly increased line height (1.6x) to prevent fatigue during long-form AI interactions.
- **Labels:** Small caps with tracking are used for metadata and sidebar category headers to provide clear distinction without increasing font size.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. While the main content containers respect a maximum width of 1280px to ensure line lengths remain readable, the internal workspace can flex.

- **The 8px Rhythm:** All spacing—from padding inside cards to the distance between sections—is a multiple of 8px (or 4px for micro-adjustments).
- **Margins:** Main page gutters are set to 24px, providing a safe breathing room on mobile and tablet.
- **Density:** High-density sidebars (Linear-inspired) are used for navigation, while low-density, centered layouts are used for the primary study/chat focus area (Notion-inspired).

## Elevation & Depth

This design system avoids heavy gradients in favor of **Ambient Shadows** and **Tonal Layering**.

1.  **Base Layer:** The soft off-white (#F8FAFC) background.
2.  **Raised Layer:** Primary cards and workspace areas use pure white (#FFFFFF). These are elevated by a very subtle 1px stroke (#E2E8F0) and an ultra-diffused shadow: `0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)`.
3.  **Overlay Layer:** Modals and dropdowns use a slightly more pronounced shadow to indicate height, often paired with a subtle backdrop blur (4px) to keep the user focused on the active task.

## Shapes

The shape language is defined by large, tasteful curves that soften the clinical nature of the deep navy palette.

- **Primary Components:** Buttons and input fields use a standard `0.5rem` (8px) radius.
- **Containers:** Large cards, study modules, and main workspace containers use `1rem` (16px) radius to create a distinct, modern silhouette.
- **Micro-elements:** Checkboxes and small tags use a `4px` radius to maintain structural integrity at small scales.

## Components

- **Primary Buttons:** Solid Midnight Blue with white text. Hover states involve a subtle lift (shadow increase) rather than a color shift.
- **Secondary Buttons:** Ghost style with a 1px border (#E2E8F0) and graphite text.
- **AI Response Cards:** Pure white background, 16px corner radius, and a 2px left-accent border in Muted Teal to indicate progress or active thought.
- **Input Fields:** Large, 48px height fields with a soft gray background that turns white with a 1px Midnight Blue border upon focus.
- **Progress Bars:** Thin 4px tracks using a faint Teal tint, with a solid Muted Teal fill.
- **Contextual Chips:** Small, pill-shaped tags with a light Amber background and dark Amber text for highlighting key concepts found by the AI.
- **Sidebar Nav:** High-density list items with subtle hover states (Light Gray background) and "active" indicators using a vertical Teal line.
