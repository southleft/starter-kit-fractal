# Fractal Component Library - Project Context

## Project Overview
This is a Fractal-based component library using atomic design principles, Twig templating, and Style Dictionary for design token management.

## Tech Stack
- **Framework**: Fractal v1.5.13
- **Templating**: Twig v1.2.11
- **Build System**: Gulp 4
- **CSS Preprocessor**: SCSS/Sass
- **Design Tokens**: Style Dictionary v3.9.2
- **Design System**: Atomic Design (atoms, molecules, organisms, templates, pages)

## Project Structure
```
/
├── components/          # Fractal components organized by atomic level
│   ├── 00-base/        # Base styles, variables, mixins, grid
│   ├── 01-atoms/       # Basic building blocks (buttons, inputs, images, etc.)
│   ├── 02-molecules/   # Compound components (cards, forms, navigation)
│   ├── 03-organisms/   # Complex sections (header, footer, content areas)
│   ├── 04-templates/   # Page layouts
│   └── 05-pages/       # Example pages
├── tokens/             # Style Dictionary design tokens (JSON)
│   ├── base/           # Core token definitions
│   └── theme/          # Theme-specific overrides
├── styles/             
│   └── tokens/         # Generated SCSS token files
├── scss/               # Main SCSS files
├── scripts/            # JavaScript source files + doc generators
│   └── generate-*.js   # Documentation generation scripts
├── public/             # Static assets and compiled CSS/JS
│   └── css/theme.css   # Compiled design tokens as CSS custom properties
├── docs/               # Auto-generated documentation
└── export/             # Static build output
```

## Key Commands
```bash
# Development
npm run dev              # Start Fractal server (port 3333) + Gulp watch
npm run fractal:start    # Start Fractal server only with browser sync
npm run gulp            # Run Gulp tasks

# Build
npm run build           # Compile assets and build static export
npm run fractal:build   # Build static Fractal export only

# Gulp Tasks
gulp sass              # Compile SCSS files
gulp scripts           # Bundle and minify JS
gulp watch            # Watch for file changes
gulp lint:sass        # Lint SCSS files
```

## Configuration Files
- `fractal.config.js` - Fractal setup, Twig adapter config, Mandelbrot theme
- `gulpfile.js` - Build tasks for SCSS and JS compilation
- `package.json` - Dependencies and npm scripts

## Custom Twig Functions
- `bem(base, element, modifiers, extras)` - Generate BEM class names
- `attributes(attributes)` - Generate HTML attributes from object

## Design Token System

### Token Organization
- **Base Tokens**: Core design values in `/tokens/base/`
  - colors.json - Color palette (brand, neutral, semantic colors)
  - typography.json - Font families, sizes, line heights, weights
  - spacing.json - Spacing scale (0.25rem to 4rem)
  - borders.json - Border widths, radii, styles
  - shadows.json - Box shadow definitions
  
- **Theme Tokens**: Context-specific overrides in `/tokens/theme/`
  - inverted/ - Dark theme overrides

### Token Build Process
1. **Style Dictionary** (`tokens/tokens-config.js`) processes JSON tokens
2. Outputs multiple formats:
   - SCSS variables → `/styles/tokens/*.scss`
   - CSS custom properties → `/public/css/theme.css`
3. Semantic tokens provide context-aware values (background, content, border)

### Documentation Generation
Documentation is auto-generated from token sources using scripts in `/scripts/`:
- `generate-color-docs.js` - Creates color palette documentation
- `generate-typography-docs.js` - Typography scale and examples
- `generate-spacing-docs.js` - Spacing scale visualization
- `generate-borders-docs.js` - Border styles and radii examples
- `generate-shadows-docs.js` - Shadow elevation examples
- `generate-themes-docs.js` - Theme comparison and demos

Run `npm run build:docs` to regenerate all documentation pages.

## Development Notes
- Fractal runs on port 3333
- SCSS files are compiled with source maps and autoprefixer
- Components use `.twig` templates with `.config.json` for variants
- Static exports go to `/export` directory
- Public assets served from `/public`
- Design tokens use CSS custom properties for runtime theming
- Documentation pages in `/docs/` are auto-generated - do not edit directly

## Component Naming Convention
- Components use BEM methodology
- Each component has:
  - `.twig` template file
  - `.config.json` configuration file
  - `_component-name.scss` styles (prefixed with underscore)