export const JADOO_OWNER_IMAGE = '/images/jadoo-owner.png';

export const MENU_CATEGORIES = [
  'ALL ITEMS',
  'INDIAN BRAND CHAI',
  'COSMIC PAN MASALA & PAAN',
  'ZERO-G SUTTA & BUN',
];

export const TAPRI_MENU_ITEMS = [
  {
    id: 'item-01',
    code: 'CHAI #01',
    name: 'Wagh Bakri Kadak Adrak Chai',
    hindiBadge: 'वाघ बकरी कड़क',
    category: 'INDIAN BRAND CHAI',
    starCoins: 5,
    tag: 'ASSAM ZERO-G',
    accent: '#FF9F1C',
    image: '/images/menu-waghbakri.png',
    description:
      'Strong Assam leaf brewed in lunar zero-gravity with crushed ginger & cardamom. Instant energy for 3-eyed aliens.',
  },
  {
    id: 'item-02',
    code: 'CHAI #02',
    name: 'Taj Mahal Royal Elaichi Cutting',
    hindiBadge: 'वाह उस्ताद',
    category: 'INDIAN BRAND CHAI',
    starCoins: 6,
    tag: 'FLOATING GLASS',
    accent: '#3B82F6',
    image: '/images/menu-cutting.png',
    description:
      'Wah Ustad! Served in floating glass cutting cups while watching Earth spin.',
  },
  {
    id: 'item-03',
    code: 'CHAI #03',
    name: 'Red Label Natural Care Masala Chai',
    hindiBadge: 'रेड लेबल मसाला',
    category: 'INDIAN BRAND CHAI',
    starCoins: 5,
    tag: 'TULSI IMMUNITY',
    accent: '#FF1E56',
    image: '/images/menu-redlabel.png',
    description:
      'Tulsi, mulethi & ginger immunity booster for Martians allergic to Moon dust.',
  },
  {
    id: 'item-04',
    code: 'MASALA #04',
    name: 'Vimal Cosmic Pan Masala ("Bolo Zubaan Alien")',
    hindiBadge: 'बोलो ज़ुबान एलियन',
    category: 'COSMIC PAN MASALA & PAAN',
    starCoins: 4,
    tag: 'KESAR BLEND',
    accent: '#FF9F1C',
    image: '/images/menu-vimal.png',
    description:
      'Saffron-blended kesar pan masala. Warning: Do NOT spit in zero gravity—keeps floating in orbit!',
  },
  {
    id: 'item-05',
    code: 'MASALA #05',
    name: 'Rajnigandha Silver Pearls & Pan Masala',
    hindiBadge: 'रजनीगंधा सिल्वर',
    category: 'COSMIC PAN MASALA & PAAN',
    starCoins: 6,
    tag: 'ZETA VIP CHOICE',
    accent: '#3B82F6',
    image: '/images/menu-rajnigandha.png',
    description:
      'Royal cardamom seeds coated in meteorite silver foil. Preferred by Zeta Reticuli VIPs.',
  },
  {
    id: 'item-06',
    code: 'MASALA #06',
    name: 'Kamla Pasand Galactic Pouch',
    hindiBadge: 'कमला पसंद अनोखा',
    category: 'COSMIC PAN MASALA & PAAN',
    starCoins: 4,
    tag: 'SATURN HIGHWAY',
    accent: '#B8FF00',
    image: '/images/menu-kamlapasand.png',
    description:
      "Anokha swad for intergalactic truckers driving past Saturn's rings.",
  },
  {
    id: 'item-07',
    code: 'PAAN #07',
    name: 'Baba Elaichi & Jadoo Special Meetha Paan',
    hindiBadge: 'बाबा इलायची स्पेशल',
    category: 'COSMIC PAN MASALA & PAAN',
    starCoins: 10,
    tag: 'DHOOP CHARGED',
    accent: '#FF1E56',
    image: '/images/menu-paan.png',
    ownerAvatar: JADOO_OWNER_IMAGE,
    description:
      'Hand-rolled betel leaf with solar-charged gulkand, Baba Elaichi, and glowing blue saunf.',
  },
  {
    id: 'item-08',
    code: 'SUTTA #08',
    name: 'Gold Flake Kings / Choti Advance (Zero-G Puff)',
    hindiBadge: 'शून्य-जी सुट्टा',
    category: 'ZERO-G SUTTA & BUN',
    starCoins: 8,
    tag: 'CRATER SMOKE RINGS',
    accent: '#B8FF00',
    image: '/images/menu-puff.png',
    description:
      'Glows neon-green in vacuum; blow smoke rings that drift across Crater 420.',
  },
];

