# Fractal Component Library

A modern component library built with Fractal, featuring Style Dictionary for design token management and automated documentation generation.

## Context-Based Design Systems (CBDS) Alignment

This starter kit is designed to align with [Southleft's Context-Based Design Systems](https://southleft.com/insights/design-systems/context-based-design-systems-a-new-model-for-the-ai-driven-product-lifecycle/) approach—a new paradigm where design systems encode not just how something looks, but what it means, how it behaves, and when it should be used.

### How This Starter Kit Embodies CBDS Principles

**Structured Context Through Design Tokens**  
Style Dictionary transforms design decisions into structured, semantic tokens that carry meaning and intent through every phase of development. These aren't just color values—they're contextual decisions about when and how to use them.

**Automated Documentation as Living Context**  
The build scripts automatically generate documentation from token sources, ensuring that the intent behind design decisions is always current and accessible. This creates a single source of truth that both humans and AI can understand.

**Semantic Token Architecture**  
The token system uses semantic naming (background-primary, content-default, border-subtle) that describes purpose rather than appearance. This context travels with the component, enabling smarter handoffs and better automation.

**Theme Variations as Contextual States**  
The inverted theme demonstrates how the same components adapt to different contexts while maintaining their structural integrity and intent.

**Ready for AI-Driven Workflows**  
With structured tokens, clear documentation, and semantic naming conventions, this system is prepared for the next generation of AI-assisted development where context enables more intelligent code generation and design-to-code workflows.

---

This component library is built using [Fractal](https://fractal.build/) and enhanced with [Style Dictionary](https://amzn.github.io/style-dictionary/) for robust design token management.

## What's New in This Version

This starter kit includes several enhancements over the basic Fractal setup:

### Design Token System
- **Style Dictionary Integration**: Automated design token generation from JSON source files
- **Multi-theme Support**: Includes default and inverted theme variations
- **Semantic Tokens**: Context-aware design tokens for consistent theming
- **SCSS Variables**: Tokens are compiled to CSS custom properties and SCSS variables

### Automated Documentation
- **Token Documentation**: Auto-generated documentation pages for all design tokens
- **Live Examples**: Interactive demos showing token usage and theme variations
- **Build Scripts**: Automated generation of documentation from token sources

### Build System Enhancements
- **Token Build Pipeline**: `npm run build:tokens` compiles design tokens to CSS/SCSS
- **Documentation Generation**: Individual scripts for each token category (colors, typography, spacing, borders, shadows, themes)
- **Full Build Process**: `npm run build` runs the complete pipeline: tokens → styles → docs → static export

## Requirements

You'll need a [supported LTS version](https://github.com/nodejs/Release) of Node. Fractal may work on unsupported versions, but there is no active support from Fractal and new features may not be backwards compatible with EOL versions of Node.

This component library utilizes the following dependencies:

- [Node.js](https://nodejs.org/en/)
- [Fractal](https://fractal.build/)
- [Style Dictionary](https://amzn.github.io/style-dictionary/) - Design token management
- [Gulp](https://gulpjs.com/) - Build automation
- [Sass](https://sass-lang.com/) - CSS preprocessing

## Getting started

### Install into your project (recommended)

```shell
npm install
```

Then create your `fractal.config.js` file in the project root, and configure using the [official documentation][docs].

Start up the project with an alias under the `scripts` section in your package.json as a shortcut.

e.g.

```json
"scripts": {
  "dev": "run-p gulp:watch fractal:start",
  "build": "npm run build:tokens && npm run gulp:build && npm run build:docs && npm run fractal:build",
  "build:tokens": "node ./tokens/tokens-config.js",
  "build:docs": "npm run generate:all-docs",
  "generate:all-docs": "npm run generate:color-docs && npm run generate:typography-docs && npm run generate:spacing-docs && npm run generate:borders-docs && npm run generate:shadows-docs && npm run generate:themes-docs",
  "generate:color-docs": "node ./scripts/generate-color-docs.js",
  "generate:typography-docs": "node ./scripts/generate-typography-docs.js",
  "generate:spacing-docs": "node ./scripts/generate-spacing-docs.js",
  "generate:borders-docs": "node ./scripts/generate-borders-docs.js",
  "generate:shadows-docs": "node ./scripts/generate-shadows-docs.js",
  "generate:themes-docs": "node ./scripts/generate-themes-docs.js",
  "gulp:build": "gulp build",
  "gulp:watch": "gulp watch",
  "fractal:start": "fractal start --sync",
  "fractal:build": "fractal build"
}
```

### Available Commands

```shell
# Development
npm run dev              # Start Fractal server + watch for changes

# Build commands
npm run build            # Complete build: tokens → styles → docs → static export
npm run build:tokens     # Compile design tokens from JSON to CSS/SCSS
npm run build:docs       # Generate all documentation pages

# Documentation generation (individual)
npm run generate:color-docs      # Generate color token documentation
npm run generate:typography-docs # Generate typography documentation
npm run generate:spacing-docs    # Generate spacing documentation
npm run generate:borders-docs    # Generate border documentation
npm run generate:shadows-docs    # Generate shadow documentation
npm run generate:themes-docs     # Generate theme variation documentation
```

### Design Token Structure

The design tokens are organized in the `/tokens` directory:

```
tokens/
├── base/               # Core design tokens
│   ├── colors.json     # Color palette definitions
│   ├── typography.json # Font families, sizes, weights
│   ├── spacing.json    # Spacing scale
│   ├── borders.json    # Border styles and radii
│   └── shadows.json    # Box shadow definitions
├── theme/              # Theme-specific overrides
│   └── inverted/       # Dark/inverted theme tokens
└── tokens-config.js    # Style Dictionary configuration
```

Tokens are compiled to:
- `/styles/tokens/` - SCSS variables and mixins
- `/public/css/` - CSS custom properties for runtime theming

### Installing globally

```shell
npm i -g @frctl/fractal
```

This will also give you global access to the `fractal` command which you can use to scaffold a new Fractal project with `fractal new`.

The downside is that it's then difficult to use different Fractal versions on different projects.
