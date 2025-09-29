# Fractal Component Library - Project Context

## Project Overview
This is a Fractal-based component library using atomic design principles and Twig templating.

## Tech Stack
- **Framework**: Fractal v1.5.13
- **Templating**: Twig v1.2.11
- **Build System**: Gulp 4
- **CSS Preprocessor**: SCSS/Sass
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
├── scss/               # Main SCSS files
├── scripts/           # JavaScript source files
├── public/            # Static assets and compiled CSS/JS
├── docs/              # Documentation
└── export/            # Static build output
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

## Development Notes
- Fractal runs on port 3333
- SCSS files are compiled with source maps and autoprefixer
- Components use `.twig` templates with `.config.json` for variants
- Static exports go to `/export` directory
- Public assets served from `/public`

## Component Naming Convention
- Components use BEM methodology
- Each component has:
  - `.twig` template file
  - `.config.json` configuration file
  - `_component-name.scss` styles (prefixed with underscore)