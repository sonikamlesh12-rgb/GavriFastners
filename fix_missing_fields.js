const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'data', 'products.ts');
let content = fs.readFileSync(filePath, 'utf8');

// The generated objects all end with:
//     features: [
// Let's replace "    features: [" with the missing fields + features: [
content = content.replace(/features: \[\n      'Excellent corrosion resistance in chemical environments'/g, "finish: ['Natural', 'Polished'],\n    applications: ['Construction', 'Marine', 'Heavy Machinery'],\n    features: [\n      'Excellent corrosion resistance in chemical environments'");

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed missing fields.');
