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
    const themes = ['default', 'inverted'];
    
    // Start building the markdown content
    let markdown = `---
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

`;

    // Create theme comparison for key semantic colors that exist in theme files
    const keyColors = [
      { category: 'background', type: 'default-strong', name: 'Background Strong' },
      { category: 'background', type: 'default', name: 'Background Default' },
      { category: 'background', type: 'primary-default', name: 'Background Primary' },
      { category: 'content', type: 'default', name: 'Content Default' },
      { category: 'content', type: 'primary-default', name: 'Content Primary' },
      { category: 'border', type: 'default', name: 'Border Default' }
    ];

    markdown += `## Theme Comparison\n\n`;
    markdown += `<div class="theme-comparison">\n`;

    // Generate each theme section
    themes.forEach(themeName => {
      
      markdown += `  <div class="theme-section">
    <div class="theme-title">${themeName.charAt(0).toUpperCase() + themeName.slice(1)} Theme</div>
    <div class="color-grid">
`;

      keyColors.forEach(colorDef => {
        let colorValue = '#999999'; // fallback
        
        // Helper function to resolve token references
        function resolveTokenReference(tokenValue, colors) {
          if (typeof tokenValue === 'string' && tokenValue.startsWith('{') && tokenValue.endsWith('}')) {
            const tokenPath = tokenValue.slice(1, -1).split('.');
            let resolved = colors;
            for (const segment of tokenPath) {
              if (resolved && resolved[segment]) {
                resolved = resolved[segment];
              } else {
                return null;
              }
            }
            return resolved && resolved.value ? resolved.value : resolved;
          }
          return tokenValue;
        }
        
        // First, try to get theme override
        if (themeName !== 'default') {
          const themeColorsPath = path.join(themesDir, themeName, 'colors.json');
          if (fs.existsSync(themeColorsPath)) {
            try {
              const themeColors = JSON.parse(fs.readFileSync(themeColorsPath, 'utf8'));
              // Check if theme has override for this color
              if (themeColors.color && 
                  themeColors.color[colorDef.category] && 
                  themeColors.color[colorDef.category][colorDef.type]) {
                const themeTokenValue = themeColors.color[colorDef.category][colorDef.type].value;
                const resolvedValue = resolveTokenReference(themeTokenValue, baseColors);
                if (resolvedValue) {
                  colorValue = resolvedValue;
                }
              }
            } catch (e) {
              // Keep fallback value
            }
          }
        }
        
        // If no theme override found, try to get from default theme
        if (colorValue === '#999999') {
          const defaultThemeColorsPath = path.join(themesDir, 'default', 'colors.json');
          if (fs.existsSync(defaultThemeColorsPath)) {
            try {
              const defaultThemeColors = JSON.parse(fs.readFileSync(defaultThemeColorsPath, 'utf8'));
              if (defaultThemeColors.color && 
                  defaultThemeColors.color[colorDef.category] && 
                  defaultThemeColors.color[colorDef.category][colorDef.type]) {
                const defaultTokenValue = defaultThemeColors.color[colorDef.category][colorDef.type].value;
                const resolvedValue = resolveTokenReference(defaultTokenValue, baseColors);
                if (resolvedValue) {
                  colorValue = resolvedValue;
                }
              }
            } catch (e) {
              // Keep fallback value
            }
          }
        }
        
        const tokenName = `--ds-color-${colorDef.category}-${colorDef.type}`;
        
        // Get the original token reference to show instead of hex
        let tokenReference = colorValue;
        if (themeName !== 'default') {
          const themeColorsPath = path.join(themesDir, themeName, 'colors.json');
          if (fs.existsSync(themeColorsPath)) {
            try {
              const themeColors = JSON.parse(fs.readFileSync(themeColorsPath, 'utf8'));
              if (themeColors.color && 
                  themeColors.color[colorDef.category] && 
                  themeColors.color[colorDef.category][colorDef.type]) {
                tokenReference = themeColors.color[colorDef.category][colorDef.type].value;
              }
            } catch (e) {
              // Keep resolved value
            }
          }
        } else {
          // For default theme, get from default theme file
          const defaultThemeColorsPath = path.join(themesDir, 'default', 'colors.json');
          if (fs.existsSync(defaultThemeColorsPath)) {
            try {
              const defaultThemeColors = JSON.parse(fs.readFileSync(defaultThemeColorsPath, 'utf8'));
              if (defaultThemeColors.color && 
                  defaultThemeColors.color[colorDef.category] && 
                  defaultThemeColors.color[colorDef.category][colorDef.type]) {
                tokenReference = defaultThemeColors.color[colorDef.category][colorDef.type].value;
              }
            } catch (e) {
              // Keep resolved value
            }
          }
        }
        
        markdown += `      <div class="color-item">
        <div class="color-swatch" style="background-color: ${colorValue};"></div>
        <div class="color-info">
          <div>${colorDef.name}</div>
          <div style="opacity: 0.7; font-family: monospace; font-size: 11px;">${tokenReference}</div>
        </div>
      </div>
`;
      });

      markdown += `    </div>
  </div>
`;
    });

    markdown += `</div>\n\n`;

    // Add theme demonstration section
    markdown += `## Theme Demonstration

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

`;
    
    // Add CSS code block separately to avoid escaping issues
    markdown += '```css\n';
    markdown += `/* Default theme - no attribute needed */
.component {
  background: var(--ds-color-background-default);
  color: var(--ds-color-content-default);
}

/* Inverted theme */
[data-theme="inverted"] {
  --ds-color-background-default-strong: #002229;
  --ds-color-content-default: #ffffff;
}
`;
    markdown += '```\n\n';
    
    markdown += `## Theme Implementation\n\n`;
    
    // Add HTML code block separately
    markdown += '```html\n';
    markdown += `<!-- Default theme -->
<div class="page-content">
  <div class="card">Default theme content</div>
</div>

<!-- Inverted theme -->
<div class="page-content" data-theme="inverted">
  <div class="card">Inverted theme content</div>
</div>
`;
    markdown += '```\n\n';
    
    markdown += `**Note:** Run \`npm run generate:themes-docs\` to update this page after modifying theme tokens.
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