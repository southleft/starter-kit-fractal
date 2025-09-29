const fs = require('fs');
const path = require('path');

/**
 * Generates typography documentation markdown from tokens
 */
function generateTypographyDocs() {
  const tokensPath = path.join(__dirname, '../tokens/base/typography.json');
  const docsPath = path.join(__dirname, '../docs/03-typography.md');
  
  try {
    // Read the typography tokens
    const tokensData = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    
    // Start building the markdown content
    let markdown = `---
title: Typography Tokens
---

# Typography Tokens

Typography tokens define font families, weights, and complete type styles. This page is auto-generated from \`/tokens/base/typography.json\`.

<link rel="stylesheet" href="../public/css/theme.css">

<style>
.typography-grid {
  display: grid;
  gap: 2rem;
  margin: 2rem 0;
}

.typography-item {
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.typography-sample {
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
}

.typography-details {
  font-family: monospace;
  font-size: 12px;
  color: #666;
  line-height: 1.4;
}

.typography-token {
  color: #0066cc;
  font-weight: bold;
}
</style>

`;

    // Process font families
    if (tokensData['font-family']) {
      markdown += `## Font Families\n\n`;
      markdown += `<div class="typography-grid">\n`;
      
      Object.keys(tokensData['font-family']).forEach(family => {
        const fontValue = tokensData['font-family'][family].value;
        const tokenName = `--ds-font-family-${family}`;
        
        markdown += `  <div class="typography-item">
    <div class="typography-sample" style="font-family: '${fontValue}', sans-serif;">
      The quick brown fox jumps over the lazy dog
    </div>
    <div class="typography-details">
      <div class="typography-token">${tokenName}</div>
      <div>Font: ${fontValue}</div>
    </div>
  </div>
`;
      });
      
      markdown += `</div>\n\n`;
    }

    // Process font weights
    if (tokensData['font-weight']) {
      markdown += `## Font Weights\n\n`;
      markdown += `<div class="typography-grid">\n`;
      
      Object.keys(tokensData['font-weight']).forEach(weight => {
        const weightValue = tokensData['font-weight'][weight].value;
        const tokenName = `--ds-font-weight-${weight}`;
        
        markdown += `  <div class="typography-item">
    <div class="typography-sample" style="font-weight: ${weightValue};">
      Font Weight ${weight} (${weightValue})
    </div>
    <div class="typography-details">
      <div class="typography-token">${tokenName}</div>
      <div>Weight: ${weightValue}</div>
    </div>
  </div>
`;
      });
      
      markdown += `</div>\n\n`;
    }

    // Process typography styles (like body, heading, display)
    ['typography'].forEach(category => {
      if (tokensData[category]) {
        markdown += `## Typography Styles\n\n`;
        markdown += `<div class="typography-grid">\n`;
        
        Object.keys(tokensData[category]).forEach(typeStyle => {
          Object.keys(tokensData[category][typeStyle]).forEach(size => {
            const styleData = tokensData[category][typeStyle][size];
            if (styleData && styleData.value) {
              const tokenName = `--ds-${category}-${typeStyle}-${size}`;
              
              // Extract readable info from the font shorthand
              let displayInfo = '';
              if (typeof styleData.value === 'object') {
                const { fontWeight, fontSize, lineHeight, fontFamily } = styleData.value;
                displayInfo = `${fontWeight} ${fontSize}/${lineHeight} ${fontFamily}`;
              } else {
                displayInfo = styleData.value;
              }
              
              // Extract individual properties for inline styles
              let fontFamily = 'Noto Sans, sans-serif';
              let fontSize = '1rem';
              let fontWeight = '400';
              let lineHeight = '1.5';
              
              if (typeof styleData.value === 'object') {
                fontFamily = styleData.value.fontFamily || fontFamily;
                fontSize = styleData.value.fontSize || fontSize;
                fontWeight = styleData.value.fontWeight || fontWeight;
                lineHeight = styleData.value.lineHeight || lineHeight;
              }
              
              markdown += `  <div class="typography-item">
    <div class="typography-sample" style="font-family: ${fontFamily}; font-size: ${fontSize}; font-weight: ${fontWeight}; line-height: ${lineHeight};">
      ${typeStyle} ${size} - The quick brown fox jumps over the lazy dog
    </div>
    <div class="typography-details">
      <div class="typography-token">${tokenName}</div>
      <div>${displayInfo}</div>
    </div>
  </div>
`;
            }
          });
        });
        
        markdown += `</div>\n\n`;
      }
    });
    
    // Add usage section
    markdown += `## Usage

Use typography tokens in your CSS/SCSS:

\`\`\`css
h1 {
  font: var(--ds-typography-display-lg);
}

.body-text {
  font: var(--ds-typography-body-md);
}

.custom-font {
  font-family: var(--ds-font-family-primary);
  font-weight: var(--ds-font-weight-bold);
}
\`\`\`

**Note:** Run \`npm run generate:typography-docs\` to update this page after modifying typography tokens.
`;
    
    // Write the documentation file
    fs.writeFileSync(docsPath, markdown);
    console.log('✅ Typography documentation generated successfully!');
    console.log(`📍 Generated at ${docsPath}`);
    
  } catch (error) {
    console.error('❌ Error generating typography documentation:', error);
    process.exit(1);
  }
}

// Run the script
generateTypographyDocs();