const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'data', 'products.ts');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/Tensile Strength:/g, "'Tensile Strength':");
content = content.replace(/Yield Strength:/g, "'Yield Strength':");
content = content.replace(/Surface Finish:/g, "'Surface Finish':");

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed syntax errors.');
