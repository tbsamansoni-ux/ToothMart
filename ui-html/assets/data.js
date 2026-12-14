/* ToothMart preview data. Prices, ratings and review counts are SAMPLE data for the design preview. */
window.TM = (function () {
  const I = n => 'assets/img/' + n + '.jpg';

  const categories = [
    { id: 'restorative', name: 'Restorative', img: I('cat-restorative'), subs: ['Composites', 'Bonding agents', 'GIC', 'Matrix systems', 'Finishing & polishing', 'Curing lights'] },
    { id: 'endo', name: 'Endodontics', img: I('cat-endo'), subs: ['Rotary files', 'Hand files', 'Apex locators', 'Endo motors', 'Obturation', 'Irrigants'] },
    { id: 'ortho', name: 'Orthodontics', img: I('cat-ortho'), subs: ['Brackets', 'Archwires', 'Elastics & ligatures', 'Bands & tubes', 'Pliers', 'Retainers'] },
    { id: 'implants', name: 'Implantology', img: I('cat-implants'), subs: ['Implant systems', 'Bone grafts', 'Membranes', 'Surgical kits', 'Physiodispensers', 'Abutments'] },
    { id: 'instruments', name: 'Instruments', img: I('cat-instruments'), subs: ['Diagnostic', 'Scalers & curettes', 'Extraction forceps', 'Elevators', 'Restorative instruments', 'Cassettes'] },
    { id: 'equipment', name: 'Dental Chairs & Equipment', img: I('cat-equipment'), subs: ['Dental chairs', 'Compressors', 'Suction units', 'Operating lights', 'Clinic furniture', 'Lab equipment'] },
    { id: 'handpieces', name: 'Handpieces', img: I('cat-handpieces'), subs: ['Airotors', 'Contra-angles', 'Micromotors', 'Ultrasonic scalers', 'Handpiece care', 'Spares'] },
    { id: 'burs', name: 'Burs & Rotary', img: I('cat-burs'), subs: ['Diamond burs', 'Carbide burs', 'Lab burs', 'Polishers', 'Bur kits', 'Bur stands'] },
    { id: 'sterilisation', name: 'Sterilisation', img: I('cat-sterilisation'), subs: ['Autoclaves', 'UV chambers', 'Pouches & rolls', 'Disinfectants', 'Indicators', 'Ultrasonic cleaners'] },
    { id: 'consumables', name: 'Consumables', img: I('cat-consumables'), subs: ['Gloves', 'Masks', 'Bibs & covers', 'Saliva ejectors', 'Cotton rolls', 'Disposables'] },
    { id: 'imaging', name: 'Imaging & X-ray', img: I('cat-imaging'), subs: ['RVG sensors', 'Intraoral X-ray', 'OPG / CBCT', 'Intraoral cameras', 'Films', 'Lead aprons'] },
    { id: 'lab', name: 'Lab & Prosthodontics', img: I('cat-lab'), subs: ['Impression materials', 'Dental stone', 'Acrylics', 'Waxes', 'Articulators', 'Lab motors'] },
    { id: 'student', name: 'Student Kits', img: I('cat-student'), subs: ['1st year BDS', '2nd year BDS', '3rd year BDS', 'Final year', 'Typodonts & models', 'Books & charts'] },
    { id: 'oralcare', name: 'Toothbrushes', img: I('cat-oralcare'), subs: ['Manual brushes', 'Electric brushes', 'Interdental brushes', 'Ortho brushes', 'Tongue cleaners', 'Travel kits'] },
    { id: 'toothpaste', name: 'Toothpaste', img: I('cat-toothpaste'), subs: ['Sensitivity', 'Whitening', 'Herbal', 'Gum care', 'Kids', 'Fluoride'] },
    { id: 'mouthwash', name: 'Mouthwash & Floss', img: I('cat-mouthwash'), subs: ['Mouthwash', 'Dental floss', 'Water flossers', 'Breath care', 'Mouth sprays', 'Gum gels'] },
    { id: 'whitening', name: 'Whitening', img: I('cat-whitening'), subs: ['Home kits', 'Strips', 'Pens', 'In-office', 'Shade guides', 'Desensitisers'] },
    { id: 'kids', name: 'Kids Oral Care', img: I('cat-kids'), subs: ['Kids brushes', 'Kids toothpaste', 'Teethers', 'Brushing timers', 'Fluoride varnish', 'Charts'] }
  ];

  // [id, name, brand, catId, price, mrp, rating, reviews, expiry, tag, audience]
  const P = [
    ['p1', 'Filtek Z350 XT Universal Restorative, 4 g syringe', '3M', 'restorative', 1240, 1520, 4.7, 1284, 'Aug 2028', 'Bestseller', 'dentist'],
    ['p2', 'Single Bond Universal Adhesive, 5 ml', '3M', 'restorative', 2890, 3450, 4.8, 642, 'Mar 2028', '', 'dentist'],
    ['p3', 'Tetric N-Ceram Composite Kit, 4 shades', 'Ivoclar', 'restorative', 4650, 5600, 4.6, 318, 'Jan 2029', 'New', 'dentist'],
    ['p4', 'Fuji IX GP Extra Glass Ionomer, 15 g + 6.4 ml', 'GC', 'restorative', 3120, 3700, 4.7, 905, 'Oct 2027', '', 'dentist'],
    ['p5', 'LED Curing Light, 1200 mW/cm²', 'Woodpecker', 'restorative', 6490, 8900, 4.5, 411, '2-yr warranty', 'Deal', 'dentist'],
    ['p6', 'ProTaper Gold Rotary Files 25 mm, pack of 6', 'Dentsply Sirona', 'endo', 2150, 2900, 4.8, 2210, 'Mar 2030', 'Bestseller', 'dentist'],
    ['p7', 'K-Files 21 mm, #15–40, pack of 6', 'Mani', 'endo', 410, 520, 4.6, 3120, 'Jun 2030', '', 'student'],
    ['p8', 'Apex Locator, compact LCD', 'Woodpecker', 'endo', 14900, 18200, 4.6, 276, '1-yr warranty', 'Deal', 'dentist'],
    ['p9', 'Cordless Endo Motor with contra-angle', 'Waldent', 'endo', 18990, 24000, 4.4, 158, '1-yr warranty', '', 'dentist'],
    ['p10', 'Gutta-Percha Points 2%, pack of 120', 'Dentsply Sirona', 'endo', 420, 540, 4.5, 1890, 'Dec 2028', '', 'dentist'],
    ['p11', 'Sodium Hypochlorite 5%, 500 ml', 'Prevest DenPro', 'endo', 180, 230, 4.4, 760, 'Jun 2027', '', 'dentist'],
    ['p12', 'MBT 0.022 Metal Brackets Kit, 20 pcs', 'Ortho Organizers', 'ortho', 1850, 2400, 4.5, 402, 'NA', '', 'dentist'],
    ['p13', 'NiTi Archwires, round, pack of 10', '3M', 'ortho', 990, 1250, 4.6, 233, 'NA', 'New', 'dentist'],
    ['p14', 'Bone Graft Granules 0.5 g', 'Geistlich', 'implants', 7400, 8600, 4.8, 96, 'Feb 2029', '', 'dentist'],
    ['p15', 'Diagnostic Kit: mirror, probe, tweezer', 'Hu-Friedy', 'instruments', 1290, 1690, 4.7, 1544, 'Lifetime', 'Bestseller', 'student'],
    ['p16', 'Universal Extraction Forceps Set, 10 pcs', 'GDC', 'instruments', 5490, 7200, 4.5, 388, 'Lifetime', '', 'student'],
    ['p17', 'Electric Dental Chair with LED Light', 'Confident', 'equipment', 320000, 385000, 4.6, 54, '5-yr warranty', 'Free installation', 'dentist'],
    ['p18', 'Oil-free Dental Compressor, 1 HP', 'Waldent', 'equipment', 38500, 46000, 4.4, 88, '1-yr warranty', 'Free installation', 'dentist'],
    ['p19', 'Pana-Max Airotor, push button', 'NSK', 'handpieces', 8900, 11200, 4.7, 702, '1-yr warranty', 'Bestseller', 'dentist'],
    ['p20', 'Micromotor Kit with straight & contra handpiece', 'Marathon', 'handpieces', 6200, 7800, 4.3, 512, '6-mo warranty', '', 'student'],
    ['p21', 'Ultrasonic Scaler with 5 tips', 'Woodpecker', 'handpieces', 9800, 12500, 4.6, 640, '1-yr warranty', 'Deal', 'dentist'],
    ['p22', 'Diamond Bur Kit, 20 assorted', 'Mani', 'burs', 1450, 1800, 4.6, 1120, 'NA', '', 'dentist'],
    ['p23', 'Class B Autoclave, 18 litre', 'W&H', 'sterilisation', 142000, 165000, 4.7, 73, '2-yr warranty', 'Free installation', 'dentist'],
    ['p24', 'Sterilisation Pouches, 200 pcs', 'Prevest DenPro', 'sterilisation', 520, 690, 4.5, 2300, 'Jan 2029', '', 'dentist'],
    ['p25', 'Nitrile Exam Gloves, box of 100', 'Safeshield', 'consumables', 349, 450, 4.4, 5420, 'Jan 2029', 'Bestseller', 'dentist'],
    ['p26', '3-ply Surgical Masks, box of 50', 'Safeshield', 'consumables', 199, 299, 4.3, 3880, 'Nov 2028', '', 'dentist'],
    ['p27', 'Saliva Ejectors, pack of 100', 'Prevest DenPro', 'consumables', 230, 300, 4.5, 2015, 'NA', '', 'dentist'],
    ['p28', 'RVG Sensor Size 1.5 with software', 'Carestream Dental', 'imaging', 165000, 189000, 4.6, 61, '2-yr warranty', 'Free installation', 'dentist'],
    ['p29', 'Alginate Impression Material, 450 g', 'Zhermack', 'lab', 520, 650, 4.6, 1460, 'Sep 2027', '', 'student'],
    ['p30', 'Type IV Die Stone, 1 kg', 'Kalabhai', 'lab', 640, 790, 4.4, 690, 'Dec 2027', '', 'student'],
    ['p31', '1st Year BDS Complete Kit', 'ToothMart Kits', 'student', 6990, 8500, 4.7, 488, 'NA', 'Student price', 'student'],
    ['p32', 'Typodont Model with removable teeth', 'Nissin', 'student', 3450, 4200, 4.5, 214, 'NA', '', 'student'],
    ['p33', 'Pro-Health Soft Toothbrush, pack of 4', 'Oral-B', 'oralcare', 199, 260, 4.5, 8820, 'NA', 'Bestseller', 'family'],
    ['p34', 'Rechargeable Electric Toothbrush', 'Philips', 'oralcare', 2490, 3290, 4.6, 1702, '2-yr warranty', 'Deal', 'family'],
    ['p35', 'CS 5460 Ultra Soft Toothbrush', 'Curaprox', 'oralcare', 549, 650, 4.8, 990, 'NA', '', 'family'],
    ['p36', 'Sensitive Toothpaste, Rapid Relief, 80 g', 'Sensodyne', 'toothpaste', 245, 280, 4.7, 12400, 'Jul 2027', 'Bestseller', 'family'],
    ['p37', 'Strong Teeth Fluoride Toothpaste, 200 g', 'Colgate', 'toothpaste', 112, 130, 4.5, 15200, 'Jun 2027', '', 'family'],
    ['p38', 'Cool Mint Antiseptic Mouthwash, 500 ml', 'Listerine', 'mouthwash', 239, 299, 4.6, 7300, 'Apr 2027', '', 'family'],
    ['p39', 'Waxed Dental Floss, 50 m', 'Oral-B', 'mouthwash', 160, 199, 4.5, 4100, 'NA', '', 'family'],
    ['p40', 'Cordless Water Flosser, 4 modes', 'Philips', 'mouthwash', 3490, 4990, 4.4, 620, '1-yr warranty', 'New', 'family'],
    ['p41', 'Opalescence Home Whitening Kit', 'Ultradent', 'whitening', 4200, 4900, 4.6, 340, 'Mar 2027', '', 'family'],
    ['p42', 'Kids Fluoride Toothpaste, strawberry, 80 g', 'Colgate', 'kids', 99, 120, 4.6, 3300, 'Aug 2027', '', 'family'],
    ['p43', 'Kids Toothbrush, extra soft, 2-pack', 'Oral-B', 'kids', 149, 180, 4.6, 2900, 'NA', '', 'family'],
    ['p44', 'Septanest Articaine 4%, 50 cartridges', 'Septodont', 'consumables', 2980, 3500, 4.8, 1310, 'May 2028', 'Bestseller', 'dentist'],
    ['p45', 'Lignocaine 2% with Adrenaline, 30 ml', 'Septodont', 'consumables', 145, 180, 4.6, 2640, 'Feb 2028', '', 'dentist'],
    ['p46', 'Polishing Paste, 200 g', 'Prevest DenPro', 'restorative', 380, 450, 4.4, 520, 'Sep 2027', '', 'dentist']
  ];
  const catImg = Object.fromEntries(categories.map(c => [c.id, c.img]));
  // product-specific photos where we have one; others use their category photo
  const own = { p5: I('cat-restorative'), p9: I('cat-handpieces'), p15: I('p-mirror'), p17: I('cat-equipment'), p18: I('ban-equipment'),
    p26: I('ban-gloves'), p31: I('cat-instruments'), p34: I('p-brush3'), p35: I('p-brush2'), p36: I('p-paste'), p42: I('p-brush-paste'),
    p43: I('p-brush-paste'), p44: I('p-syringe'), p45: I('p-syringe'), p29: I('cat-student'), p30: I('cat-student') };
  const products = P.map(([id, name, brand, cat, price, mrp, rating, reviews, expiry, tag, audience]) => ({
    id, name, brand, cat, price, mrp, rating, reviews, expiry, tag, audience,
    off: Math.round((1 - price / mrp) * 100), img: own[id] || catImg[cat], installed: price >= 20000
  }));

  // logo: file in assets/brands/ when we have the real logo; null -> draw a text wordmark in `color`
  const B = 'assets/brands/';
  const brands = [
    { name: '3M', logo: B + '3m.svg', color: '#FF0000' },
    { name: 'Dentsply Sirona', logo: B + 'dentsply-sirona.svg', color: '#0B3B6F' },
    { name: 'Ivoclar', logo: B + 'ivoclar.svg', color: '#1A1A1A' },
    { name: 'GC', logo: null, color: '#004EA2' },
    { name: 'Septodont', logo: B + 'septodont.jpg', color: '#C8102E' },
    { name: 'NSK', logo: null, color: '#00205B' },
    { name: 'Woodpecker', logo: null, color: '#0A7C3E' },
    { name: 'Hu-Friedy', logo: null, color: '#003B71' },
    { name: 'Mani', logo: null, color: '#E4002B' },
    { name: 'Waldent', logo: null, color: '#0072BC' },
    { name: 'Prevest DenPro', logo: null, color: '#00609C' },
    { name: 'Ultradent', logo: null, color: '#1E3F8B' },
    { name: 'Oral-B', logo: B + 'oral-b.svg', color: '#0033A0' },
    { name: 'Colgate', logo: B + 'colgate.svg', color: '#D2010D' },
    { name: 'Sensodyne', logo: null, color: '#0067B1' },
    { name: 'Listerine', logo: B + 'listerine.svg', color: '#00704A' },
    { name: 'Philips', logo: B + 'philips.svg', color: '#0B5ED7' },
    { name: 'Curaprox', logo: null, color: '#111111' },
    { name: 'Closeup', logo: B + 'closeup.svg', color: '#E4002B' }
  ];

  const heroes = [
    { img: I('hero-clinic'), kicker: 'Clinic Setup Festival', title: 'Set up your dream clinic, installed and ready', sub: 'Chairs, imaging and sterilisation from authorised brands, with free layout planning, installation and training.', cta: 'Plan my clinic', cat: 'equipment' },
    { img: I('hero-dentist'), kicker: 'Endo Week', title: 'Up to 30% off on rotary files & apex locators', sub: 'Dentsply Sirona, Mani, Woodpecker and more. Expiry shown before you pay.', cta: 'Shop endodontics', cat: 'endo' },
    { img: I('hero-smile'), kicker: 'Home care', title: 'Dentist-picked oral care for the whole family', sub: 'Brushes, toothpaste, whitening and kids’ care. Free delivery over ₹499.', cta: 'Shop oral care', cat: 'oralcare' },
    { img: I('hero-student'), kicker: 'Student Store', title: 'BDS kits for every year, at student prices', sub: 'Verify once with your college ID. Year-wise kits, instruments and models.', cta: 'Find my kit', cat: 'student' }
  ];

  const banners = [
    { id: 'gloves', img: I('ban-gloves'), title: 'Gloves & masks from ₹199', sub: 'Stock up for the month', cta: 'Shop consumables', cat: 'consumables' },
    { id: 'lab', img: I('ban-lab'), title: 'Lab essentials week', sub: 'Impression materials, stone and waxes', cta: 'Shop lab', cat: 'lab' },
    { id: 'ortho', img: I('ban-ortho'), title: 'Orthodontics: buy 3, save 10%', sub: 'Brackets, wires and elastics', cta: 'Shop ortho', cat: 'ortho' },
    { id: 'whitening', img: I('ban-whitening'), title: 'Wedding-season whitening', sub: 'Enamel-safe kits from ₹1,299', cta: 'Shop whitening', cat: 'whitening' },
    { id: 'equipment', img: I('ban-equipment'), title: 'Handpieces & airotors', sub: 'Authorised NSK, W&H and Woodpecker', cta: 'Shop handpieces', cat: 'handpieces' },
    { id: 'delivery', img: I('ban-delivery'), title: 'Delivered in 24–72 hours', sub: 'Pan-India delivery with tracking on WhatsApp', cta: 'Check my pincode', cat: '' }
  ];

  const articles = [
    { img: I('cat-endo'), tag: 'Clinical guide', title: 'Choosing between rotary and reciprocating files', mins: 6 },
    { img: I('cat-sterilisation'), tag: 'Clinic management', title: 'Class B vs Class N autoclaves: what your clinic needs', mins: 5 },
    { img: I('cat-student'), tag: 'Students', title: 'The complete 1st year BDS kit checklist', mins: 4 },
    { img: I('cat-oralcare'), tag: 'Home care', title: 'Soft or medium? How to choose a toothbrush', mins: 3 }
  ];

  // Shopping-as audiences. Order = which categories, heroes and banners lead for that shopper.
  const audiences = {
    dentist: { label: 'Dentist', heroes: [1, 0, 3, 2], cats: ['restorative', 'endo', 'consumables', 'instruments', 'handpieces', 'equipment', 'ortho', 'implants', 'sterilisation', 'imaging', 'burs', 'lab'], banners: ['gloves', 'equipment', 'ortho', 'lab', 'delivery', 'whitening'] },
    student: { label: 'Student', heroes: [3, 1, 0, 2], cats: ['student', 'instruments', 'lab', 'endo', 'restorative', 'handpieces', 'burs', 'consumables', 'ortho', 'implants', 'sterilisation', 'imaging'], banners: ['lab', 'ortho', 'gloves', 'delivery', 'equipment', 'whitening'] },
    family:  { label: 'Home care', heroes: [2, 3, 1, 0], cats: ['oralcare', 'toothpaste', 'mouthwash', 'whitening', 'kids', 'ortho', 'consumables', 'student', 'restorative', 'instruments', 'endo', 'lab'], banners: ['whitening', 'delivery', 'gloves', 'ortho', 'lab', 'equipment'] }
  };
  return { categories, products, brands, heroes, banners, articles, audiences };
})();
