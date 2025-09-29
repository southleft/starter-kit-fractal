---
title: Typography Tokens
---

# Typography Tokens

Typography tokens define font families, weights, and complete type styles. This page is auto-generated from `/tokens/base/typography.json`.

<link rel="stylesheet" href="../public/css/theme.css">

<style>
.typography-grid {
  display: grid;
  gap: 2rem;
  margin: 2rem 0;
}

.typography-item {
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.typography-sample {
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
}

.typography-details {
  font-family: monospace;
  font-size: 12px;
  color: #666;
  line-height: 1.4;
}

.typography-token {
  color: #0066cc;
  font-weight: bold;
}
</style>

## Font Families

<div class="typography-grid">
  <div class="typography-item">
    <div class="typography-sample" style="font-family: 'GT America', sans-serif;">
      The quick brown fox jumps over the lazy dog
    </div>
    <div class="typography-details">
      <div class="typography-token">--ds-font-family-primary</div>
      <div>Font: GT America</div>
    </div>
  </div>
  <div class="typography-item">
    <div class="typography-sample" style="font-family: 'Signifier', sans-serif;">
      The quick brown fox jumps over the lazy dog
    </div>
    <div class="typography-details">
      <div class="typography-token">--ds-font-family-secondary</div>
      <div>Font: Signifier</div>
    </div>
  </div>
</div>

## Font Weights

<div class="typography-grid">
  <div class="typography-item">
    <div class="typography-sample" style="font-weight: Regular;">
      Font Weight regular (Regular)
    </div>
    <div class="typography-details">
      <div class="typography-token">--ds-font-weight-regular</div>
      <div>Weight: Regular</div>
    </div>
  </div>
  <div class="typography-item">
    <div class="typography-sample" style="font-weight: Medium;">
      Font Weight medium (Medium)
    </div>
    <div class="typography-details">
      <div class="typography-token">--ds-font-weight-medium</div>
      <div>Weight: Medium</div>
    </div>
  </div>
  <div class="typography-item">
    <div class="typography-sample" style="font-weight: Bold;">
      Font Weight bold (Bold)
    </div>
    <div class="typography-details">
      <div class="typography-token">--ds-font-weight-bold</div>
      <div>Weight: Bold</div>
    </div>
  </div>
  <div class="typography-item">
    <div class="typography-sample" style="font-weight: Italic;">
      Font Weight italic (Italic)
    </div>
    <div class="typography-details">
      <div class="typography-token">--ds-font-weight-italic</div>
      <div>Weight: Italic</div>
    </div>
  </div>
</div>

## Typography Styles

<div class="typography-grid">
</div>

## Usage

Use typography tokens in your CSS/SCSS:

```css
h1 {
  font: var(--ds-typography-display-lg);
}

.body-text {
  font: var(--ds-typography-body-md);
}

.custom-font {
  font-family: var(--ds-font-family-primary);
  font-weight: var(--ds-font-weight-bold);
}
```

**Note:** Run `npm run generate:typography-docs` to update this page after modifying typography tokens.
