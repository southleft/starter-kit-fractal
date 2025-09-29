const fs = require('fs');
const path = require('path');

/**
 * Generates shadows documentation markdown from tokens
 */
function generateShadowsDocs() {
  const tokensPath = path.join(__dirname, '../tokens/base/shadows.json');
  const docsPath = path.join(__dirname, '../docs/06-shadows.md');
  
  try {
    // Read the shadows tokens
    const tokensData = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    
    // Start building the markdown content
    let markdown = `---
title: Shadow Tokens
---

# Shadow Tokens

Shadow tokens provide consistent elevation and depth effects. This page is auto-generated from \`/tokens/base/shadows.json\`.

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

`;

    // Process box-shadow tokens
    if (tokensData['box-shadow']) {
      markdown += `## Box Shadows\n\n`;
      markdown += `<div class="shadows-grid">\n`;
      
      Object.keys(tokensData['box-shadow']).forEach(shadowName => {
        const shadowData = tokensData['box-shadow'][shadowName];
        const tokenName = shadowName === '@' ? '--ds-box-shadow' : `--ds-box-shadow-${shadowName}`;
        
        // Handle the shadow value - it might be an object with x, y, blur, etc.
        let shadowValue = '';
        if (shadowData.value && typeof shadowData.value === 'object') {
          const { x, y, blur, spread, color } = shadowData.value;
          // Replace token reference with actual color value
          const actualColor = color.includes('{color.shadow.light}') ? 'rgba(24, 31, 32, 0.1)' : color;
          shadowValue = `${x}px ${y}px ${blur}px ${spread}px ${actualColor}`;
        } else if (shadowData.value) {
          shadowValue = shadowData.value;
        }
        
        // Fallback shadow if parsing fails
        if (!shadowValue) {
          shadowValue = '0 2px 4px rgba(0,0,0,0.1)';
        }
        
        const displayName = shadowName === '@' ? 'default' : shadowName;
        
        markdown += `  <div class="shadow-item">
    <div class="shadow-demo" style="box-shadow: ${shadowValue};">
      Shadow
    </div>
    <div class="shadow-details">
      <div class="shadow-name">${displayName}</div>
      <div class="shadow-token">${tokenName}</div>
      <div class="shadow-value">${shadowValue}</div>
    </div>
  </div>
`;
      });
      
      markdown += `</div>\n\n`;
    }
    
    // Add usage section
    markdown += `## Usage in CSS/SCSS

\`\`\`css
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
\`\`\`

## Elevation Hierarchy

Shadows create visual hierarchy and depth:

- **No shadow**: Base level content
- **Small shadow**: Slightly elevated content (buttons, cards)
- **Medium shadow**: More prominent elevation (modals, dropdowns)
- **Large shadow**: Highest elevation (overlays, tooltips)

**Note:** Run \`npm run generate:shadows-docs\` to update this page after modifying shadow tokens.
`;
    
    // Write the documentation file
    fs.writeFileSync(docsPath, markdown);
    console.log('✅ Shadows documentation generated successfully!');
    console.log(`📍 Generated at ${docsPath}`);
    
  } catch (error) {
    console.error('❌ Error generating shadows documentation:', error);
    process.exit(1);
  }
}

// Run the script
generateShadowsDocs();