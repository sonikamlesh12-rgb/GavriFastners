export interface Product {
  id: string;
  name: string;
  category: string; // bolts, screws, nuts, washers, studs, anchors, rods, custom
  description: string;
  materialGrades: string[];
  sizes: string[];
  threadType: string;
  finish: string[];
  standards: string[];
  applications: string[];
  specs: { [key: string]: string };
  dimensionsTable: {
    headers: string[];
    rows: string[][];
  };
  features: string[];
  image?: string;
}

export const PRODUCT_CATEGORIES = [
  { id: 'bolts', name: 'Bolts', icon: 'Hexagon', description: 'Heavy-duty hexagonal, socket head, and specialty industrial bolts.', image: '/images/products/hex_bolt_1780815497584.png' },
  { id: 'screws', name: 'Screws', icon: 'Wrench', description: 'Precision self-tapping, machine, and specialized industrial screws.', image: '/images/products/socket_screw_1780815541971.png' },
  { id: 'nuts', name: 'Nuts', icon: 'CircleDot', description: 'High-tensile hex, lock, dome, and custom threading matching nuts.', image: '/images/products/hex_nut_1780815511033.png' },
  { id: 'washers', name: 'Washers', icon: 'Disc', description: 'Flat, spring, star, and sealing washers for premium load distribution.', image: '/images/products/flat_washer_1780815524002.png' },
  { id: 'studs', name: 'Studs', icon: 'Columns', description: 'Double-ended, fully-threaded, and high-tensile engineering studs.', image: '/images/products/threaded_rod_1780815556741.png' },
  { id: 'anchors', name: 'Anchors', icon: 'Anchor', description: 'Heavy-duty wedge, sleeve, and expansion anchors for concrete and masonry.', image: '/images/products/wedge_anchor_1780815577220.png' },
  { id: 'rods', name: 'Threaded Rods', icon: 'AlignJustify', description: 'High-strength 1m/2m and custom cut-to-length threaded bars.', image: '/images/products/threaded_rod_1780815556741.png' },
  { id: 'custom', name: 'Industrial Fasteners', icon: 'Layers', description: 'Custom-made special items, rivets, pins, and custom drawings supply.', image: '/images/products/wedge_anchor_1780815577220.png' },
];

