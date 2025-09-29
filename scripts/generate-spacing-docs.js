const fs = require('fs');
const path = require('path');

/**
 * Generates spacing documentation markdown from tokens
 */
function generateSpacingDocs() {
  const tokensPath = path.join(__dirname, '../tokens/base/spacing.json');
  const docsPath = path.join(__dirname, '../docs/04-spacing.md');
  
  try {
    // Read the spacing tokens
    const tokensData = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    
    // Start building the markdown content
    let markdown = `---
title: Spacing Tokens
---

# Spacing Tokens

Spacing tokens provide consistent spacing throughout the design system. This page is auto-generated from \`/tokens/base/spacing.json\`.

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

`;

    // Process spacing tokens
    if (tokensData.space) {
      markdown += `## Spacing Scale\n\n`;
      markdown += `<div class="spacing-grid">\n`;
      
      Object.keys(tokensData.space).forEach(spaceName => {
        const spaceValue = tokensData.space[spaceName].value;
        const tokenName = `--ds-space-${spaceName}`;
        
        // Convert to pixels for visual representation (assuming 16px base)
        const pixelValue = spaceValue.includes('rem') ? 
          parseFloat(spaceValue) * 16 : 
          parseFloat(spaceValue);
        
        markdown += `  <div class="spacing-item">
    <div class="spacing-visual" style="width: ${Math.max(pixelValue, 8)}px;"></div>
    <div class="spacing-details">
      <div class="spacing-name">${spaceName}</div>
      <div class="spacing-token">${tokenName}</div>
      <div class="spacing-value">${spaceValue}</div>
    </div>
  </div>
`;
      });
      
      markdown += `</div>\n\n`;
    }
    
    // Add usage examples
    markdown += `## Usage Examples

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

\`\`\`css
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
\`\`\`

**Note:** Run \`npm run generate:spacing-docs\` to update this page after modifying spacing tokens.
`;
    
    // Write the documentation file
    fs.writeFileSync(docsPath, markdown);
    console.log('✅ Spacing documentation generated successfully!');
    console.log(`📍 Generated at ${docsPath}`);
    
  } catch (error) {
    console.error('❌ Error generating spacing documentation:', error);
    process.exit(1);
  }
}

// Run the script
generateSpacingDocs();