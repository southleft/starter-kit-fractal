---
title: Component Library Overview
---

Welcome to the component library. This is a collection of reusable UI components built with modern web standards and best practices.

## What is this?

This component library provides a systematic approach to building user interfaces. It includes:

- **Reusable components** that can be used across projects
- **Design tokens** managed with Style Dictionary for consistent styling
- **Documentation** and examples for each component
- **Production-ready code** that can be copied and implemented

## Getting Started

### Development

1. **Install dependencies**: `npm install`
2. **Build design tokens**: `npm run build:tokens`
3. **Start development server**: `npm run dev`
4. **View at**: `http://localhost:3333`

### Production Build

1. **Build everything**: `npm run build`
2. **Export static files**: Components and documentation will be built to `/export`

## Structure

The library follows atomic design principles:

| Directory      | Purpose                 | Examples                      |
| -------------- | ----------------------- | ----------------------------- |
| `00-base`      | Foundation styles       | Colors, typography, spacing   |
| `01-atoms`     | Basic building blocks   | Buttons, inputs, links        |
| `02-molecules` | Simple component groups | Forms, navigation items       |
| `03-organisms` | Complex components      | Headers, footers, sections    |
| `04-templates` | Page layouts            | Grid systems, page structures |

## Using Components

Each component includes:

- **Preview** - Visual example of the component
- **Code** - HTML/Twig markup to copy
- **Documentation** - Usage notes and variations
- **Configuration** - Available options and data structure

## Design Tokens

Design tokens provide consistent values across the design system and are managed using [Style
Dictionary](https://amzn.github.io/style-dictionary/). This allows for:

- **Platform-agnostic tokens** - JSON source files that compile to multiple formats
- **Consistent styling** - Single source of truth for design decisions
- **Scalable theming** - Easy creation of theme variations
- **Automated builds** - Tokens automatically compile to CSS custom properties

### Token Categories

- **Colors** - Brand colors, neutrals, semantic colors
- **Typography** - Font families, sizes, weights, line heights
- **Spacing** - Consistent spacing scale
- **Breakpoints** - Responsive design breakpoints
- **Shadows** - Elevation and depth
- **Borders** - Border styles and radii

### Token Structure

Tokens are organized in `/tokens` directory:

- `base/` - Core design tokens shared across all themes
- `theme/` - Theme-specific token overrides

All tokens compile to CSS custom properties with the `--ds-` prefix and are available in `/styles/tokens/`.

### Updating Tokens

1. Edit JSON files in `/tokens` directory
2. Run `npm run build:tokens` to compile changes
3. Tokens automatically generate CSS custom properties
