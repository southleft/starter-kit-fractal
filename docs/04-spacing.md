---
title: Spacing Tokens
---

# Spacing Tokens

Spacing tokens provide consistent spacing throughout the design system. This page is auto-generated from `/tokens/base/spacing.json`.

<style>
.spacing-grid {
  display: grid;
  gap: 1rem;
  margin: 2rem 0;
}

.spacing-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.spacing-visual {
  background: #007acc;
  height: 24px;
  border-radius: 2px;
  flex-shrink: 0;
}

.spacing-details {
  flex: 1;
}

.spacing-name {
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 4px;
}

.spacing-token {
  font-family: monospace;
  font-size: 12px;
  color: #0066cc;
  margin-bottom: 2px;
}

.spacing-value {
  font-family: monospace;
  font-size: 11px;
  color: #666;
}

.spacing-usage {
  margin: 2rem 0;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.spacing-example {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1rem 0;
  padding: 1rem;
  background: #e9ecef;
  border-radius: 4px;
}

.spacing-demo-box {
  width: 60px;
  height: 60px;
  background: #007acc;
  border-radius: 4px;
}
</style>

## Spacing Scale

<div class="spacing-grid">
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 8px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">xxs</div>
      <div class="spacing-token">--ds-space-xxs</div>
      <div class="spacing-value">4px</div>
    </div>
  </div>
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 8px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">xs</div>
      <div class="spacing-token">--ds-space-xs</div>
      <div class="spacing-value">8px</div>
    </div>
  </div>
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 12px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">sm</div>
      <div class="spacing-token">--ds-space-sm</div>
      <div class="spacing-value">12px</div>
    </div>
  </div>
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 16px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">@</div>
      <div class="spacing-token">--ds-space-@</div>
      <div class="spacing-value">16px</div>
    </div>
  </div>
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 24px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">md</div>
      <div class="spacing-token">--ds-space-md</div>
      <div class="spacing-value">24px</div>
    </div>
  </div>
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 32px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">lg</div>
      <div class="spacing-token">--ds-space-lg</div>
      <div class="spacing-value">32px</div>
    </div>
  </div>
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 48px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">xl</div>
      <div class="spacing-token">--ds-space-xl</div>
      <div class="spacing-value">48px</div>
    </div>
  </div>
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 64px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">xxl</div>
      <div class="spacing-token">--ds-space-xxl</div>
      <div class="spacing-value">64px</div>
    </div>
  </div>
  <div class="spacing-item">
    <div class="spacing-visual" style="width: 80px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">super</div>
      <div class="spacing-token">--ds-space-super</div>
      <div class="spacing-value">80px</div>
    </div>
  </div>
</div>

## Usage Examples

<div class="spacing-usage">

### Margin Examples
<div class="spacing-example">
  <div class="spacing-demo-box" style="margin-right: var(--ds-space-md);"></div>
  <code>margin-right: var(--ds-space-md);</code>
</div>

### Padding Examples  
<div class="spacing-example">
  <div class="spacing-demo-box" style="padding: var(--ds-space-lg); width: auto; height: auto;">Content</div>
  <code>padding: var(--ds-space-lg);</code>
</div>

### Gap Examples
<div style="display: flex; gap: var(--ds-space-sm);">
  <div class="spacing-demo-box" style="width: 40px; height: 40px;"></div>
  <div class="spacing-demo-box" style="width: 40px; height: 40px;"></div>
  <div class="spacing-demo-box" style="width: 40px; height: 40px;"></div>
</div>
<code>gap: var(--ds-space-sm);</code>

</div>

## Usage in CSS/SCSS

```css
.component {
  padding: var(--ds-space-md);
  margin-bottom: var(--ds-space-lg);
  gap: var(--ds-space-sm);
}

/* Responsive spacing */
.responsive-component {
  padding: var(--ds-space-sm);
}

@media (min-width: 768px) {
  .responsive-component {
    padding: var(--ds-space-lg);
  }
}
```

**Note:** Run `npm run generate:spacing-docs` to update this page after modifying spacing tokens.
