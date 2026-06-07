const fs = require('fs');
const path = require('path');

const replacements = [
  // Backgrounds
  { from: /bg-\[#080a0c\] dark:bg-\[#080a0c\] light:bg-slate-50/g, to: 'bg-slate-50 dark:bg-[#080a0c]' },
  { from: /bg-\[#0f1319\] dark:bg-\[#0f1319\] light:bg-slate-100/g, to: 'bg-slate-100 dark:bg-[#0f1319]' },
  { from: /bg-\[#06080a\] dark:bg-\[#06080a\] light:bg-slate-100/g, to: 'bg-slate-100 dark:bg-[#06080a]' },
  { from: /bg-slate-950\/40 dark:bg-slate-950\/40 light:bg-white/g, to: 'bg-white dark:bg-slate-950/40' },
  { from: /bg-\[#080a0c\]\/95 dark:bg-\[#080a0c\]\/98 light:bg-slate-50\/95/g, to: 'bg-slate-50/95 dark:bg-[#080a0c]/98' },
  { from: /bg-slate-950\/65 dark:bg-\[#080a0c\]\/70 light:bg-slate-100\/75/g, to: 'bg-slate-100/75 dark:bg-[#080a0c]/70' },
  { from: /bg-\[#080a0c\]/g, to: 'bg-slate-50 dark:bg-[#080a0c]' }, // Catch remaining instances like in Loader3D
  
  // Texts
  { from: /text-slate-100 dark:text-slate-100 light:text-slate-900/g, to: 'text-slate-900 dark:text-slate-100' },
  { from: /text-slate-400 dark:text-slate-400 light:text-slate-600/g, to: 'text-slate-600 dark:text-slate-400' },
  { from: /text-slate-300 dark:text-slate-300 light:text-slate-600/g, to: 'text-slate-600 dark:text-slate-300' },
  { from: /text-slate-300 dark:text-slate-300 light:text-slate-700/g, to: 'text-slate-700 dark:text-slate-300' },
  { from: /text-sky-400 dark:text-sky-400 light:text-sky-600/g, to: 'text-sky-600 dark:text-sky-400' },

  // Borders
  { from: /border-white\/5 dark:border-white\/5 light:border-slate-200\/80/g, to: 'border-slate-200/80 dark:border-white/5' },
  { from: /border-white\/5 dark:border-white\/5 light:border-slate-200\/50/g, to: 'border-slate-200/50 dark:border-white/5' },
  { from: /border-white\/5 dark:border-white\/5 light:border-slate-200/g, to: 'border-slate-200 dark:border-white/5' },
  
  // Gradients
  { from: /from-\[#080a0c\] to-\[#0f1319\] dark:from-\[#080a0c\] dark:to-\[#0f1319\] light:from-slate-50 light:to-slate-100/g, to: 'from-slate-50 to-slate-100 dark:from-[#080a0c] dark:to-[#0f1319]' },
  { from: /from-\[#0f1319\] via-transparent to-\[#080a0c\]\/20 dark:from-\[#0f1319\] dark:via-transparent light:from-slate-100 light:via-transparent/g, to: 'from-slate-100 via-transparent dark:from-[#0f1319] dark:to-[#080a0c]/20' },

  // Other specific replacements
  { from: /hover:bg-\[#0b0f14\]/g, to: 'hover:bg-slate-200 dark:hover:bg-[#0b0f14]' },
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;
      
      for (const rep of replacements) {
        content = content.replace(rep.from, rep.to);
      }
      
      // Additional cleanup for double replacements if any
      content = content.replace(/bg-slate-50 dark:bg-slate-50 dark:bg-\[#080a0c\]/g, 'bg-slate-50 dark:bg-[#080a0c]');
      content = content.replace(/bg-slate-50 dark:bg-\[#080a0c\]\/95/g, 'bg-slate-50/95 dark:bg-[#080a0c]/98');
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated: ${fullPath}`);
      }
    }
  }
}

processDirectory(path.join(__dirname, 'src'));
console.log('Done!');
