---
title: Theme Variations
---

# Theme Variations

This page shows how colors change across different themes. Each theme can override base color tokens to create different visual experiences.

<style>
.theme-comparison {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin: 2rem 0;
}

.theme-section {
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: #ffffff;
}

.theme-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 1rem;
  text-align: center;
}

.color-grid {
  display: grid;
  gap: 0.75rem;
}

.color-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 4px;
}

.color-swatch {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.color-info {
  font-size: 12px;
  font-family: monospace;
}

.theme-demo {
  margin: 3rem 0;
  padding: 2rem;
  border-radius: 12px;
  background: #f8f9fa;
  border: 1px solid #dee2e6;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-top: 1rem;
}

.demo-section h4 {
  text-align: center;
  margin-bottom: 1rem;
  color: #495057;
}

.demo-card {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.demo-header {
  padding: 1rem;
  font-weight: bold;
  text-align: center;
}

.demo-content {
  padding: 1.5rem;
}

.demo-content p {
  margin: 0 0 1rem 0;
}

.demo-content button {
  cursor: pointer;
  font-family: inherit;
}
</style>

## Theme Comparison

<div class="theme-comparison">
  <div class="theme-section">
    <div class="theme-title">Default Theme</div>
    <div class="color-grid">
      <div class="color-item">
        <div class="color-swatch" style="background-color: #ffffff;"></div>
        <div class="color-info">
          <div>Background Strong</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.neutral.light.100}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #F8F8F6;"></div>
        <div class="color-info">
          <div>Background Default</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.neutral.light.200}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #D24614;"></div>
        <div class="color-info">
          <div>Background Primary</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.brand.primary.600}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #181F20;"></div>
        <div class="color-info">
          <div>Content Default</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.neutral.dark.900}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #B23B10;"></div>
        <div class="color-info">
          <div>Content Primary</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.brand.primary.700}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #C0BCAF;"></div>
        <div class="color-info">
          <div>Border Default</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.neutral.light.900}</div>
        </div>
      </div>
    </div>
  </div>
  <div class="theme-section">
    <div class="theme-title">Inverted Theme</div>
    <div class="color-grid">
      <div class="color-item">
        <div class="color-swatch" style="background-color: #002229;"></div>
        <div class="color-info">
          <div>Background Strong</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.brand.secondary.900}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #004452;"></div>
        <div class="color-info">
          <div>Background Default</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.brand.secondary.800}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #D24614;"></div>
        <div class="color-info">
          <div>Background Primary</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.brand.primary.600}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #ffffff;"></div>
        <div class="color-info">
          <div>Content Default</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.neutral.light.100}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #B23B10;"></div>
        <div class="color-info">
          <div>Content Primary</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.brand.primary.700}</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #99AEB3;"></div>
        <div class="color-info">
          <div>Border Default</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">{color.neutral.dark.300}</div>
        </div>
      </div>
    </div>
  </div>
</div>

## Theme Demonstration

<div class="theme-demo">
  <h3 style="text-align: center; margin-bottom: 2rem;">Same Component, Different Themes</h3>
  <div class="demo-grid">
    <div class="demo-section">
      <h4>Default Theme</h4>
      <div class="demo-card">
        <div class="demo-header" style="background: var(--ds-color-background-primary-default); color: var(--ds-color-content-primary-weak);">
          Card Header
        </div>
        <div class="demo-content" style="background: var(--ds-color-background-default-strong); color: var(--ds-color-content-default); border: 1px solid var(--ds-color-border-default);">
          <p>This is a sample component using semantic tokens.</p>
          <button style="background: var(--ds-color-background-primary-default); color: var(--ds-color-content-primary-weak); border: 1px solid var(--ds-color-border-default); padding: 0.5rem 1rem; border-radius: 4px;">Button</button>
        </div>
      </div>
    </div>
    
<div class="demo-section">
      <h4>Inverted Theme</h4>
      <div class="demo-card" data-theme="inverted">
        <div class="demo-header" style="background: var(--ds-color-background-primary-default); color: var(--ds-color-content-primary-weak);">
          Card Header
        </div>
        <div class="demo-content" style="background: var(--ds-color-background-default-strong); color: var(--ds-color-content-default); border: 1px solid var(--ds-color-border-default);">
          <p>This is a sample component using semantic tokens.</p>
          <button style="background: var(--ds-color-background-primary-default); color: var(--ds-color-content-primary-weak); border: 1px solid var(--ds-color-border-default); padding: 0.5rem 1rem; border-radius: 4px;">Button</button>
        </div>
      </div>
    </div>
  </div>
</div>

## Using Themes

Themes are applied using data-theme attributes that override color tokens:

```css
/* Default theme - no attribute needed */
.component {
  background: var(--ds-color-background-default);
  color: var(--ds-color-content-default);
}

/* Inverted theme */
[data-theme="inverted"] {
  --ds-color-background-default-strong: #002229;
  --ds-color-content-default: #ffffff;
}
```

## Theme Implementation

```html
<!-- Default theme -->
<div class="page-content">
  <div class="card">Default theme content</div>
</div>

<!-- Inverted theme -->
<div class="page-content" data-theme="inverted">
  <div class="card">Inverted theme content</div>
</div>
```

**Note:** Run `npm run generate:themes-docs` to update this page after modifying theme tokens.
