const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'data', 'products.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Categories: bolts, screws, nuts, washers, studs, anchors, rods, custom
const categories = [
  { id: 'bolts', prefix: 'Bolt', grades: ['SS 304', 'SS 316', 'SS 202', 'SS 410'], image: '/images/products/hex_bolt_1780815497584.png' },
  { id: 'screws', prefix: 'Screw', grades: ['SS 304', 'SS 316'], image: '/images/products/socket_screw_1780815541971.png' },
  { id: 'nuts', prefix: 'Nut', grades: ['SS 304', 'SS 316', 'SS 202'], image: '/images/products/hex_nut_1780815511033.png' },
  { id: 'washers', prefix: 'Washer', grades: ['SS 304', 'SS 316', 'SS 202'], image: '/images/products/flat_washer_1780815524002.png' },
  { id: 'studs', prefix: 'Stud', grades: ['SS 304', 'SS 316L', 'SS 316'], image: '/images/products/threaded_rod_1780815556741.png' },
  { id: 'anchors', prefix: 'Anchor', grades: ['SS 304', 'SS 316'], image: '/images/products/wedge_anchor_1780815577220.png' },
  { id: 'rods', prefix: 'Rod', grades: ['SS 304', 'SS 316', 'SS 202'], image: '/images/products/threaded_rod_1780815556741.png' },
  { id: 'custom', prefix: 'Custom Fastener', grades: ['SS 304', 'SS 316', 'Duplex'], image: '/images/products/wedge_anchor_1780815577220.png' },
];

const generatedProducts = [];
let idCounter = 1;

for (const cat of categories) {
  for (let i = 1; i <= 10; i++) {
    const item = {
      id: `${cat.id}-gen-${i}`,
      name: `Stainless Steel Industrial ${cat.prefix} Type ${i}`,
      category: cat.id,
      image: cat.image,
      description: `High-quality industrial grade stainless steel ${cat.prefix.toLowerCase()} engineered for heavy duty applications. Highly resistant to corrosion and temperature.`,
      materialGrades: cat.grades,
      sizes: ['M4', 'M5', 'M6', 'M8', 'M10', 'M12', 'M16', 'M20', 'M24'],
      standards: [`DIN 93${i}`, `ISO 401${i}`],
      threadType: 'Metric Coarse / Fine',
      specs: {
        'Tensile Strength': '700-800 N/mm²',
        'Yield Strength': '450 N/mm² Min',
        'Hardness': 'Max 95 HRB',
        'Surface Finish': 'Passivated & Polished',
      },
      dimensionsTable: {
        headers: ['Size', 'Pitch (mm)', 'Head Dia (mm)', 'Length (mm)'],
        rows: [
          ['M6', '1.0', '10', '20-100'],
          ['M8', '1.25', '13', '20-150'],
          ['M10', '1.5', '17', '20-200'],
          ['M12', '1.75', '19', '30-300'],
          ['M16', '2.0', '24', '40-400'],
        ],
      },
      features: [
        'Excellent corrosion resistance in chemical environments',
        'High tensile load capacity under stress',
        'Precision engineered thread profiling',
        'Non-magnetic properties for sensitive applications',
      ]
    };
    generatedProducts.push(item);
  }
}

// Convert generated products to string
let injection = '';
for (const p of generatedProducts) {
  injection += `  ${JSON.stringify(p, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'").split('\\n').join('\n').replace(/\n/g, '\n  ')},\n`;
}

// Find the end of PRODUCTS array and inject
if (content.includes('export const PRODUCTS: Product[] = [')) {
  const lastBracketIndex = content.lastIndexOf('];');
  if (lastBracketIndex !== -1) {
    const newContent = content.substring(0, lastBracketIndex) + injection + content.substring(lastBracketIndex);
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Successfully added 80 products.');
  }
} else {
  console.log('Could not find PRODUCTS array.');
}
