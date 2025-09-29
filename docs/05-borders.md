---
title: Border Tokens
---

# Border Tokens

Border tokens define widths, radius values, and styles for consistent borders. This page is auto-generated from `/tokens/base/borders.json`.

<style>
.borders-grid {
  display: grid;
  gap: 1rem;
  margin: 2rem 0;
}

.border-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.border-demo {
  width: 80px;
  height: 60px;
  background: #f8f9fa;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #666;
}

.border-details {
  flex: 1;
}

.border-name {
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 4px;
}

.border-token {
  font-family: monospace;
  font-size: 12px;
  color: #0066cc;
  margin-bottom: 2px;
}

.border-value {
  font-family: monospace;
  font-size: 11px;
  color: #666;
}
</style>

## Border Widths

<div class="borders-grid">
  <div class="border-item">
    <div class="border-demo" style="border: 1px solid #007acc;">
      1px
    </div>
    <div class="border-details">
      <div class="border-name">default</div>
      <div class="border-token">--ds-border-width</div>
      <div class="border-value">1px</div>
    </div>
  </div>
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc;">
      2px
    </div>
    <div class="border-details">
      <div class="border-name">md</div>
      <div class="border-token">--ds-border-width-md</div>
      <div class="border-value">2px</div>
    </div>
  </div>
</div>

## Border Radius

<div class="borders-grid">
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: 4px; background: #e3f2fd;">
      4px
    </div>
    <div class="border-details">
      <div class="border-name">sm</div>
      <div class="border-token">--ds-border-radius-sm</div>
      <div class="border-value">4px</div>
    </div>
  </div>
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: 12px; background: #e3f2fd;">
      12px
    </div>
    <div class="border-details">
      <div class="border-name">default</div>
      <div class="border-token">--ds-border-radius</div>
      <div class="border-value">12px</div>
    </div>
  </div>
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: 16px; background: #e3f2fd;">
      16px
    </div>
    <div class="border-details">
      <div class="border-name">md</div>
      <div class="border-token">--ds-border-radius-md</div>
      <div class="border-value">16px</div>
    </div>
  </div>
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: 48px; background: #e3f2fd;">
      48px
    </div>
    <div class="border-details">
      <div class="border-name">round</div>
      <div class="border-token">--ds-border-radius-round</div>
      <div class="border-value">48px</div>
    </div>
  </div>
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: {border.radius.sm}; background: #e3f2fd;">
      {border.radius.sm}
    </div>
    <div class="border-details">
      <div class="border-name">input</div>
      <div class="border-token">--ds-border-radius-input</div>
      <div class="border-value">{border.radius.sm}</div>
    </div>
  </div>
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: {border.radius.@}; background: #e3f2fd;">
      {border.radius.@}
    </div>
    <div class="border-details">
      <div class="border-name">image</div>
      <div class="border-token">--ds-border-radius-image</div>
      <div class="border-value">{border.radius.@}</div>
    </div>
  </div>
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: {border.radius.md}; background: #e3f2fd;">
      {border.radius.md}
    </div>
    <div class="border-details">
      <div class="border-name">card</div>
      <div class="border-token">--ds-border-radius-card</div>
      <div class="border-value">{border.radius.md}</div>
    </div>
  </div>
  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: 0; background: #e3f2fd;">
      0
    </div>
    <div class="border-details">
      <div class="border-name">button</div>
      <div class="border-token">--ds-border-radius-button</div>
      <div class="border-value">0</div>
    </div>
  </div>
</div>

## Usage in CSS/SCSS

```css
.card {
  border: var(--ds-border-width) solid #ddd;
  border-radius: var(--ds-border-radius);
}

.button {
  border: var(--ds-border-width-md) solid transparent;
  border-radius: var(--ds-border-radius-button);
}

.input {
  border: var(--ds-border-width) solid #ccc;
  border-radius: var(--ds-border-radius-input);
}

/* Combining with other tokens */
.component {
  border: var(--ds-border-width) solid var(--ds-color-neutral-light-700);
  border-radius: var(--ds-border-radius-sm);
}
```

**Note:** Run `npm run generate:borders-docs` to update this page after modifying border tokens.
