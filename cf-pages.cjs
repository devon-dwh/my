/* eslint-disable @typescript-eslint/no-require-imports */
// Pages build configuration
const fs = require('fs');
const path = require('path');

// Ensure the dist directory exists
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy necessary Cloudflare Pages config files to dist directory
const filesToCopy = [
  '_headers',
  '_routes.json'
];
const staleFiles = [
  '_redirects'
];

// Remove stale files
staleFiles.forEach(file => {
  const target = path.join(distDir, file);
  if (fs.existsSync(target)) {
    fs.unlinkSync(target);
    console.log(`✓ Removed stale ${file} from dist directory`);
  }
});

// Copy root Cloudflare Pages config files
filesToCopy.forEach(file => {
  const src = path.join(__dirname, file);
  const dest = path.join(distDir, file);
  
  if (fs.existsSync(src)) {
    try {
      fs.copyFileSync(src, dest);
      console.log(`✓ Copied ${file} to dist directory`);
    } catch (error) {
      console.warn(`⚠ Failed to copy ${file}: ${error.message}`);
    }
  } else {
    console.warn(`⚠ File ${file} not found, skipping`);
  }
});

console.log('Pages build completed successfully!');
