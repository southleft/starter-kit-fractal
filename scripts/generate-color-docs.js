const fs = require('fs');
const path = require('path');

/**
 * Generates color documentation markdown from tokens
 */
function generateColorDocs() {
  const tokensPath = path.join(__dirname, '../tokens/base/colors.json');
  const docsPath = path.join(__dirname, '../docs/02-colors.md');
  
  try {
    // Read the color tokens
    const tokensData = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    const colors = tokensData.color;
    
    // Start building the markdown content
    let markdown = `---
title: Color Tokens
---

# Color Tokens

Design tokens are generated from JSON files and compiled to CSS custom properties. This page is auto-generated from \`/tokens/base/colors.json\`.

<style>
.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
}

.color-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.color-swatch {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid #ddd;
  flex-shrink: 0;
}

.color-details {
  flex: 1;
}

.color-name {
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 4px;
}

.color-token {
  font-family: monospace;
  font-size: 12px;
  color: #666;
  margin-bottom: 2px;
}

.color-hex {
  font-family: monospace;
  font-size: 11px;
  color: #999;
  text-transform: uppercase;
}
</style>

`;

    // Process brand colors first
    if (colors.brand) {
      Object.keys(colors.brand).forEach(brandType => {
        markdown += `## Brand ${brandType.charAt(0).toUpperCase() + brandType.slice(1)}\n\n`;
        markdown += `<div class="color-grid">\n`;
        
        Object.keys(colors.brand[brandType]).forEach(shade => {
          const colorValue = colors.brand[brandType][shade].value;
          const tokenName = `--ds-color-brand-${brandType}-${shade}`;
          
          markdown += `  <div class="color-item">
    <div class="color-swatch" style="background-color: ${colorValue};"></div>
    <div class="color-details">
      <div class="color-name">${brandType}-${shade}</div>
      <div class="color-token">${tokenName}</div>
      <div class="color-hex">${colorValue}</div>
    </div>
  </div>
`;
        });
        
        markdown += `</div>\n\n`;
      });
    }
    
    // Process neutral colors
    if (colors.neutral) {
      Object.keys(colors.neutral).forEach(neutralType => {
        markdown += `## Neutral ${neutralType.charAt(0).toUpperCase() + neutralType.slice(1)}\n\n`;
        markdown += `<div class="color-grid">\n`;
        
        Object.keys(colors.neutral[neutralType]).forEach(shade => {
          const colorValue = colors.neutral[neutralType][shade].value;
          const tokenName = `--ds-color-neutral-${neutralType}-${shade}`;
          
          markdown += `  <div class="color-item">
    <div class="color-swatch" style="background-color: ${colorValue};"></div>
    <div class="color-details">
      <div class="color-name">${neutralType}-${shade}</div>
      <div class="color-token">${tokenName}</div>
      <div class="color-hex">${colorValue}</div>
    </div>
  </div>
`;
        });
        
        markdown += `</div>\n\n`;
      });
    }
    
    // Process utility colors (500 level only)
    if (colors.utility) {
      markdown += `## Utility Colors\n\n`;
      markdown += `<div class="color-grid">\n`;
      
      Object.keys(colors.utility).forEach(utilityType => {
        if (colors.utility[utilityType]['500']) {
          const colorValue = colors.utility[utilityType]['500'].value;
          const tokenName = `--ds-color-utility-${utilityType}-500`;
          
          markdown += `  <div class="color-item">
    <div class="color-swatch" style="background-color: ${colorValue};"></div>
    <div class="color-details">
      <div class="color-name">${utilityType}-500</div>
      <div class="color-token">${tokenName}</div>
      <div class="color-hex">${colorValue}</div>
    </div>
  </div>
`;
        }
      });
      
      markdown += `</div>\n\n`;
    }
    
    // Add usage section
    markdown += `## Usage

Use color tokens in your CSS/SCSS by referencing the CSS custom property:

\`\`\`css
.my-component {
  background-color: var(--ds-color-brand-primary-500);
  color: var(--ds-color-neutral-light-100);
}
\`\`\`

**Note:** Run \`npm run generate:color-docs\` to update this page after modifying color tokens.
`;
    
    // Write the documentation file
    fs.writeFileSync(docsPath, markdown);
    console.log('✅ Color documentation generated successfully!');
    console.log(`📍 Generated at ${docsPath}`);
    
  } catch (error) {
    console.error('❌ Error generating color documentation:', error);
    process.exit(1);
  }
}

// Run the script
generateColorDocs();