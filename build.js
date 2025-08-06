import { build } from 'vite';
import fs from 'fs';
import path from 'path';

async function buildForVercel() {
  console.log('Building for Vercel deployment...');
  
  try {
    // Build the client
    await build({
      configFile: 'vite.config.ts',
      mode: 'production',
      build: {
        outDir: 'dist/client',
        emptyOutDir: true
      }
    });
    
    // Ensure public files are copied
    const publicFiles = ['hamad-resume-creative.html', 'hamad-multilingual-resume.html'];
    
    if (!fs.existsSync('dist/public')) {
      fs.mkdirSync('dist/public', { recursive: true });
    }
    
    publicFiles.forEach(file => {
      const src = path.join('public', file);
      const dest = path.join('dist/public', file);
      
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        console.log(`Copied ${file} to dist/public/`);
      }
    });
    
    console.log('✅ Build completed successfully for Vercel!');
    
  } catch (error) {
    console.error('❌ Build failed:', error);
    process.exit(1);
  }
}

buildForVercel();