export const PRODUCTS: Product[] = [
  // --- BOLTS ---
  {
    id: 'hex-bolt',
    name: 'Stainless Steel Hex Head Bolt',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'Premium grade stainless steel hexagonal bolts designed for structural and high-corrosion industrial environments.',
    materialGrades: ['SS 304', 'SS 316', 'SS 202', 'SS 410'],
    sizes: ['M4', 'M5', 'M6', 'M8', 'M10', 'M12', 'M16', 'M20', 'M24', 'M30'],
    threadType: 'Metric Coarse (Standard), Fine Thread, UNC, BSW',
    finish: ['Mirror Polish', 'Brushed Steel', 'Plain / Cleaned', 'Passivated'],
    standards: ['DIN 933 (Full Thread)', 'DIN 931 (Half Thread)', 'ISO 4017', 'ANSI B18.2.1'],
    applications: ['Chemical Processing Plants', 'Marine Machinery', 'Construction & Infrastructure', 'Food Processing Equipment'],
    specs: {
      'Tensile Strength': '500 - 800 N/mm²',
      'Yield Strength': '210 - 450 N/mm²',
      'Elongation': 'Min 30-45%',
      'Hardness': 'Max 200 HB',
    },
    dimensionsTable: {
      headers: ['Size (d)', 'Pitch (p)', 'Head Height (k)', 'Width Across Flats (s)', 'Max Length'],
      rows: [
        ['M6', '1.0 mm', '4.0 mm', '10.0 mm', '100 mm'],
        ['M8', '1.25 mm', '5.3 mm', '13.0 mm', '150 mm'],
        ['M10', '1.5 mm', '6.4 mm', '17.0 mm', '200 mm'],
        ['M12', '1.75 mm', '7.5 mm', '19.0 mm', '250 mm'],
        ['M16', '2.0 mm', '10.0 mm', '24.0 mm', '300 mm'],
        ['M20', '2.5 mm', '12.5 mm', '30.0 mm', '400 mm'],
      ],
    },
    features: [
      'Exceptional oxidation and corrosion resistance in saline/acidic media',
      'Perfect geometric precision with clean hexagonal profile',
      'High-tensile load tolerance under extreme mechanical stress',
      'Compliant with international manufacturing and dimensional standards',
    ],
  },
  {
    id: 'socket-head-bolt',
    name: 'SS Socket Head Cap Screw / Allen Bolt',
    category: 'bolts',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-precision socket head cap bolts optimized for tight space constraints and clean aesthetic assemblies.',
    materialGrades: ['SS 304', 'SS 316', 'SS 202'],
    sizes: ['M3', 'M4', 'M5', 'M6', 'M8', 'M10', 'M12', 'M16', 'M20'],
    threadType: 'Metric ISO Thread, UNF, UNC',
    finish: ['Brushed Steel', 'Black Oxide (Custom)', 'Plain Cleaned'],
    standards: ['DIN 912', 'ISO 4762', 'ANSI B18.3'],
    applications: ['Automotive Assemblies', 'Heavy Machinery Gearboxes', 'Robotic Arms & Automation', 'Premium Electronics Casings'],
    specs: {
      'Tensile Strength': '700 - 850 N/mm²',
      'Hardness': '220 - 300 HV',
      'Thread Class': '6g (Medium Fit)',
    },
    dimensionsTable: {
      headers: ['Size (d)', 'Head Diameter (dk)', 'Head Height (k)', 'Key Size (s)', 'Thread Length'],
      rows: [
        ['M3', '5.5 mm', '3.0 mm', '2.5 mm', 'Fully Threaded'],
        ['M5', '8.5 mm', '5.0 mm', '4.0 mm', 'Fully Threaded'],
        ['M6', '10.0 mm', '6.0 mm', '5.0 mm', 'Fully/Partially'],
        ['M8', '13.0 mm', '8.0 mm', '6.0 mm', 'Fully/Partially'],
        ['M12', '18.0 mm', '12.0 mm', '10.0 mm', 'Partially Threaded'],
      ],
    },
    features: [
      'Deep hex socket drive prevents cam-out during high torque installations',
      'Compact cylindrical head allows deep counter-boring',
      'High-yield strength for industrial load-bearing joints',
    ],
  },

  // --- SCREWS ---
  {
    id: 'self-tapping-screw',
    name: 'SS Self-Tapping Sheet Metal Screw',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'Stainless steel self-tapping screws designed to thread their own mating holes in sheet metals, plastics, and wood.',
    materialGrades: ['SS 304', 'SS 410 (High Hardness)', 'SS 316'],
    sizes: ['#4 (2.9mm)', '#6 (3.5mm)', '#8 (4.2mm)', '#10 (4.8mm)', '#12 (5.5mm)', '#14 (6.3mm)'],
    threadType: 'Sheet Metal Thread Type AB & Type A',
    finish: ['Mirror Polish', 'Plain Polish'],
    standards: ['DIN 7981 (Pan Head)', 'DIN 7982 (Countersunk)', 'ANSI B18.6.4'],
    applications: ['Solar Panel Mounts', 'HVAC Ducting Assemblies', 'Aluminum Window & Door Framing', 'Marine Cabinets'],
    specs: {
      'Core Hardness': 'Min 450 HV (SS 410)',
      'Case Depth': '0.05 - 0.18 mm',
      'Corrosion Resistance': 'Grade 304/316 superior resistance',
    },
    dimensionsTable: {
      headers: ['Gauge size', 'Diameter (mm)', 'Pan Head Dia (dk)', 'Countersunk Head Dia', 'Drive Type'],
      rows: [
        ['#6', '3.5 mm', '6.9 mm', '6.8 mm', 'Phillips #2'],
        ['#8', '4.2 mm', '8.2 mm', '8.1 mm', 'Phillips #2'],
        ['#10', '4.8 mm', '9.5 mm', '9.5 mm', 'Phillips #2 / Star'],
        ['#12', '5.5 mm', '10.8 mm', '10.8 mm', 'Phillips #3'],
      ],
    },
    features: [
      'Sharp threads cut seamlessly through aluminum and light steel',
      'SS 410 option provides magnetic properties with extreme structural hardness',
      'Flat countersunk head option ensures sleek flush finishes',
    ],
  },

  // --- NUTS ---
  {
    id: 'hex-nut',
    name: 'Stainless Steel Hexagonal Nut',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'Highly uniform hexagonal nuts supplying maximum grip and torque distribution when coupled with bolts and studs.',
    materialGrades: ['SS 304', 'SS 316', 'SS 202', 'SS 410'],
    sizes: ['M3', 'M4', 'M5', 'M6', 'M8', 'M10', 'M12', 'M16', 'M20', 'M24', 'M30'],
    threadType: 'Metric ISO, BSW, UNC, UNF',
    finish: ['Bright Polished', 'Plain / Matte Finish'],
    standards: ['DIN 934', 'ISO 4032', 'ANSI B18.2.2'],
    applications: ['Structural Framing', 'Pump Assemblies', 'Heavy Industrial Piping', 'High Vibrational Machining'],
    specs: {
      'Proof Load Stress': '700 - 800 N/mm²',
      'Thread Fit': 'Class 6H (Internal Thread)',
    },
    dimensionsTable: {
      headers: ['Size (d)', 'Pitch (p)', 'Nut Height (m)', 'Across Flats (s)', 'Across Corners (e)'],
      rows: [
        ['M6', '1.0 mm', '5.2 mm', '10.0 mm', '11.05 mm'],
        ['M8', '1.25 mm', '6.8 mm', '13.0 mm', '14.38 mm'],
        ['M10', '1.5 mm', '8.4 mm', '17.0 mm', '18.90 mm'],
        ['M12', '1.75 mm', '10.8 mm', '19.0 mm', '21.10 mm'],
        ['M16', '2.0 mm', '14.8 mm', '24.0 mm', '26.75 mm'],
        ['M20', '2.5 mm', '18.0 mm', '30.0 mm', '33.53 mm'],
      ],
    },
    features: [
      'Perfect threading matches flawlessly with corresponding DIN/ISO bolts',
      'High resistance to galling under high-pressure torque',
      'Corrosion resistant throughout the full cross section',
    ],
  },
  {
    id: 'nyloc-lock-nut',
    name: 'SS Nylon Insert Lock Nut (Nyloc)',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'Vibration-resistant locking nut featuring a premium elastic nylon collar that grips the bolt thread firmly.',
    materialGrades: ['SS 304', 'SS 316'],
    sizes: ['M4', 'M5', 'M6', 'M8', 'M10', 'M12', 'M16', 'M20'],
    threadType: 'Standard Metric Coarse',
    finish: ['Bright Finish', 'Plain'],
    standards: ['DIN 985 (Low Profile)', 'DIN 982 (Heavy Pattern)', 'ISO 7040'],
    applications: ['Conveyor Belts', 'Marine Propulsion Systems', 'Vibrating Screens', 'Automotive Suspensions'],
    specs: {
      'Nylon Collar Temp Limit': '-50°C to +120°C',
      'Prevailing Torque': 'Meets ISO 2320 guidelines',
    },
    dimensionsTable: {
      headers: ['Size (d)', 'Total Height (h)', 'Hex Height (m)', 'Across Flats (s)', 'Locking Torque (Min)'],
      rows: [
        ['M5', '5.0 mm', '3.2 mm', '8.0 mm', '0.29 Nm'],
        ['M6', '6.0 mm', '4.0 mm', '10.0 mm', '0.45 Nm'],
        ['M8', '8.0 mm', '5.5 mm', '13.0 mm', '0.85 Nm'],
        ['M10', '10.0 mm', '6.5 mm', '17.0 mm', '1.50 Nm'],
        ['M12', '12.0 mm', '8.0 mm', '19.0 mm', '2.30 Nm'],
      ],
    },
    features: [
      'Prevents loosening caused by severe mechanical shocks and structural oscillations',
      'Nylon ring seals the thread path from liquid ingress, avoiding internal rust',
      'Reusable up to multiple assembly cycles',
    ],
  },

  // --- WASHERS ---
  {
    id: 'flat-washer',
    name: 'Stainless Steel Plain Flat Washer',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-flatness stainless steel washers designed to distribute surface load and prevent damage to mechanical surfaces.',
    materialGrades: ['SS 304', 'SS 316', 'SS 202'],
    sizes: ['M2', 'M3', 'M4', 'M5', 'M6', 'M8', 'M10', 'M12', 'M16', 'M20', 'M24', 'M30'],
    threadType: 'Clear Hole Clearance',
    finish: ['Plain Cleaned', 'Mirror Polish', 'Matte'],
    standards: ['DIN 125 A (Without Bevel)', 'DIN 9021 (Wide OD)', 'ISO 7089'],
    applications: ['Bolted Joints Assembly', 'Thermal Expansion Joint Buffer', 'Electrical Panel Connections', 'Plumbing Seals'],
    specs: {
      'Hardness Grade': '140 HV / 200 HV Options',
      'Flatness Tolerance': 'Highly strict planar control',
    },
    dimensionsTable: {
      headers: ['Nominal Size', 'Inner Dia (d1)', 'Outer Dia (d2)', 'Thickness (h)', 'Standard Fits'],
      rows: [
        ['M6', '6.4 mm', '12.0 mm', '1.6 mm', 'Fits M6 Bolt'],
        ['M8', '8.4 mm', '16.0 mm', '1.6 mm', 'Fits M8 Bolt'],
        ['M10', '10.5 mm', '20.0 mm', '2.0 mm', 'Fits M10 Bolt'],
        ['M12', '13.0 mm', '24.0 mm', '2.5 mm', 'Fits M12 Bolt'],
        ['M16', '17.0 mm', '30.0 mm', '3.0 mm', 'Fits M16 Bolt'],
        ['M20', '21.0 mm', '37.0 mm', '3.0 mm', 'Fits M20 Bolt'],
      ],
    },
    features: [
      'Deburred smooth edges prevent surface gouging on modern components',
      'Excellent load distribution properties across structural members',
      'Chemically passivated to prevent galvanic battery currents in marine couplings',
    ],
  },

  // --- STUDS ---
  {
    id: 'stud-bolt',
    name: 'SS Double-Ended Stud Bolt / Threaded Stud',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'Industrial grade double-ended stud bolts engineered for high-pressure pipeline flanges and chemical reactors.',
    materialGrades: ['SS 304', 'SS 316', 'SS 316L (Low Carbon)'],
    sizes: ['M8', 'M10', 'M12', 'M16', 'M20', 'M24', 'M30', 'M36'],
    threadType: 'Unified Coarse (UNC), Metric Standard',
    finish: ['Matte Plain', 'Light Polished'],
    standards: ['DIN 938 (1d Engagement)', 'DIN 939 (1.25d Engagement)', 'ASTM A193 B8/B8M'],
    applications: ['Flange Joint Sealings', 'Petrochemical Tube Headers', 'Turbine Casings', 'Pressure Vessels Assembly'],
    specs: {
      'Class Level': 'Class 2 (High Tensile Option)',
      'Service Temp': '-196°C to +538°C continuous',
    },
    dimensionsTable: {
      headers: ['Diameter (d)', 'Thread Length Short (b1)', 'Thread Length Long (b2)', 'Body Dia (ds)', 'Standard Lengths'],
      rows: [
        ['M12', '16.0 mm', '30.0 mm', '12.0 mm', '50 mm - 150 mm'],
        ['M16', '22.0 mm', '38.0 mm', '16.0 mm', '60 mm - 200 mm'],
        ['M20', '28.0 mm', '46.0 mm', '20.0 mm', '80 mm - 300 mm'],
        ['M24', '34.0 mm', '54.0 mm', '24.0 mm', '100 mm - 400 mm'],
      ],
    },
    features: [
      'Allows double-sided tensioning using two standard hex nuts',
      'Premium grain alignment provides massive yield strength along length axis',
      'Corrosion resistant under acidic vapors and marine atmospheric conditions',
    ],
  },

  // --- ANCHORS ---
  {
    id: 'wedge-anchor',
    name: 'Stainless Steel Heavy-Duty Wedge Anchor',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'Premium concrete expansion anchors ensuring high pull-out safety in cracked and uncracked concrete applications.',
    materialGrades: ['SS 304', 'SS 316'],
    sizes: ['M8', 'M10', 'M12', 'M16', 'M20'],
    threadType: 'External Standard Metric',
    finish: ['Cold Formed Plain'],
    standards: ['ETA Certified standard, ISO/DIN comparative'],
    applications: ['Heavy Machinery Foundation Mounting', 'Structural Column Base Plates', 'Warehouse Racking Systems', 'Bridge Railings'],
    specs: {
      'Min Embedment Depth': '50 mm - 120 mm',
      'Drill Hole Dia': 'Matches Anchor Size',
    },
    dimensionsTable: {
      headers: ['Anchor Size', 'Drill Hole depth', 'Max Fixture thickness', 'Tightening Torque', 'Allowable Pullout (Conc)'],
      rows: [
        ['M8 x 75', '65 mm', '10 mm', '15 Nm', '4.8 kN'],
        ['M10 x 90', '80 mm', '15 mm', '30 Nm', '6.3 kN'],
        ['M12 x 110', '95 mm', '20 mm', '50 Nm', '9.7 kN'],
        ['M16 x 145', '125 mm', '30 mm', '100 Nm', '16.2 kN'],
      ],
    },
    features: [
      'Expanding stainless steel sleeve exerts high friction force on concrete bore walls',
      'Sleek threaded end allows fine height leveling of structures before locking',
      'Corrosion immunity prevents base steel expansion and concrete cracking issues',
    ],
  },

  // --- THREADED RODS ---
  {
    id: 'threaded-rod',
    name: 'SS Threaded Rod / All-Thread Bar',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'Fully threaded stainless steel bars supplying adjustable structural tension across long spans.',
    materialGrades: ['SS 304', 'SS 316', 'SS 202'],
    sizes: ['M3', 'M4', 'M5', 'M6', 'M8', 'M10', 'M12', 'M16', 'M20', 'M24', 'M30'],
    threadType: 'Full Continuous Metric Coarse',
    finish: ['Polished Clean', 'Matte Plain'],
    standards: ['DIN 975', 'DIN 976', 'ANSI B18.31.3'],
    applications: ['Suspended Ceiling Hangers', 'HVAC Duct Supports', 'Cable Tray Installations', 'Structural Tie Rods'],
    specs: {
      'Standard Length': '1.0 Meter & 2.0 Meters (Custom Cut available)',
      'Thread Angle': '60 degrees standard ISO',
    },
    dimensionsTable: {
      headers: ['Size (d)', 'Pitch (p)', 'Weight per Meter', 'Core Dia (d3)', 'Tensile Cross-section'],
      rows: [
        ['M6', '1.0 mm', '0.177 kg', '4.77 mm', '20.1 mm²'],
        ['M8', '1.25 mm', '0.319 kg', '6.47 mm', '36.6 mm²'],
        ['M10', '1.5 mm', '0.500 kg', '8.16 mm', '58.0 mm²'],
        ['M12', '1.75 mm', '0.725 kg', '9.85 mm', '84.3 mm²'],
        ['M16', '2.0 mm', '1.330 kg', '13.55 mm', '157.0 mm²'],
        ['M20', '2.5 mm', '2.080 kg', '16.93 mm', '245.0 mm²'],
      ],
    },
    features: [
      'Uniform pitch throughout full length allows nuts to slide flawlessly along full span',
      'Can be cut with standard metal saws without damaging adjacent threads',
      'Resistant to oxidation at highly elevated boiler temperatures',
    ],
  },

  // --- CUSTOM ---
  {
    id: 'custom-fastener',
    name: 'Custom Drawings & Special Material Fasteners',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'Sourcing, trading, and customized fabrication of bespoke mechanical fasteners based on specific engineering blueprints.',
    materialGrades: ['SS 304', 'SS 316', 'SS 316L', 'SS 310 (High Temp)', 'Duplex Steel (UNS S31803)'],
    sizes: ['Custom specifications starting from M2 up to M100+'],
    threadType: 'Metric, Acme, Trapezoidal, Buttress, Custom profiles',
    finish: ['Polished', 'Zinc Plated', 'Black Oxide', 'Teflon Coating', 'Xylan Coating'],
    standards: ['Custom Blueprints', 'ASTM', 'IS', 'BS', 'Customer specifications'],
    applications: ['Offshore Oil & Gas Platforms', 'Nuclear Reactors', 'Specialized Chemical Vessels', 'High-end Aerospace fixtures'],
    specs: {
      'Customization': 'Made to custom CAD drawings / physical samples',
      'Material Verification': 'Chemical analysis and physical test report certificates provided',
    },
    dimensionsTable: {
      headers: ['Service Type', 'Capabilities', 'Min Tolerance', 'Testing Available', 'Lead Time'],
      rows: [
        ['CNC Machining', 'Turned parts, precision threads', '± 0.02 mm', 'Thread ring gauge check', 'TBD based on quantity'],
        ['Hot Forging', 'Large diameter bolts (M24+)', 'Standard industrial', 'Ultrasonic testing', 'Fast-track available'],
        ['Cold Heading', 'Bulk production minor parts', 'High precision', 'Optical sort checking', 'Optimized for high-volume'],
      ],
    },
    features: [
      'Tailor-made solutions matching exact engineering stress and clearance limits',
      'Advanced specialized materials like SS 310, Inconel, and Duplex Steel for hostile chemical environments',
      'Full documentation package: Raw material test reports, heat codes, and dimension checks',
    ],
  },
  {
    id: 'bolts-gen-1',
    name: 'Stainless Steel Industrial Bolt Type 1',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 931',
      'ISO 4011'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-2',
    name: 'Stainless Steel Industrial Bolt Type 2',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 932',
      'ISO 4012'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-3',
    name: 'Stainless Steel Industrial Bolt Type 3',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 933',
      'ISO 4013'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-4',
    name: 'Stainless Steel Industrial Bolt Type 4',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 934',
      'ISO 4014'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-5',
    name: 'Stainless Steel Industrial Bolt Type 5',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 935',
      'ISO 4015'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-6',
    name: 'Stainless Steel Industrial Bolt Type 6',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 936',
      'ISO 4016'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-7',
    name: 'Stainless Steel Industrial Bolt Type 7',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 937',
      'ISO 4017'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-8',
    name: 'Stainless Steel Industrial Bolt Type 8',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 938',
      'ISO 4018'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-9',
    name: 'Stainless Steel Industrial Bolt Type 9',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 939',
      'ISO 4019'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'bolts-gen-10',
    name: 'Stainless Steel Industrial Bolt Type 10',
    category: 'bolts',
    image: '/images/products/hex_bolt_1780815497584.png',
    description: 'High-quality industrial grade stainless steel bolt engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202',
      'SS 410'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 9310',
      'ISO 40110'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-1',
    name: 'Stainless Steel Industrial Screw Type 1',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 931',
      'ISO 4011'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-2',
    name: 'Stainless Steel Industrial Screw Type 2',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 932',
      'ISO 4012'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-3',
    name: 'Stainless Steel Industrial Screw Type 3',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 933',
      'ISO 4013'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-4',
    name: 'Stainless Steel Industrial Screw Type 4',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 934',
      'ISO 4014'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-5',
    name: 'Stainless Steel Industrial Screw Type 5',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 935',
      'ISO 4015'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-6',
    name: 'Stainless Steel Industrial Screw Type 6',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 936',
      'ISO 4016'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-7',
    name: 'Stainless Steel Industrial Screw Type 7',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 937',
      'ISO 4017'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-8',
    name: 'Stainless Steel Industrial Screw Type 8',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 938',
      'ISO 4018'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-9',
    name: 'Stainless Steel Industrial Screw Type 9',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 939',
      'ISO 4019'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'screws-gen-10',
    name: 'Stainless Steel Industrial Screw Type 10',
    category: 'screws',
    image: '/images/products/socket_screw_1780815541971.png',
    description: 'High-quality industrial grade stainless steel screw engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 9310',
      'ISO 40110'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-1',
    name: 'Stainless Steel Industrial Nut Type 1',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 931',
      'ISO 4011'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-2',
    name: 'Stainless Steel Industrial Nut Type 2',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 932',
      'ISO 4012'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-3',
    name: 'Stainless Steel Industrial Nut Type 3',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 933',
      'ISO 4013'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-4',
    name: 'Stainless Steel Industrial Nut Type 4',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 934',
      'ISO 4014'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-5',
    name: 'Stainless Steel Industrial Nut Type 5',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 935',
      'ISO 4015'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-6',
    name: 'Stainless Steel Industrial Nut Type 6',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 936',
      'ISO 4016'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-7',
    name: 'Stainless Steel Industrial Nut Type 7',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 937',
      'ISO 4017'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-8',
    name: 'Stainless Steel Industrial Nut Type 8',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 938',
      'ISO 4018'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-9',
    name: 'Stainless Steel Industrial Nut Type 9',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 939',
      'ISO 4019'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'nuts-gen-10',
    name: 'Stainless Steel Industrial Nut Type 10',
    category: 'nuts',
    image: '/images/products/hex_nut_1780815511033.png',
    description: 'High-quality industrial grade stainless steel nut engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 9310',
      'ISO 40110'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-1',
    name: 'Stainless Steel Industrial Washer Type 1',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 931',
      'ISO 4011'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-2',
    name: 'Stainless Steel Industrial Washer Type 2',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 932',
      'ISO 4012'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-3',
    name: 'Stainless Steel Industrial Washer Type 3',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 933',
      'ISO 4013'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-4',
    name: 'Stainless Steel Industrial Washer Type 4',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 934',
      'ISO 4014'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-5',
    name: 'Stainless Steel Industrial Washer Type 5',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 935',
      'ISO 4015'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-6',
    name: 'Stainless Steel Industrial Washer Type 6',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 936',
      'ISO 4016'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-7',
    name: 'Stainless Steel Industrial Washer Type 7',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 937',
      'ISO 4017'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-8',
    name: 'Stainless Steel Industrial Washer Type 8',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 938',
      'ISO 4018'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-9',
    name: 'Stainless Steel Industrial Washer Type 9',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 939',
      'ISO 4019'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'washers-gen-10',
    name: 'Stainless Steel Industrial Washer Type 10',
    category: 'washers',
    image: '/images/products/flat_washer_1780815524002.png',
    description: 'High-quality industrial grade stainless steel washer engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 9310',
      'ISO 40110'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-1',
    name: 'Stainless Steel Industrial Stud Type 1',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 931',
      'ISO 4011'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-2',
    name: 'Stainless Steel Industrial Stud Type 2',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 932',
      'ISO 4012'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-3',
    name: 'Stainless Steel Industrial Stud Type 3',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 933',
      'ISO 4013'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-4',
    name: 'Stainless Steel Industrial Stud Type 4',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 934',
      'ISO 4014'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-5',
    name: 'Stainless Steel Industrial Stud Type 5',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 935',
      'ISO 4015'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-6',
    name: 'Stainless Steel Industrial Stud Type 6',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 936',
      'ISO 4016'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-7',
    name: 'Stainless Steel Industrial Stud Type 7',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 937',
      'ISO 4017'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-8',
    name: 'Stainless Steel Industrial Stud Type 8',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 938',
      'ISO 4018'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-9',
    name: 'Stainless Steel Industrial Stud Type 9',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 939',
      'ISO 4019'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'studs-gen-10',
    name: 'Stainless Steel Industrial Stud Type 10',
    category: 'studs',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel stud engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316L',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 9310',
      'ISO 40110'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-1',
    name: 'Stainless Steel Industrial Anchor Type 1',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 931',
      'ISO 4011'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-2',
    name: 'Stainless Steel Industrial Anchor Type 2',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 932',
      'ISO 4012'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-3',
    name: 'Stainless Steel Industrial Anchor Type 3',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 933',
      'ISO 4013'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-4',
    name: 'Stainless Steel Industrial Anchor Type 4',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 934',
      'ISO 4014'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-5',
    name: 'Stainless Steel Industrial Anchor Type 5',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 935',
      'ISO 4015'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-6',
    name: 'Stainless Steel Industrial Anchor Type 6',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 936',
      'ISO 4016'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-7',
    name: 'Stainless Steel Industrial Anchor Type 7',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 937',
      'ISO 4017'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-8',
    name: 'Stainless Steel Industrial Anchor Type 8',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 938',
      'ISO 4018'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-9',
    name: 'Stainless Steel Industrial Anchor Type 9',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 939',
      'ISO 4019'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'anchors-gen-10',
    name: 'Stainless Steel Industrial Anchor Type 10',
    category: 'anchors',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel anchor engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 9310',
      'ISO 40110'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-1',
    name: 'Stainless Steel Industrial Rod Type 1',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 931',
      'ISO 4011'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-2',
    name: 'Stainless Steel Industrial Rod Type 2',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 932',
      'ISO 4012'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-3',
    name: 'Stainless Steel Industrial Rod Type 3',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 933',
      'ISO 4013'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-4',
    name: 'Stainless Steel Industrial Rod Type 4',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 934',
      'ISO 4014'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-5',
    name: 'Stainless Steel Industrial Rod Type 5',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 935',
      'ISO 4015'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-6',
    name: 'Stainless Steel Industrial Rod Type 6',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 936',
      'ISO 4016'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-7',
    name: 'Stainless Steel Industrial Rod Type 7',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 937',
      'ISO 4017'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-8',
    name: 'Stainless Steel Industrial Rod Type 8',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 938',
      'ISO 4018'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-9',
    name: 'Stainless Steel Industrial Rod Type 9',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 939',
      'ISO 4019'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'rods-gen-10',
    name: 'Stainless Steel Industrial Rod Type 10',
    category: 'rods',
    image: '/images/products/threaded_rod_1780815556741.png',
    description: 'High-quality industrial grade stainless steel rod engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'SS 202'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 9310',
      'ISO 40110'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-1',
    name: 'Stainless Steel Industrial Custom Fastener Type 1',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 931',
      'ISO 4011'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-2',
    name: 'Stainless Steel Industrial Custom Fastener Type 2',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 932',
      'ISO 4012'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-3',
    name: 'Stainless Steel Industrial Custom Fastener Type 3',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 933',
      'ISO 4013'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-4',
    name: 'Stainless Steel Industrial Custom Fastener Type 4',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 934',
      'ISO 4014'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-5',
    name: 'Stainless Steel Industrial Custom Fastener Type 5',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 935',
      'ISO 4015'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-6',
    name: 'Stainless Steel Industrial Custom Fastener Type 6',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 936',
      'ISO 4016'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-7',
    name: 'Stainless Steel Industrial Custom Fastener Type 7',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 937',
      'ISO 4017'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-8',
    name: 'Stainless Steel Industrial Custom Fastener Type 8',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 938',
      'ISO 4018'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-9',
    name: 'Stainless Steel Industrial Custom Fastener Type 9',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 939',
      'ISO 4019'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
  {
    id: 'custom-gen-10',
    name: 'Stainless Steel Industrial Custom Fastener Type 10',
    category: 'custom',
    image: '/images/products/wedge_anchor_1780815577220.png',
    description: 'High-quality industrial grade stainless steel custom fastener engineered for heavy duty applications. Highly resistant to corrosion and temperature.',
    materialGrades: [
      'SS 304',
      'SS 316',
      'Duplex'
    ],
    sizes: [
      'M4',
      'M5',
      'M6',
      'M8',
      'M10',
      'M12',
      'M16',
      'M20',
      'M24'
    ],
    standards: [
      'DIN 9310',
      'ISO 40110'
    ],
    threadType: 'Metric Coarse / Fine',
    specs: {
      'Tensile Strength': '700-800 N/mm²',
      'Yield Strength': '450 N/mm² Min',
      Hardness: 'Max 95 HRB',
      'Surface Finish': 'Passivated & Polished'
    },
    dimensionsTable: {
      headers: [
        'Size',
        'Pitch (mm)',
        'Head Dia (mm)',
        'Length (mm)'
      ],
      rows: [
        [
          'M6',
          '1.0',
          '10',
          '20-100'
        ],
        [
          'M8',
          '1.25',
          '13',
          '20-150'
        ],
        [
          'M10',
          '1.5',
          '17',
          '20-200'
        ],
        [
          'M12',
          '1.75',
          '19',
          '30-300'
        ],
        [
          'M16',
          '2.0',
          '24',
          '40-400'
        ]
      ]
    },
    finish: ['Natural', 'Polished'],
    applications: ['Construction', 'Marine', 'Heavy Machinery'],
    features: [
      'Excellent corrosion resistance in chemical environments',
      'High tensile load capacity under stress',
      'Precision engineered thread profiling',
      'Non-magnetic properties for sensitive applications'
    ]
  },
];
