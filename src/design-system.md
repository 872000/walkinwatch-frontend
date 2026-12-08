# WalkInWatch Design System

Last updated: {{today}}

---

## 1. Foundations

### 1.1 Color Tokens

All colors are defined via CSS custom properties. Themes are applied by toggling
`data-theme="light"` / `data-theme="dark"` on the `<html>` element.

#### Global Tokens

- `--ww-bg` – main background
- `--ww-bg-soft` – secondary panels
- `--ww-card-bg` – card background
- `--ww-card-border` – card border color
- `--ww-card-radius` – card border radius
- `--ww-shell-bg` – header + sidebar background
- `--ww-shell-border` – header + sidebar borders
- `--ww-shell-text` – header + sidebar text
- `--ww-text-primary` – primary text
- `--ww-text-secondary` – secondary text
- `--ww-accent` – primary accent (indigo)
- `--ww-accent-2` – secondary accent (pink)
- `--ww-input-*` – input background / borders / focus styles
- `--ww-shadow-soft` – default elevation shadow
- `--ww-body-bg` – background gradient for body

#### Light Theme (`:root`)

- Background: `--ww-bg: #f5f7fa`
- Card: `--ww-card-bg: #ffffff`
- Shell: `--ww-shell-bg: #0f172a`
- Text:
  - Primary: `#1f2937`
  - Secondary: `#4b5563`
- Inputs:
  - Background: `#ffffff`
  - Border: `rgba(0,0,0,0.12)`
- Accents:
  - Indigo: `#6366f1`
  - Pink: `#ec4899`

#### Dark Theme (`html[data-theme="dark"]`)

- Background: `--ww-bg: #050816`
- Card: `--ww-card-bg: rgba(15,23,42,0.96)`
- Shell: `--ww-shell-bg: rgba(15,23,42,0.96)`
- Text:
  - Primary: `#e5e7eb`
  - Secondary: `#9ca3af`
- Inputs:
  - Background: `rgba(15,23,42,0.75)`
  - Border: `rgba(148,163,184,0.55)`

---

## 2. Typography

- Base font: `system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", Arial`
- Sizes:
  - Page title: `18px`, `font-weight: 600`
  - Section/card title: `16px`, `font-weight: 600`
  - Body text: `14px–15px`
  - Caption / meta: `11px–13px`, uppercase for labels where appropriate

Guidelines:

- Use **sentence case** for all labels and navigation.
- Reserve uppercase only for subtle metadata like roles or small labels.

---

## 3. Layout

### 3.1 App Shell

- Grid layout:

  ```txt
  "header header"
  "sidebar main"
header height: auto, sticky to top

sidebar width:

Collapsed: 68px

Expanded: 240px

main content:

Padding: 24px 32px 32px

3.2 Spacing

Small gap: 6–8px

Default gap: 12–16px

Large gap: 20–24px

Card padding: 20–24px

4. Components
4.1 Card (.apple-card / <Card />)

Usage: container for any logical grouping (queue state, token creation, etc.)

Appearance:

Background: --ww-card-bg

Border radius: --ww-card-radius (16px)

Shadow: --ww-shadow-soft

Interaction:

Hover:

Elevation increases

Tilt based on pointer position using --tilt-x / --tilt-y

Content:

Optional title (h2)

Optional subtitle (.apple-card__subtitle)

Body content (children)

4.2 Button (.button)

Variants:

Primary: .button.button--primary

Gradient from --ww-accent to --ww-accent-2

White text

Elevated with shadow, slightly lifts on hover

Ghost: .button.button--ghost

Transparent background

Border using rgba(148,163,184,0.7)

Used for low emphasis actions (cancel, secondary controls, theme toggle)

Guidelines:

One primary button per panel or logical form.

Ghost buttons for secondary actions and controls.

4.3 Sidebar Items (.app-sidebar__item)

Layout:

Icon on the left (20px rounded)

Label text, only visible when sidebar is expanded

Active state:

Gradient background using --ww-accent and --ww-accent-2

White text

Hover:

Slight translation upwards

Subtle background highlight

4.4 Forms

Labels: 13px, medium weight, secondary color

Inputs:

Rounded (12–14px)

Use --ww-input-* tokens for theme safety

Validation:

Error text: .form-error, red tones

Success text: .form-success, green tones

5. Theming
5.1 Mechanism

Theme is stored in localStorage under key "ww-theme".

useTheme hook:

Reads saved theme or uses prefers-color-scheme.

Sets <html data-theme="light|dark">.

Exposes theme and toggleTheme().

5.2 Theme Switcher

Implemented as a ghost button in the header.

Label: "Dark mode" / "Light mode" based on current theme.

Accessible with aria-label for screen readers.

6. Motion & Depth
6.1 Card Tilt

Interactive 3D tilt on hover using CSS custom properties:

--tilt-x, --tilt-y controlled by pointer position.

transform-style: preserve-3d + will-change: transform for smoothness.

Guidelines:

Use tilt only on cards, not on critical interactive controls like primary buttons.

Keep angles conservative (±6deg) to avoid nausea.

7. Usage Guidelines

Always use the design tokens
Never hard-code colors inside components. Use var(--ww-*).

Prefer composition over new variants
Reuse Card + Button + form patterns; avoid one-off layouts.

Maintain contrast
When adding new UI, verify contrast for both light and dark themes.

Keep shell consistent
Header + sidebar should always use the shell tokens, not raw colors.

End of Design System.

