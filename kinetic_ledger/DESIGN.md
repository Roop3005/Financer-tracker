---
name: Kinetic Ledger
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#3c4a42'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#6c7a71'
  outline-variant: '#bbcabf'
  surface-tint: '#006c49'
  primary: '#006c49'
  on-primary: '#ffffff'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#4edea3'
  secondary: '#555f6d'
  on-secondary: '#ffffff'
  secondary-container: '#d6e0f1'
  on-secondary-container: '#596372'
  tertiary: '#585f6c'
  on-tertiary: '#ffffff'
  tertiary-container: '#9ca3b2'
  on-tertiary-container: '#323946'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#d9e3f4'
  secondary-fixed-dim: '#bdc7d8'
  on-secondary-fixed: '#121c28'
  on-secondary-fixed-variant: '#3e4755'
  tertiary-fixed: '#dce2f3'
  tertiary-fixed-dim: '#c0c7d6'
  on-tertiary-fixed: '#151c27'
  on-tertiary-fixed-variant: '#404754'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.04em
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
  xl: 32px
  2xl: 48px
  3xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

This design system is built for high-performance financial management, prioritizing clarity, speed, and precision. It draws heavily from the **Modern Minimalist** movement, specifically tailored for SaaS environments where data density must be balanced with visual breathing room.

The aesthetic is characterized by a "utility-first" luxury: it avoids unnecessary ornamentation in favor of perfect alignment, generous whitespace, and refined typography. The emotional response should be one of calm control and professional reliability. Every interaction should feel intentional and friction-less, mirroring the efficiency of tools used by high-output engineering and finance teams.

## Colors

The palette is grounded in a sophisticated off-white base to reduce eye strain and provide a premium "paper" feel. 

- **Primary Emerald:** Used sparingly for critical actions, success states, and key data points. It represents growth and financial health.
- **Charcoal Neutral:** The primary text color, chosen for high legibility without the harshness of pure black.
- **Subtle Borders:** Used to define structure without creating visual noise.
- **Chart Palette:** A harmonized trio of Emerald, Slate, and Sage ensures data visualizations remain professional and accessible.

## Typography

This design system utilizes **Geist** for its technical precision and modern feel. Its geometric construction ensures readability at all sizes, particularly in data-heavy tables.

- **Headlines:** Use tight letter spacing (-0.01em to -0.02em) to create a sophisticated, "editorial" look.
- **Labels/Data:** **JetBrains Mono** is introduced for small labels, currency values, and metadata to emphasize the "tracker" and "tool" nature of the product.
- **Hierarchy:** Use font weight rather than size to denote importance where possible, maintaining a tight range of font sizes for a more cohesive UI.

## Layout & Spacing

The design system operates on a strict **4px/8px grid**. All padding, margins, and heights must be multiples of 4.

- **Grid:** A 12-column fluid grid is used for the main content area.
- **Sidebar:** A fixed 240px left-hand sidebar for navigation. 
- **Content Max-Width:** Dashboard views should be capped at 1440px to ensure line lengths remain readable.
- **Density:** Favor `lg` (24px) spacing for container padding to emphasize the premium feel. Use `sm` (8px) for internal component spacing (e.g., icon to text).

## Elevation & Depth

Depth is communicated through **Tonal Layering** and **Soft Shadows** rather than heavy borders or gradients.

- **Level 0 (Background):** #F9FAFB. Used for the main application canvas.
- **Level 1 (Surface):** #FFFFFF. Used for cards and secondary navigation panels. Includes a subtle 1px border (#E5E7EB).
- **Shadows:** Use a single, highly diffused shadow for raised elements:
  - `box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05);`
- **Focus States:** Use a 2px outer ring of the Primary Emerald at 20% opacity.

## Shapes

The shape language is consistently "Rounded." 

- **Standard Elements:** Buttons, Inputs, and Badges use a 0.5rem (8px) radius.
- **Large Containers:** Cards and Modals use a 0.75rem (12px) radius to create a softer, more approachable frame for complex data.
- **Interactive States:** Hovering over list items or navigation links should reveal a 6px rounded background highlight.

## Components

### Buttons
- **Primary:** Background: Emerald Green (#10B981); Text: White. No gradient. Smooth transition to a slightly darker shade on hover.
- **Secondary (Ghost/Outline):** Border: #E5E7EB; Text: Charcoal (#1F2937). Background becomes #F3F4F6 on hover.

### Inputs
- **Field:** Background: #FFFFFF; Border: 1px solid #E5E7EB. 
- **Focus:** Border color changes to Emerald Green (#10B981) with a soft outer glow.
- **Typography:** Uses `body-sm` for input text and `label-md` for field labels.

### Cards
- **Style:** White background, 1px border (#E5E7EB), and the "Level 1" soft shadow. 
- **Padding:** Always 24px (`lg`) to ensure data doesn't feel cramped.

### Navigation (Sidebar)
- **Container:** Background: #F9FAFB (matches background) or slightly offset white.
- **Active State:** Text becomes Charcoal (#1F2937) with a font weight of 500; a vertical 2px Emerald indicator appears on the far left or a soft grey background pill is applied.

### Status Badges
- **Success:** Soft green background (#D1FAE5) with Emerald text (#065F46).
- **Warning:** Soft amber background (#FEF3C7) with amber text (#92400E).
- **Neutral:** Soft grey background (#F3F4F6) with grey text (#374151).

### Charts
- **Line/Bar:** Use 2px stroke widths for lines. Use the defined Chart Palette. Ensure tooltip popovers follow the Card component styling but with reduced padding (12px).