const fs = require('fs');
const path = require('path');

/**
 * Generates borders documentation markdown from tokens
 */
function generateBordersDocs() {
  const tokensPath = path.join(__dirname, '../tokens/base/borders.json');
  const docsPath = path.join(__dirname, '../docs/05-borders.md');
  
  try {
    // Read the borders tokens
    const tokensData = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    
    // Start building the markdown content
    let markdown = `---
title: Border Tokens
---

# Border Tokens

Border tokens define widths, radius values, and styles for consistent borders. This page is auto-generated from \`/tokens/base/borders.json\`.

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

`;

    // Process border width tokens
    if (tokensData.border && tokensData.border.width) {
      markdown += `## Border Widths\n\n`;
      markdown += `<div class="borders-grid">\n`;
      
      Object.keys(tokensData.border.width).forEach(widthName => {
        const widthValue = tokensData.border.width[widthName].value;
        const displayName = widthName === '@' ? 'default' : widthName;
        const tokenName = widthName === '@' ? '--ds-border-width' : `--ds-border-width-${widthName}`;
        
        markdown += `  <div class="border-item">
    <div class="border-demo" style="border: ${widthValue} solid #007acc;">
      ${widthValue}
    </div>
    <div class="border-details">
      <div class="border-name">${displayName}</div>
      <div class="border-token">${tokenName}</div>
      <div class="border-value">${widthValue}</div>
    </div>
  </div>
`;
      });
      
      markdown += `</div>\n\n`;
    }

    // Process border radius tokens
    if (tokensData.border && tokensData.border.radius) {
      markdown += `## Border Radius\n\n`;
      markdown += `<div class="borders-grid">\n`;
      
      Object.keys(tokensData.border.radius).forEach(radiusName => {
        const radiusValue = tokensData.border.radius[radiusName].value;
        const displayName = radiusName === '@' ? 'default' : radiusName;
        const tokenName = radiusName === '@' ? '--ds-border-radius' : `--ds-border-radius-${radiusName}`;
        
        markdown += `  <div class="border-item">
    <div class="border-demo" style="border: 2px solid #007acc; border-radius: ${radiusValue}; background: #e3f2fd;">
      ${radiusValue}
    </div>
    <div class="border-details">
      <div class="border-name">${displayName}</div>
      <div class="border-token">${tokenName}</div>
      <div class="border-value">${radiusValue}</div>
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
\`\`\`

**Note:** Run \`npm run generate:borders-docs\` to update this page after modifying border tokens.
`;
    
    // Write the documentation file
    fs.writeFileSync(docsPath, markdown);
    console.log('✅ Borders documentation generated successfully!');
    console.log(`📍 Generated at ${docsPath}`);
    
  } catch (error) {
    console.error('❌ Error generating borders documentation:', error);
    process.exit(1);
  }
}

// Run the script
generateBordersDocs();