---
name: Synthetic Intelligence Aura
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#3a393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1c1b1c'
  surface-container: '#201f20'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e5e2e3'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#e5e2e3'
  inverse-on-surface: '#313031'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#bec6e0'
  on-tertiary: '#283044'
  tertiary-container: '#8990a8'
  on-tertiary-container: '#22293d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#131314'
  on-background: '#e5e2e3'
  surface-variant: '#353436'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-base:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 24px
  gutter: 16px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is engineered for a high-performance SaaS environment that feels both authoritative and visionary. It targets a sophisticated user base—developers, data scientists, and enterprise leaders—who equate visual precision with computational power. 

The aesthetic identity is **Modern Glassmorphism** evolved for the "Dark Mode" era. It utilizes deep, near-black surfaces to create a sense of infinite depth, while glass-like layers provide structural clarity. The emotional response is one of "focused intelligence": calm, high-tech, and premium. Design elements should feel like they are floating in a digital void, illuminated by internal logic and data-driven energy.

## Colors

The palette is anchored in **Pure Black (#050505)** for the canvas to maximize the contrast of the glowing accents. **Deep Charcoal (#0A0A0B)** acts as the primary surface color for containers to differentiate them from the void.

- **Primary (Electric Purple):** Used for primary actions, success states, and high-energy focal points.
- **Secondary (Cyan):** Used for data visualization, secondary highlights, and interactive hover states.
- **Surface Strategy:** Layers are built using semi-transparent whites (0.03 to 0.08 opacity) over dark backgrounds to achieve a "smoked glass" effect. 
- **Glows:** Use low-spread shadows with the Primary or Secondary hex codes to simulate light emission from interactive elements.

## Typography

This design system utilizes **Geist** as its primary typeface to leverage its technical, precise, and minimal characteristics. The monospaced **JetBrains Mono** is introduced for labels, metadata, and code snippets to reinforce the SaaS/Developer-centric nature of the platform.

Headlines should use tight tracking (letter-spacing) to feel modern and impactful, while body text requires generous line-height to maintain readability against dark backgrounds. Labels should always be in uppercase when using the monospaced font to create a clear "system" look.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a max-width container of 1440px for desktop. It utilizes an 8px base unit for all spatial relationships.

- **Desktop:** 12-column grid, 24px gutters, 40px side margins.
- **Tablet:** 8-column grid, 16px gutters, 24px side margins.
- **Mobile:** 4-column grid, 16px gutters, 16px side margins.

Margins between distinct sections should be expansive (stack-lg) to allow the glass elements to "breathe" and prevent the UI from feeling cluttered.

## Elevation & Depth

Depth is not communicated through traditional drop shadows but through **Backdrop Blurs** and **Tonal Stacking**.

1.  **Level 0 (Background):** Pure black (#050505).
2.  **Level 1 (Cards/Panels):** Deep Charcoal (#0A0A0B) with a 1px solid border at 10% white opacity.
3.  **Level 2 (Modals/Overlays):** Glassmorphic surfaces using `backdrop-filter: blur(12px)` and a slightly lighter fill.
4.  **Interactive Depth:** When hovered, elements should transition to a 1px Primary color border with a 0px blur, 10px spread "outer glow" using the Primary color at 20% opacity.

## Shapes

The design system uses **Rounded (0.5rem)** corners as the standard for all UI components. This softens the technical aesthetic, making the advanced AI features feel approachable and modern rather than industrial or brutalist. 

- Large containers and cards use `rounded-xl` (1.5rem) to create a clear distinction between the layout structure and the individual elements within.
- Small interactive components like tags or checkboxes use a tighter `rounded-sm` (0.25rem) to maintain a sharp, precise look.

## Components

### Buttons
Primary buttons use a solid gradient from Electric Purple to a deeper violet. Secondary buttons are "Ghost" style with a 1px white border at 15% opacity and a subtle blur background.

### Premium Cards
Cards are the core of this system. They must feature a subtle `linear-gradient` border (from top-left to bottom-right) that transitions from White (10% opacity) to Transparent. On hover, the border color shifts to the Primary Electric Purple.

### Input Fields
Inputs are high-contrast: black backgrounds with a 1px charcoal border. Upon focus, the border glows Cyan and the backdrop blur increases slightly to make the field "pop" from the layout.

### Chips & Badges
Small, monospaced text inside a pill-shaped container with a low-opacity Primary color fill (e.g., 10% opacity purple background with 100% opacity purple text).

### Role-Based Hierarchy
Different user roles or AI statuses should be color-coded using the accent palette: 
- **Admin/AI Active:** Electric Purple.
- **User/Data Streams:** Cyan.
- **System Alerts:** Crimson (Utility).