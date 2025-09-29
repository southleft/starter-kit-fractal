const fs = require('fs');
const path = require('path');

/**
 * Generates themes documentation markdown showing color variations
 */
function generateThemesDocs() {
  const baseColorsPath = path.join(__dirname, '../tokens/base/colors.json');
  const themesDir = path.join(__dirname, '../tokens/theme');
  const docsPath = path.join(__dirname, '../docs/07-themes.md');
  
  try {
    // Read base colors
    const baseColors = JSON.parse(fs.readFileSync(baseColorsPath, 'utf8'));
    
    // Get available themes
    const themes = ['default', 'inverted', 'subtle'];
    
    // Start building the markdown content
    let markdown = `---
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

`;

    // Create theme comparison for key colors
    const keyColors = [
      { category: 'brand', type: 'primary', shade: '500', name: 'Primary' },
      { category: 'brand', type: 'secondary', shade: '500', name: 'Secondary' },
      { category: 'neutral', type: 'light', shade: '100', name: 'Background' },
      { category: 'neutral', type: 'dark', shade: '900', name: 'Text' },
      { category: 'utility', type: 'info', shade: '500', name: 'Info' },
      { category: 'utility', type: 'success', shade: '500', name: 'Success' },
      { category: 'utility', type: 'warning', shade: '500', name: 'Warning' },
      { category: 'utility', type: 'danger', shade: '500', name: 'Danger' }
    ];

    markdown += `## Theme Comparison\n\n`;
    markdown += `<div class="theme-comparison">\n`;

    // Generate each theme section
    themes.forEach(themeName => {
      const themeClass = `theme-${themeName}`;
      
      markdown += `  <div class="theme-section ${themeClass}">
    <div class="theme-title">${themeName.charAt(0).toUpperCase() + themeName.slice(1)} Theme</div>
    <div class="color-grid">
`;

      keyColors.forEach(colorDef => {
        let colorValue = '#999999'; // fallback
        
        // Get color value from base colors
        if (baseColors.color[colorDef.category] && 
            baseColors.color[colorDef.category][colorDef.type] && 
            baseColors.color[colorDef.category][colorDef.type][colorDef.shade]) {
          colorValue = baseColors.color[colorDef.category][colorDef.type][colorDef.shade].value;
        }
        
        // TODO: Read theme overrides when theme files exist
        const tokenName = `--ds-color-${colorDef.category}-${colorDef.type}-${colorDef.shade}`;
        
        markdown += `      <div class="color-item">
        <div class="color-swatch" style="background-color: ${colorValue};"></div>
        <div class="color-info">
          <div>${colorDef.name}</div>
          <div style="opacity: 0.7;">${colorValue}</div>
        </div>
      </div>
`;
      });

      markdown += `    </div>
  </div>
`;
    });

    markdown += `</div>\n\n`;

    // Add brand showcase section
    markdown += `## Brand Showcase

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

\`\`\`css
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
\`\`\`

## Theme Implementation

\`\`\`html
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
\`\`\`

**Note:** Run \`npm run generate:themes-docs\` to update this page after modifying theme tokens.
`;
    
    // Write the documentation file
    fs.writeFileSync(docsPath, markdown);
    console.log('✅ Themes documentation generated successfully!');
    console.log(`📍 Generated at ${docsPath}`);
    
  } catch (error) {
    console.error('❌ Error generating themes documentation:', error);
    process.exit(1);
  }
}

// Run the script
generateThemesDocs();