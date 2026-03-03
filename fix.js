const fs = require('fs');
const path = require('path');

const PLACEHOLDER = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000';

function walkDirs(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === 'dist' || file.startsWith('.')) continue;
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDirs(fullPath);
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Replace attackmagazine hallucinated URLs
      const regex1 = /https:\/\/i0\.wp\.com\/www\.attackmagazine\.com\/[^\"]+/g;
      
      // Look for other potentially hallucinated image URLs to be safe
      // but let's stick specifically to the attackmagazine ones for now 
      // since we saw them in grep.
      let replaced = content.replace(regex1, PLACEHOLDER);
      
      if (content !== replaced) {
        fs.writeFileSync(fullPath, replaced, 'utf8');
        console.log(`Replaced URLs in ${fullPath}`);
      }
    }
  }
}

walkDirs(__dirname);
