---
title: Shadow Tokens
---

# Shadow Tokens

Shadow tokens provide consistent elevation and depth effects. This page is auto-generated from `/tokens/base/shadows.json`.

<style>
.shadows-grid {
  display: grid;
  gap: 2rem;
  margin: 2rem 0;
}

.shadow-item {
  padding: 1rem;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.shadow-demo {
  width: 120px;
  height: 80px;
  background: #ffffff;
  border-radius: 8px;
  margin: 1rem auto;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #666;
}

.shadow-details {
  text-align: center;
}

.shadow-name {
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 8px;
}

.shadow-token {
  font-family: monospace;
  font-size: 12px;
  color: #0066cc;
  margin-bottom: 4px;
}

.shadow-value {
  font-family: monospace;
  font-size: 10px;
  color: #666;
  word-break: break-all;
}
</style>

## Box Shadows

<div class="shadows-grid">
  <div class="shadow-item">
    <div class="shadow-demo" style="box-shadow: 0px 10px 40px 0px rgba(24, 31, 32, 0.1);">
      Shadow
    </div>
    <div class="shadow-details">
      <div class="shadow-name">default</div>
      <div class="shadow-token">--ds-box-shadow</div>
      <div class="shadow-value">0px 10px 40px 0px rgba(24, 31, 32, 0.1)</div>
    </div>
  </div>
  <div class="shadow-item">
    <div class="shadow-demo" style="box-shadow: 0px 5px 20px 0px rgba(24, 31, 32, 0.1);">
      Shadow
    </div>
    <div class="shadow-details">
      <div class="shadow-name">sm</div>
      <div class="shadow-token">--ds-box-shadow-sm</div>
      <div class="shadow-value">0px 5px 20px 0px rgba(24, 31, 32, 0.1)</div>
    </div>
  </div>
  <div class="shadow-item">
    <div class="shadow-demo" style="box-shadow: 0px 0px 30px 0px rgba(24, 31, 32, 0.1);">
      Shadow
    </div>
    <div class="shadow-details">
      <div class="shadow-name">md</div>
      <div class="shadow-token">--ds-box-shadow-md</div>
      <div class="shadow-value">0px 0px 30px 0px rgba(24, 31, 32, 0.1)</div>
    </div>
  </div>
</div>

## Usage in CSS/SCSS

```css
.card {
  box-shadow: var(--ds-box-shadow);
}

.card:hover {
  box-shadow: var(--ds-box-shadow-md);
}

.button {
  box-shadow: var(--ds-box-shadow-sm);
  transition: box-shadow 0.2s ease;
}

.button:hover {
  box-shadow: var(--ds-box-shadow);
}

/* Layering shadows */
.modal {
  box-shadow: 
    var(--ds-box-shadow-sm),
    0 0 0 1px rgba(0, 0, 0, 0.05);
}
```

## Elevation Hierarchy

Shadows create visual hierarchy and depth:

- **No shadow**: Base level content
- **Small shadow**: Slightly elevated content (buttons, cards)
- **Medium shadow**: More prominent elevation (modals, dropdowns)
- **Large shadow**: Highest elevation (overlays, tooltips)

**Note:** Run `npm run generate:shadows-docs` to update this page after modifying shadow tokens.