export const ALIEN_REGULARS = [
  {
    id: 'zorgon-9',
    name: 'Zorgon-9',
    origin: 'Grey Alien from Zeta Reticuli',
    sectorTag: 'SECTOR ZR-09 // BIOMETRIC VERIFIED',
    favoriteOrder: 'Taj Mahal Cutting + Gold Flake Kings',
    quote:
      'Abduction shift ke baad sidha Jadoo ke thele pe aata hoon. Zero humans, pure silence, aur ek cutting chai saari thakan mita deta hai.',
    rating: 5,
    visits: '420 VISITS',
    accent: '#B8FF00',
    image: '/images/alien-zorgon.png',
    isCutout: false,
  },
  {
    id: 'pk-wrong-number',
    name: 'PK (Wrong Number)',
    origin: 'Transistor-Carrying Alien from Rajasthan Sector',
    sectorTag: 'PLANET UNKNOWN // REMOTE LOST',
    favoriteOrder: 'Taj Mahal Cutting Chai + Baba Elaichi',
    quote:
      "Dharti pe sab 'Wrong Number' laga rahe the, isliye remote dhoondhte-dhoondhte Jadoo bhai ke tapri pe aa gaya. Ek Taj Mahal cutting chai aur thoda sa Gulkand dimaag ki batti jala deta hai!",
    rating: 5,
    visits: '840 VISITS',
    accent: '#FF1E56',
    image: '/images/a2.png',
    isCutout: true,
  },
  {
    id: 'ab-de-villiers',
    name: 'AB de Villiers (Mr. 360°)',
    origin: 'Confirmed Alien Batter (Not From Earth)',
    sectorTag: 'PLANET 360° // RCB GALAXY SECTOR',
    favoriteOrder: 'Wagh Bakri Kadak Chai + Rajnigandha Silver',
    quote:
      "Earth bowlers always said I wasn't human—they were right! Match ke baad seedha Moon pe aake Jadoo bhai ki adrak chai aur Rajnigandha ke saath 360° view enjoy karta hoon.",
    rating: 5,
    visits: '360 VISITS',
    accent: '#3B82F6',
    image: '/images/a3.png',
    isCutout: true,
  },
];

export const CASSETTE_TRACKS = [
  {
    id: 'track-01',
    side: 'SIDE A // 01',
    title: "01. Koi Mil Gaya — Jadoo's Moonlight Theme (90s Retro Mix)",
    artist: 'Crater FM 90.4 House Tape',
    durationLabel: '03:29',
    localSrc: '/songs/track1.mp3',
    streamUrl:
      'https://archive.org/download/jamendo-522599/01-2035168-SoundForYou-Chill%20Lofi%20Background.mp3',
  },
  {
    id: 'track-02',
    side: 'SIDE A // 02',
    title: '02. Pehla Nasha — Zero-Gravity Cassette Edit',
    artist: 'Udit Orbit & Sadhana Saturn-9',
    durationLabel: '03:20',
    localSrc: '/songs/track2.mp3',
    streamUrl:
      'https://archive.org/download/jamendo-524787/01-2039466-STOCK%20ELITE%20MUSIC-Chillout%20Guitar%20Lo-Fi%20Mood.mp3',
  },
  {
    id: 'track-03',
    side: 'SIDE B // 03',
    title: '03. Tip Tip Barsa Paani — Crater Monsoon Lo-Fi',
    artist: 'Alka Lunar & Viju Space Synth',
    durationLabel: '03:36',
    localSrc: '/songs/track3.mp3',
    streamUrl:
      'https://archive.org/download/jamendo-547514/01-2129745-ill%20effects-Frost.mp3',
  },
  {
    id: 'track-04',
    side: 'SIDE B // 04',
    title: '04. Chura Ke Dil Mera — Saturn Orbit FM',
    artist: 'Kumar Sanu Starship Tapes',
    durationLabel: '05:27',
    localSrc: '/songs/track4.mp3',
    streamUrl: 'https://archive.org/download/jamendo-043876/01.mp3',
  },
];

export const TAPRI_RULES = [
  {
    id: 'RULE 01',
    hindiStamp: 'इंसान वर्जित हैं',
    title: 'STRICTLY NO HUMANS',
    body: 'Earthlings will be teleported back to Kasauli immediately.',
    accent: '#FF1E56',
  },
  {
    id: 'RULE 02',
    hindiStamp: 'थूकना मना है',
    title: 'VIMAL / PAAN THOOKNA MANA HAI',
    body: 'Zero gravity mein peek wapas aapke hi space-suit pe chipkegi.',
    accent: '#FF9F1C',
  },
  {
    id: 'RULE 03',
    hindiStamp: 'उधार बंद है',
    title: 'UDHAAR BAND HAI',
    body: 'Chahe aap Andromeda ke raja kyun na ho.',
    accent: '#B8FF00',
  },
];

export const ALIEN_SPECIES = [
  'Grey Alien',
  'Xenomorph',
  'Martian',
  'Reptilian',
  'Human',
];
