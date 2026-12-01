export const BUSINESS_INFO = {
  name: 'Avyan Fire Solutions',
  tagline: 'Complete Fire Safety, Surveillance & Access Control',
  owner: 'N. Anand Rao',
  phones: ['+91 9164241890', '+91 9845440299'],
  whatsapp: '+91 9164241890',
  whatsappLink: 'https://wa.me/919164241890?text=Hello%20Avyan%20Fire%20Solutions%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.',
  email: 'avyansolutions06@gmail.com',
  address: {
    line1: 'No. 16, K.No. 278/2, 4th Cross,',
    line2: 'Banshankari Layout, Bhattrahalli,',
    line3: 'K.R. Puram, Bengaluru - 560 049.',
    full: 'No. 16, K.No. 278/2, 4th Cross, Banshankari Layout, Bhattrahalli, K.R. Puram, Bengaluru - 560 049.',
  },
};

export const SERVICES = [
  {
    id: 'fire-alarm',
    title: 'Installation of Fire Alarm System',
    shortTitle: 'Fire Alarm Systems',
    category: 'Fire Safety',
    icon: 'BellRing',
    image: '/images/Services/Installation of Fire Alarm System/Installation of Fire Alarm System 1.png',
    images: [
      '/images/Services/Installation of Fire Alarm System/Installation of Fire Alarm System 1.png',
      '/images/Services/Installation of Fire Alarm System/Installation of Fire Alarm System 2.png',
    ],
    summary:
      'Early-detection conventional and addressable fire alarm systems engineered to alert occupants and trigger rapid emergency response.',
    details:
      'We design loop-powered addressable and zone-based conventional panels integrated with smoke, heat, and beam detectors, ensuring zero blind spots and instant floor-wise fault pinpointing.',
    idealFor: 'Apartments, IT Parks, Offices, Hospitals & Schools',
    compliance: 'IS 2189 / NBC Part IV',
    features: [
      'Addressable & conventional control panels',
      'Smoke, heat & multi-sensor detectors',
      'Manual call points & high-decibel hooters',
      'IS / NBC compliant wiring & commissioning',
    ],
  },
  {
    id: 'sprinkler-hydrant',
    title: 'Installation of Sprinkler & Hydrant Systems',
    shortTitle: 'Sprinkler & Hydrant Systems',
    category: 'Fire Safety',
    icon: 'Droplets',
    image: '/images/Services/Installation of Sprinkler & Hydrant Systems/Installation of Sprinkler & Hydrant Systems 1.webp',
    images: [
      '/images/Services/Installation of Sprinkler & Hydrant Systems/Installation of Sprinkler & Hydrant Systems 1.webp',
      '/images/Services/Installation of Sprinkler & Hydrant Systems/Installation of Sprinkler & Hydrant Systems 2.webp',
    ],
    summary:
      'High-pressure wet riser, yard hydrant, and automatic sprinkler networks designed for commercial, industrial, and residential complexes.',
    details:
      'Complete turnkey piping, landing valves, hose reels, and automated fire pump rooms (main, jockey & diesel) pressure-tested for reliable high-flow suppression during emergencies.',
    idealFor: 'Factories, Warehouses, Malls & High-Rise Buildings',
    compliance: 'IS 3844 / IS 15105',
    features: [
      'Automatic pendant & upright sprinkler grids',
      'Internal & external fire hydrant valves',
      'Jockey, main & diesel fire pump rooms',
      'Hydro-testing & pressure-certified piping',
    ],
  },
  {
    id: 'fire-extinguisher',
    title: 'Supply of Fire Extinguisher',
    shortTitle: 'Fire Extinguishers',
    category: 'Fire Safety',
    icon: 'Flame',
    image: '/images/Services/Supply of Fire Extinguisher/Supply of Fire Extinguisher 1.webp',
    images: [
      '/images/Services/Supply of Fire Extinguisher/Supply of Fire Extinguisher 1.webp',
      '/images/Services/Supply of Fire Extinguisher/Supply of Fire Extinguisher 2.webp',
    ],
    summary:
      'ISI-marked portable and wheeled fire extinguishers supplied, mounted, and refilled for Class A, B, C, and electrical fire hazards.',
    details:
      'We assess your floor plan to place the exact extinguisher type (ABC, CO2, Foam, or Clean Agent) at compliant travel distances, complete with wall brackets, signage, and refilling.',
    idealFor: 'Shops, Offices, Kitchens, Server Rooms & Parking',
    compliance: 'IS 15683 ISI-Marked',
    features: [
      'ABC dry powder, CO2 & foam extinguishers',
      'Clean agent & kitchen wet-chemical units',
      'Wall-mounting brackets & safety signage',
      'Periodic refilling & pressure gauge checks',
    ],
  },
  {
    id: 'cctv',
    title: 'Installation of CCTV',
    shortTitle: 'CCTV Surveillance',
    category: 'Security',
    icon: 'Camera',
    image: '/images/Services/Installation of CCTV/Installation of CCTV 1.webp',
    images: [
      '/images/Services/Installation of CCTV/Installation of CCTV 1.webp',
      '/images/Services/Installation of CCTV/Installation of CCTV 2.webp',
    ],
    summary:
      'High-definition IP and analog surveillance systems with night vision, motion alerts, and remote mobile viewing for 24/7 protection.',
    details:
      'End-to-end camera placement, PoE/coaxial structured cabling, NVR/DVR storage sizing, and smartphone app setup so you can monitor your premises live from anywhere.',
    idealFor: 'Homes, Retail Stores, Warehouses & Gated Communities',
    compliance: 'HD / 4K IP & Night Vision',
    features: [
      'HD & 4K IP dome, bullet & PTZ cameras',
      'NVR / DVR recording with cloud/local backup',
      'Remote smartphone & desktop monitoring',
      'Structured cabling & weatherproof housing',
    ],
  },
  {
    id: 'amc',
    title: 'Annual Maintenance for All Above',
    shortTitle: 'Annual Maintenance (AMC)',
    category: 'Maintenance',
    icon: 'Wrench',
    image: '/images/Services/Annual Maintenance for all above/Annual Maintenance for all above 1.webp',
    images: [
      '/images/Services/Annual Maintenance for all above/Annual Maintenance for all above 1.webp',
      '/images/Services/Annual Maintenance for all above/Annual Maintenance for all above 2.webp',
    ],
    summary:
      'Comprehensive preventive maintenance contracts ensuring your fire safety, CCTV, and biometric systems remain 100% operational year-round.',
    details:
      'Scheduled monthly/quarterly visits covering pump-room trials, detector cleaning, extinguisher pressure checks, battery backups, and official inspection logs for fire NOC renewals.',
    idealFor: 'All Commercial, Industrial & Residential Societies',
    compliance: 'NOC & Audit Ready',
    features: [
      'Scheduled quarterly & monthly inspections',
      'Priority emergency breakdown support',
      'Extinguisher refilling & sensor calibration',
      'Compliance logs & readiness certification',
    ],
  },
  {
    id: 'biometric',
    title: 'Biometric Installation',
    shortTitle: 'Biometric Access Control',
    category: 'Security',
    icon: 'Fingerprint',
    image: '/images/Services/Biometric Installation/Biometric Installation 1.webp',
    images: [
      '/images/Services/Biometric Installation/Biometric Installation 1.webp',
      '/images/Services/Biometric Installation/Biometric Installation 2.webp',
    ],
    summary:
      'Smart fingerprint, facial recognition, and RFID access control systems for secure entry management and automated attendance tracking.',
    details:
      'Seamless installation of biometric terminals, electromagnetic door locks, and attendance software integration to restrict unauthorized entry and automate staff shift logs.',
    idealFor: 'Corporate Offices, Factories, Clinics & Hostels',
    compliance: 'Multi-Door & Payroll Sync',
    features: [
      'Fingerprint, face & RFID card terminals',
      'Electromagnetic & boom-barrier integration',
      'Time-attendance & payroll software sync',
      'Multi-door access permissions & audit logs',
    ],
  },
];
