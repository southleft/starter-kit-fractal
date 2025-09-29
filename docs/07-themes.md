---
title: Theme Variations
---

# Theme Variations

This page shows how colors change across different themes. Each theme can override base color tokens to create different visual experiences.

<style>
.theme-comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.theme-section {
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.theme-default {
  background: #ffffff;
}

.theme-inverted {
  background: #1a1a1a;
  color: #ffffff;
  border-color: #444;
}

.theme-subtle {
  background: #f8f9fa;
  border-color: #e9ecef;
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
  background: rgba(255, 255, 255, 0.5);
  border-radius: 4px;
}

.theme-inverted .color-item {
  background: rgba(255, 255, 255, 0.1);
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

.brand-showcase {
  margin: 3rem 0;
  padding: 2rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.showcase-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.showcase-card {
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
}
</style>

## Theme Comparison

<div class="theme-comparison">
  <div class="theme-section theme-default">
    <div class="theme-title">Default Theme</div>
    <div class="color-grid">
      <div class="color-item">
        <div class="color-swatch" style="background-color: #DD4814;"></div>
        <div class="color-info">
          <div>Primary</div>
          <div style="opacity: 0.7;">#DD4814</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #00ADD0;"></div>
        <div class="color-info">
          <div>Secondary</div>
          <div style="opacity: 0.7;">#00ADD0</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #ffffff;"></div>
        <div class="color-info">
          <div>Background</div>
          <div style="opacity: 0.7;">#ffffff</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #181F20;"></div>
        <div class="color-info">
          <div>Text</div>
          <div style="opacity: 0.7;">#181F20</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #4288F0;"></div>
        <div class="color-info">
          <div>Info</div>
          <div style="opacity: 0.7;">#4288F0</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #6E9A35;"></div>
        <div class="color-info">
          <div>Success</div>
          <div style="opacity: 0.7;">#6E9A35</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #FFAB00;"></div>
        <div class="color-info">
          <div>Warning</div>
          <div style="opacity: 0.7;">#FFAB00</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #DA001D;"></div>
        <div class="color-info">
          <div>Danger</div>
          <div style="opacity: 0.7;">#DA001D</div>
        </div>
      </div>
    </div>
  </div>
  <div class="theme-section theme-inverted">
    <div class="theme-title">Inverted Theme</div>
    <div class="color-grid">
      <div class="color-item">
        <div class="color-swatch" style="background-color: #DD4814;"></div>
        <div class="color-info">
          <div>Primary</div>
          <div style="opacity: 0.7;">#DD4814</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #00ADD0;"></div>
        <div class="color-info">
          <div>Secondary</div>
          <div style="opacity: 0.7;">#00ADD0</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #ffffff;"></div>
        <div class="color-info">
          <div>Background</div>
          <div style="opacity: 0.7;">#ffffff</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #181F20;"></div>
        <div class="color-info">
          <div>Text</div>
          <div style="opacity: 0.7;">#181F20</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #4288F0;"></div>
        <div class="color-info">
          <div>Info</div>
          <div style="opacity: 0.7;">#4288F0</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #6E9A35;"></div>
        <div class="color-info">
          <div>Success</div>
          <div style="opacity: 0.7;">#6E9A35</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #FFAB00;"></div>
        <div class="color-info">
          <div>Warning</div>
          <div style="opacity: 0.7;">#FFAB00</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #DA001D;"></div>
        <div class="color-info">
          <div>Danger</div>
          <div style="opacity: 0.7;">#DA001D</div>
        </div>
      </div>
    </div>
  </div>
  <div class="theme-section theme-subtle">
    <div class="theme-title">Subtle Theme</div>
    <div class="color-grid">
      <div class="color-item">
        <div class="color-swatch" style="background-color: #DD4814;"></div>
        <div class="color-info">
          <div>Primary</div>
          <div style="opacity: 0.7;">#DD4814</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #00ADD0;"></div>
        <div class="color-info">
          <div>Secondary</div>
          <div style="opacity: 0.7;">#00ADD0</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #ffffff;"></div>
        <div class="color-info">
          <div>Background</div>
          <div style="opacity: 0.7;">#ffffff</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #181F20;"></div>
        <div class="color-info">
          <div>Text</div>
          <div style="opacity: 0.7;">#181F20</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #4288F0;"></div>
        <div class="color-info">
          <div>Info</div>
          <div style="opacity: 0.7;">#4288F0</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #6E9A35;"></div>
        <div class="color-info">
          <div>Success</div>
          <div style="opacity: 0.7;">#6E9A35</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #FFAB00;"></div>
        <div class="color-info">
          <div>Warning</div>
          <div style="opacity: 0.7;">#FFAB00</div>
        </div>
      </div>
      <div class="color-item">
        <div class="color-swatch" style="background-color: #DA001D;"></div>
        <div class="color-info">
          <div>Danger</div>
          <div style="opacity: 0.7;">#DA001D</div>
        </div>
      </div>
    </div>
  </div>
</div>

## Brand Showcase

<div class="brand-showcase">
  <h3 style="text-align: center; margin-bottom: 1rem;">How themes affect your brand</h3>
  <div class="showcase-grid">
    <div class="showcase-card" style="background: var(--ds-color-brand-primary-500, #DD4814); color: white;">
      <h4>Primary Brand</h4>
      <p>Main brand color</p>
    </div>
    <div class="showcase-card" style="background: var(--ds-color-brand-secondary-500, #00ADD0); color: white;">
      <h4>Secondary Brand</h4>
      <p>Supporting brand color</p>
    </div>
    <div class="showcase-card" style="background: var(--ds-color-neutral-light-100, #ffffff); color: var(--ds-color-neutral-dark-900, #181F20); border: 1px solid var(--ds-color-neutral-light-700, #dbd9d1);">
      <h4>Neutral Background</h4>
      <p>Base content areas</p>
    </div>
  </div>
</div>

## Using Themes

Themes are applied by adding CSS classes that override color tokens:

```css
/* Default theme - no class needed */
.component {
  background: var(--ds-color-neutral-light-100);
  color: var(--ds-color-neutral-dark-900);
}

/* Inverted theme */
.u-background--inverted {
  --ds-color-neutral-light-100: #1a1a1a;
  --ds-color-neutral-dark-900: #ffffff;
}

/* Subtle theme */
.u-background--subtle {
  --ds-color-neutral-light-100: #f8f9fa;
  --ds-color-neutral-light-200: #e9ecef;
}
```

## Theme Implementation

```html
<!-- Default theme -->
<div class="page-content">
  <div class="card">Default theme content</div>
</div>

<!-- Inverted theme -->
<div class="page-content u-background--inverted">
  <div class="card">Inverted theme content</div>
</div>

<!-- Subtle theme -->
<div class="page-content u-background--subtle">
  <div class="card">Subtle theme content</div>
</div>
```

**Note:** Run `npm run generate:themes-docs` to update this page after modifying theme tokens.
