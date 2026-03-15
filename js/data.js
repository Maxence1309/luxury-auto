/* ═══════════════════════════════════════════════════════════
   LUXURY AUTO — VEHICLE DATA
   ═══════════════════════════════════════════════════════════ */

const VEHICLES = [
  {
    id: 1,
    brand: 'Lamborghini',
    model: 'Huracán EVO',
    category: 'Supercar',
    priceDay: 1490,
    priceWeekend: 3900,
    priceWeek: 8900,
    power: '640 ch',
    acceleration: '2.9 s',
    topSpeed: '325 km/h',
    engine: 'V10 5.2L Atmosphérique',
    transmission: '7-DCT',
    fuel: 'Essence',
    seats: 2,
    deposit: 15000,
    mileageIncluded: '300 km/jour',
    available: true,
    rating: 4.9,
    reviewCount: 47,
    description: "La Lamborghini Huracán EVO représente l'évolution ultime de la supercar V10. Avec son moteur atmosphérique de 640 chevaux rugissant librement jusqu'à 8 500 tr/min, elle offre une expérience de conduite viscérale et inoubliable. Le système de traction intégrale LDVI anticipe les mouvements du véhicule avant même qu'ils ne se produisent, pour une maîtrise absolue à toutes les vitesses.",
    features: [
      'Système Bang & Olufsen 1200W',
      'Mode conduite 5 positions',
      'Sièges carbone sport',
      'Caméra 360°',
      'Vitres électrochromatiques'
    ],
    image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=1200&q=80',
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&q=80'
    ]
  },
  {
    id: 2,
    brand: 'Ferrari',
    model: '488 Pista',
    category: 'Sport',
    priceDay: 1890,
    priceWeekend: 4900,
    priceWeek: 11500,
    power: '720 ch',
    acceleration: '2.85 s',
    topSpeed: '340 km/h',
    engine: 'V8 3.9L Biturbo',
    transmission: '7-DCT F1',
    fuel: 'Essence',
    seats: 2,
    deposit: 20000,
    mileageIncluded: '250 km/jour',
    available: true,
    rating: 5.0,
    reviewCount: 31,
    description: "La Ferrari 488 Pista est la supercar V8 la plus puissante jamais produite par le Cheval Cabré. Son moteur biturbo de 3,9 litres délivre 720 chevaux, héritage direct de la F1. Elle incarne la synthèse parfaite entre technologie de pointe et émotions pures, offrant une expérience de conduite transcendante réservée aux initiés.",
    features: [
      'Système aérodynamique actif S-Duct',
      'Différentiel à glissement limité électronique',
      'Freins carbone-céramique CCM3',
      'Sièges coque carbone',
      'Volant F1 avec manettinos'
    ],
    image: 'https://images.unsplash.com/photo-1598606105252-3e70708b8a7b?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1598606105252-3e70708b8a7b?w=1200&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=80'
    ]
  },
  {
    id: 3,
    brand: 'Rolls-Royce',
    model: 'Ghost',
    category: 'Grand Luxe',
    priceDay: 2200,
    priceWeekend: 5800,
    priceWeek: 13000,
    power: '571 ch',
    acceleration: '4.8 s',
    topSpeed: '250 km/h',
    engine: 'V12 6.75L Biturbo',
    transmission: 'Auto 8 rap.',
    fuel: 'Essence',
    seats: 5,
    deposit: 30000,
    mileageIncluded: '400 km/jour',
    available: true,
    rating: 4.9,
    reviewCount: 28,
    description: "La Rolls-Royce Ghost incarne le luxe dans sa forme la plus pure et la plus silencieuse. Son architecture en aluminium espace-frame, associée à la suspension pneumatique à caméra, crée une sérénité de conduite incomparable. L'habitacle, hand-crafted par des artisans de Goodwood, est un sanctuaire de raffinement absolu.",
    features: [
      'Toit étoilé Starlight 1 340 fibres',
      'Système audio Bespoke 18 haut-parleurs',
      'Suspension Flagbearer à caméra',
      'Garniture cuir pleine fleur',
      'Carrosserie bichromie disponible'
    ],
    image: 'https://images.unsplash.com/photo-1696233016084-30c8345d85ff?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1696233016084-30c8345d85ff?w=1200&q=80'
    ]
  },
  {
    id: 4,
    brand: 'McLaren',
    model: '720S',
    category: 'Supercar',
    priceDay: 1650,
    priceWeekend: 4200,
    priceWeek: 9800,
    power: '720 ch',
    acceleration: '2.9 s',
    topSpeed: '341 km/h',
    engine: 'V8 4.0L Biturbo',
    transmission: '7-SSG',
    fuel: 'Essence',
    seats: 2,
    deposit: 18000,
    mileageIncluded: '300 km/jour',
    available: true,
    rating: 4.8,
    reviewCount: 22,
    description: "La McLaren 720S redéfinit ce qu'une supercar peut accomplir. Sa monocoque en carbone MonoCell II-T, son moteur M840T de 720 chevaux et son aérodynamique proactive créent une machine capable d'atteindre 200 km/h en 7,8 secondes tout en offrant un confort grand tourisme remarquable.",
    features: [
      'Monocoque carbone MonoCell II-T',
      'Suspension hydraulique interconnectée',
      'Vitres papillon sans montant',
      'Active Dynamics Panel',
      'Freins carbone-céramique'
    ],
    image: 'https://images.unsplash.com/photo-1689596323441-94fe62ac5f0c?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1689596323441-94fe62ac5f0c?w=1200&q=80'
    ]
  },
  {
    id: 5,
    brand: 'Porsche',
    model: '911 Turbo S',
    category: 'Sport',
    priceDay: 780,
    priceWeekend: 2100,
    priceWeek: 4900,
    power: '650 ch',
    acceleration: '2.7 s',
    topSpeed: '330 km/h',
    engine: 'Flat-6 3.8L Biturbo',
    transmission: 'PDK 8 rap.',
    fuel: 'Essence',
    seats: 4,
    deposit: 12000,
    mileageIncluded: '350 km/jour',
    available: true,
    rating: 4.9,
    reviewCount: 64,
    description: "La Porsche 911 Turbo S est l'icône absolue de la performance quotidienne. Son flat-six de 650 chevaux, couplé à la transmission PDK 8 rapports et à la traction intégrale Porsche Traction Management, lui permet d'abattre le 0 à 100 km/h en 2,7 secondes avec une régularité déconcertante.",
    features: [
      'Traction intégrale PTM',
      'Direction arrière intégrale',
      'Freins carbone-céramique PCCB',
      'Sport Chrono Package',
      'Pack SportDesign aérodynamique'
    ],
    image: 'https://images.unsplash.com/photo-1679478878845-af7294f28b27?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1679478878845-af7294f28b27?w=1200&q=80'
    ]
  },
  {
    id: 6,
    brand: 'Aston Martin',
    model: 'DB11',
    category: 'Grand Tourisme',
    priceDay: 1100,
    priceWeekend: 2800,
    priceWeek: 6500,
    power: '630 ch',
    acceleration: '3.7 s',
    topSpeed: '322 km/h',
    engine: 'V12 5.2L Biturbo',
    transmission: 'Auto 8 rap.',
    fuel: 'Essence',
    seats: 4,
    deposit: 15000,
    mileageIncluded: '350 km/jour',
    available: true,
    rating: 4.7,
    reviewCount: 19,
    description: "La DB11 est l'expression la plus accomplie du grand tourisme selon Aston Martin. Son V12 biturbo de 5,2 litres développant 630 chevaux propulse cette grande britannique avec une fluidité souveraine, tandis que son châssis en aluminium alu-composite garantit un équilibre parfait entre dynamisme et confort.",
    features: [
      'Moteur V12 biturbo 5.2L',
      'Aérodynamique AeroBlade',
      'Système de navigation avec écran 10\"',
      'Cuir Bridge of Weir artisanal',
      'Suspension adaptative'
    ],
    image: 'https://images.unsplash.com/photo-1766820874687-6f4d72fec59e?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1766820874687-6f4d72fec59e?w=1200&q=80'
    ]
  },
  {
    id: 7,
    brand: 'Bentley',
    model: 'Continental GT',
    category: 'Grand Tourisme',
    priceDay: 950,
    priceWeekend: 2500,
    priceWeek: 5800,
    power: '659 ch',
    acceleration: '3.6 s',
    topSpeed: '333 km/h',
    engine: 'W12 6.0L Biturbo',
    transmission: 'DCT 8 rap.',
    fuel: 'Essence',
    seats: 4,
    deposit: 14000,
    mileageIncluded: '400 km/jour',
    available: true,
    rating: 4.8,
    reviewCount: 35,
    description: "La Bentley Continental GT est la définition du grand tourisme britannique. Son moteur W12 de 6 litres, développé en interne, délivre 659 chevaux avec une discrétion olympienne. L'habitacle, couvert de 10,5 peaux de cuir et de 15 essences de bois rares, est l'œuvre d'artisans de Crewe.",
    features: [
      'Moteur W12 TSI 6.0L biturbo',
      'Transmission intégrale adaptative',
      'Suspension pneumatique 3 chambres',
      'Système audio Naim for Bentley',
      'Garniture 5x10 volants diamantés'
    ],
    image: 'https://images.unsplash.com/photo-1661683768522-2113b9ad82f9?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1661683768522-2113b9ad82f9?w=1200&q=80'
    ]
  },
  {
    id: 8,
    brand: 'Mercedes-AMG',
    model: 'G 63',
    category: 'SUV Prestige',
    priceDay: 650,
    priceWeekend: 1700,
    priceWeek: 3900,
    power: '585 ch',
    acceleration: '4.5 s',
    topSpeed: '240 km/h',
    engine: 'V8 4.0L Biturbo',
    transmission: 'AMG SPEEDSHIFT 9G',
    fuel: 'Essence',
    seats: 5,
    deposit: 10000,
    mileageIncluded: '500 km/jour',
    available: true,
    rating: 4.7,
    reviewCount: 89,
    description: "Le Mercedes-AMG G 63 est la légende qui ne vieillit pas. Construit à la main à Graz depuis 1979, le Classe G incarne une présence inégalée combinée à des performances de supercar. Son V8 biturbo AMG de 585 chevaux confère à ce carré iconique une brutalité contenue et addictive.",
    features: [
      'AMG V8 Biturbo 4.0L',
      '3 blocages de différentiel mécaniques',
      'Système audio Burmester surround',
      'AMG Ride Control+ suspension',
      'Calandre Panamericana AMG'
    ],
    image: 'https://images.unsplash.com/photo-1734036404704-ea9cd876f80c?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1734036404704-ea9cd876f80c?w=1200&q=80'
    ]
  },
  {
    id: 9,
    brand: 'Lamborghini',
    model: 'Urus',
    category: 'SUV Prestige',
    priceDay: 890,
    priceWeekend: 2300,
    priceWeek: 5300,
    power: '666 ch',
    acceleration: '3.6 s',
    topSpeed: '305 km/h',
    engine: 'V8 4.0L Biturbo',
    transmission: 'Auto 8 rap.',
    fuel: 'Essence',
    seats: 5,
    deposit: 12000,
    mileageIncluded: '450 km/jour',
    available: true,
    rating: 4.8,
    reviewCount: 55,
    description: "Le Lamborghini Urus est le Super SUV qui a redéfini une catégorie entière. Avec son V8 biturbo de 666 chevaux, il abat le 0 à 100 km/h en 3,6 secondes, soit moins de temps que bien des sportives. Il combine la praticité d'un SUV premium avec la puissance émotionnelle d'une Lamborghini.",
    features: [
      'Mode STRADA/SPORT/CORSA/NEVE/TERRA',
      'Suspension pneumatique active',
      'Freins carbone-céramique Akebono',
      'Système audio Bang & Olufsen 3D',
      'Toit panoramique électrique'
    ],
    image: 'https://images.unsplash.com/photo-1748189285388-c8852b6a7ed6?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1748189285388-c8852b6a7ed6?w=1200&q=80'
    ]
  },
  {
    id: 10,
    brand: 'Rolls-Royce',
    model: 'Cullinan',
    category: 'SUV Prestige',
    priceDay: 2500,
    priceWeekend: 6500,
    priceWeek: 15000,
    power: '571 ch',
    acceleration: '5.2 s',
    topSpeed: '250 km/h',
    engine: 'V12 6.75L Biturbo',
    transmission: 'Auto ZF 8',
    fuel: 'Essence',
    seats: 5,
    deposit: 35000,
    mileageIncluded: '500 km/jour',
    available: true,
    rating: 5.0,
    reviewCount: 18,
    description: "Le Rolls-Royce Cullinan est le SUV le plus luxueux jamais créé. Nommé d'après le plus grand diamant brut jamais découvert, il transporte ses passagers dans un silence et un confort absolus, peu importe le terrain. Son V12 de 6,75 litres glisse en silence, propulsant 2,7 tonnes avec une sérénité majestueuse.",
    features: [
      'Toit Starlight 1 600 fibres optiques',
      'Allotment individual rear seats',
      'Suspension self-leveling Magic Carpet',
      'Viewing Suite hayon panoramique',
      'Bespoke audio system'
    ],
    image: 'https://images.unsplash.com/photo-1728458602333-c0fdc3ece8a5?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1728458602333-c0fdc3ece8a5?w=1200&q=80'
    ]
  },
  {
    id: 11,
    brand: 'Ferrari',
    model: 'Roma',
    category: 'Grand Tourisme',
    priceDay: 1400,
    priceWeekend: 3600,
    priceWeek: 8400,
    power: '620 ch',
    acceleration: '3.4 s',
    topSpeed: '320 km/h',
    engine: 'V8 3.9L Biturbo',
    transmission: '8-DCT F8',
    fuel: 'Essence',
    seats: 4,
    deposit: 18000,
    mileageIncluded: '300 km/jour',
    available: false,
    rating: 4.9,
    reviewCount: 14,
    description: "La Ferrari Roma incarne la 'Nuova Dolce Vita' italienne — une vision moderne et intemporelle de l'élégance à grande vitesse. Son design néo-classique, inspiré de la dolce vita romaine des années 60, enveloppe une technologie de pointe. Son V8 biturbo de 620 chevaux offre une polyvalence exceptionnelle.",
    features: [
      'Design néo-classique Roma',
      'Transmission 8-DCT à double embrayage',
      'Virtual Short Wheelbase 2.0',
      'Side Slip Control 6.1',
      'Cockpit bi-plan bizonique'
    ],
    image: 'https://images.unsplash.com/photo-1645028875875-d3611dc96fe0?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1645028875875-d3611dc96fe0?w=1200&q=80'
    ]
  },
  {
    id: 12,
    brand: 'Bentley',
    model: 'Bentayga',
    category: 'SUV Prestige',
    priceDay: 750,
    priceWeekend: 2000,
    priceWeek: 4600,
    power: '542 ch',
    acceleration: '4.4 s',
    topSpeed: '290 km/h',
    engine: 'V8 4.0L Biturbo',
    transmission: 'Auto 8 rap.',
    fuel: 'Essence',
    seats: 5,
    deposit: 11000,
    mileageIncluded: '450 km/jour',
    available: true,
    rating: 4.7,
    reviewCount: 41,
    description: "Le Bentley Bentayga V8 est la définition du SUV ultra-luxe. Construit à la main à Crewe, il offre une alliance unique de performances pures, de capacités tout-terrain réelles et d'un luxe artisanal sans compromis. Son V8 de 542 chevaux garantit une conduite vivifiante enveloppée dans le raffinement Bentley.",
    features: [
      'V8 biturbo à désactivation cylindrée',
      'Suspension pneumatique 3 chambres',
      'Système audio Naim for Bentley',
      'Toit panoramique coulissant',
      'Garnitures bois et métal au choix'
    ],
    image: 'https://images.unsplash.com/photo-1643398014215-b74985989f5e?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1643398014215-b74985989f5e?w=1200&q=80'
    ]
  }
];

/* ── Helper Functions ── */

function getVehicle(id) {
  return VEHICLES.find(v => v.id === parseInt(id));
}

function formatPrice(n) {
  if (n === undefined || n === null) return '—';
  return n.toLocaleString('fr-FR').replace(/\s/g, '\u202f') + ' €';
}

function calcDays(from, to) {
  if (!from || !to) return 1;
  const d1 = new Date(from);
  const d2 = new Date(to);
  const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  return Math.max(diff, 1);
}
