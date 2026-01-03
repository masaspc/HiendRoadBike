import { Frame } from '@/types';

export const frames: Frame[] = [
  // Colnago - UAE Team Emirates
  {
    id: 'colnago-v4rs',
    brand: 'Colnago',
    model: 'V4Rs',
    team: 'UAE Team Emirates',
    sizes: ['42', '45', '48', '50', '52', '54', '56', '58', '60'],
    colors: [
      { id: 'pjwh', name: 'PJWH White', nameJa: 'PJWHホワイト', hex: '#FFFFFF' },
      { id: 'pjrd', name: 'PJRD Red', nameJa: 'PJRDレッド', hex: '#C41E3A' },
      { id: 'pjbk', name: 'PJBK Black', nameJa: 'PJBKブラック', hex: '#1A1A1A' },
    ],
    weight: 790,
    price: 880000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'colnago-y1rs',
    brand: 'Colnago',
    model: 'Y1Rs',
    team: 'UAE Team Emirates',
    sizes: ['45', '48', '50', '52', '54', '56', '58'],
    colors: [
      { id: 'mkwh', name: 'MKWH White', nameJa: 'MKWHホワイト', hex: '#F5F5F5' },
      { id: 'mkbk', name: 'MKBK Black', nameJa: 'MKBKブラック', hex: '#0A0A0A' },
    ],
    weight: 860,
    price: 720000,
    brakeType: 'disc',
    year: 2024,
  },

  // Specialized - Soudal Quick-Step / Red Bull BORA
  {
    id: 'specialized-tarmac-sl8',
    brand: 'Specialized',
    model: 'S-Works Tarmac SL8',
    team: 'Soudal Quick-Step / Red Bull BORA',
    sizes: ['44', '49', '52', '54', '56', '58', '61'],
    colors: [
      { id: 'gloss-blue', name: 'Gloss Metallic Blue', nameJa: 'グロスメタリックブルー', hex: '#1E3A5F' },
      { id: 'satin-red', name: 'Satin Red', nameJa: 'サテンレッド', hex: '#8B0000' },
      { id: 'gloss-black', name: 'Gloss Black', nameJa: 'グロスブラック', hex: '#0D0D0D' },
    ],
    weight: 720,
    price: 990000,
    brakeType: 'disc',
    year: 2024,
  },

  // Pinarello - INEOS Grenadiers
  {
    id: 'pinarello-dogma-f',
    brand: 'Pinarello',
    model: 'Dogma F',
    team: 'INEOS Grenadiers',
    sizes: ['43', '46.5', '50', '51.5', '53', '54', '55', '56', '57.5', '59.5', '62'],
    colors: [
      { id: 'razor-red', name: 'Razor Red', nameJa: 'レイザーレッド', hex: '#CC0000' },
      { id: 'plutonium-grey', name: 'Plutonium Grey', nameJa: 'プルトニウムグレー', hex: '#4A4A4A' },
      { id: 'xolar-gold', name: 'Xolar Gold', nameJa: 'エクソーラーゴールド', hex: '#DAA520' },
    ],
    weight: 765,
    price: 880000,
    brakeType: 'disc',
    year: 2024,
  },

  // Canyon - Alpecin-Deceuninck / Movistar
  {
    id: 'canyon-aeroad-cfr',
    brand: 'Canyon',
    model: 'Aeroad CFR',
    team: 'Alpecin-Deceuninck',
    sizes: ['2XS', 'XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { id: 'stealth', name: 'Stealth', nameJa: 'ステルス', hex: '#1C1C1C' },
      { id: 'lime', name: 'Flash Lime', nameJa: 'フラッシュライム', hex: '#CCFF00' },
    ],
    weight: 820,
    price: 649000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'canyon-ultimate-cfr',
    brand: 'Canyon',
    model: 'Ultimate CFR',
    team: 'Movistar',
    sizes: ['2XS', 'XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { id: 'navy', name: 'Deep Navy', nameJa: 'ディープネイビー', hex: '#000080' },
      { id: 'white', name: 'Glacier White', nameJa: 'グレイシャーホワイト', hex: '#F0F0F0' },
    ],
    weight: 730,
    price: 599000,
    brakeType: 'disc',
    year: 2024,
  },

  // Cervélo - Visma-Lease a Bike
  {
    id: 'cervelo-r5',
    brand: 'Cervélo',
    model: 'R5',
    team: 'Visma-Lease a Bike',
    sizes: ['48', '51', '54', '56', '58', '61'],
    colors: [
      { id: 'team', name: 'Team Visma Edition', nameJa: 'チームビスマエディション', hex: '#FFD700' },
      { id: 'carbon', name: 'Carbon Black', nameJa: 'カーボンブラック', hex: '#2F2F2F' },
    ],
    weight: 760,
    price: 720000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'cervelo-s5',
    brand: 'Cervélo',
    model: 'S5',
    team: 'Visma-Lease a Bike',
    sizes: ['48', '51', '54', '56', '58', '61'],
    colors: [
      { id: 'team', name: 'Team Visma Edition', nameJa: 'チームビスマエディション', hex: '#FFD700' },
      { id: 'black', name: 'Gloss Black', nameJa: 'グロスブラック', hex: '#1A1A1A' },
    ],
    weight: 890,
    price: 780000,
    brakeType: 'disc',
    year: 2024,
  },

  // Trek - Lidl-Trek
  {
    id: 'trek-madone-slr',
    brand: 'Trek',
    model: 'Madone SLR',
    team: 'Lidl-Trek',
    sizes: ['47', '50', '52', '54', '56', '58', '60', '62'],
    colors: [
      { id: 'icon-red', name: 'Icon Red', nameJa: 'アイコンレッド', hex: '#DC143C' },
      { id: 'trek-black', name: 'Trek Black', nameJa: 'トレックブラック', hex: '#141414' },
    ],
    weight: 860,
    price: 880000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'trek-emonda-slr',
    brand: 'Trek',
    model: 'Émonda SLR',
    team: 'Lidl-Trek',
    sizes: ['47', '50', '52', '54', '56', '58', '60', '62'],
    colors: [
      { id: 'viper-red', name: 'Viper Red', nameJa: 'バイパーレッド', hex: '#B22222' },
      { id: 'lithium', name: 'Lithium Grey', nameJa: 'リチウムグレー', hex: '#A9A9A9' },
    ],
    weight: 690,
    price: 920000,
    brakeType: 'disc',
    year: 2024,
  },

  // Bianchi - Arkéa-B&B Hotels
  {
    id: 'bianchi-oltre-rc',
    brand: 'Bianchi',
    model: 'Oltre RC',
    team: 'Arkéa-B&B Hotels',
    sizes: ['47', '50', '53', '55', '57', '59', '61'],
    colors: [
      { id: 'celeste', name: 'Celeste', nameJa: 'チェレステ', hex: '#00C8B4' },
      { id: 'black', name: 'Black', nameJa: 'ブラック', hex: '#1A1A1A' },
    ],
    weight: 850,
    price: 750000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'bianchi-specialissima-rc',
    brand: 'Bianchi',
    model: 'Specialissima RC',
    team: 'Arkéa-B&B Hotels',
    sizes: ['47', '50', '53', '55', '57', '59', '61'],
    colors: [
      { id: 'celeste', name: 'Celeste', nameJa: 'チェレステ', hex: '#00C8B4' },
    ],
    weight: 730,
    price: 680000,
    brakeType: 'disc',
    year: 2024,
  },

  // Giant - Jayco-AlUla
  {
    id: 'giant-tcr-advanced-sl',
    brand: 'Giant',
    model: 'TCR Advanced SL',
    team: 'Jayco-AlUla',
    sizes: ['XS', 'S', 'M', 'M/L', 'L', 'XL'],
    colors: [
      { id: 'stardust', name: 'Stardust', nameJa: 'スターダスト', hex: '#C0C0C0' },
      { id: 'carbon', name: 'Raw Carbon', nameJa: 'ローカーボン', hex: '#3D3D3D' },
    ],
    weight: 730,
    price: 550000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'giant-propel-advanced-sl',
    brand: 'Giant',
    model: 'Propel Advanced SL',
    team: 'Jayco-AlUla',
    sizes: ['XS', 'S', 'M', 'M/L', 'L', 'XL'],
    colors: [
      { id: 'stardust', name: 'Stardust', nameJa: 'スターダスト', hex: '#C0C0C0' },
    ],
    weight: 810,
    price: 600000,
    brakeType: 'disc',
    year: 2024,
  },

  // Scott - DSM-Firmenich PostNL
  {
    id: 'scott-foil-rc',
    brand: 'Scott',
    model: 'Foil RC',
    team: 'DSM-Firmenich PostNL',
    sizes: ['47', '49', '52', '54', '56', '58', '61'],
    colors: [
      { id: 'black-stellar', name: 'Black Stellar', nameJa: 'ブラックステラー', hex: '#0D0D0D' },
      { id: 'team', name: 'Team DSM Edition', nameJa: 'チームDSMエディション', hex: '#FF6B35' },
    ],
    weight: 870,
    price: 750000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'scott-addict-rc',
    brand: 'Scott',
    model: 'Addict RC',
    team: 'DSM-Firmenich PostNL',
    sizes: ['47', '49', '52', '54', '56', '58', '61'],
    colors: [
      { id: 'plasma', name: 'Plasma Purple', nameJa: 'プラズマパープル', hex: '#8B008B' },
      { id: 'carbon', name: 'Carbon Onyx', nameJa: 'カーボンオニキス', hex: '#2D2D2D' },
    ],
    weight: 690,
    price: 780000,
    brakeType: 'disc',
    year: 2024,
  },

  // Cannondale - EF Education-EasyPost
  {
    id: 'cannondale-supersix-evo-lab71',
    brand: 'Cannondale',
    model: 'SuperSix EVO LAB71',
    team: 'EF Education-EasyPost',
    sizes: ['44', '48', '51', '54', '56', '58', '60', '62'],
    colors: [
      { id: 'pink', name: 'EF Pink', nameJa: 'EFピンク', hex: '#FF69B4' },
      { id: 'raw-carbon', name: 'Raw Carbon', nameJa: 'ローカーボン', hex: '#3C3C3C' },
    ],
    weight: 720,
    price: 880000,
    brakeType: 'disc',
    year: 2024,
  },

  // Merida - Bahrain Victorious
  {
    id: 'merida-scultura',
    brand: 'Merida',
    model: 'Scultura',
    team: 'Bahrain Victorious',
    sizes: ['44', '47', '50', '52', '54', '56', '59'],
    colors: [
      { id: 'team-red', name: 'Team Red', nameJa: 'チームレッド', hex: '#CD5C5C' },
      { id: 'carbon', name: 'Carbon Black', nameJa: 'カーボンブラック', hex: '#2A2A2A' },
    ],
    weight: 730,
    price: 550000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'merida-reacto',
    brand: 'Merida',
    model: 'Reacto',
    team: 'Bahrain Victorious',
    sizes: ['44', '47', '50', '52', '54', '56', '59'],
    colors: [
      { id: 'team-red', name: 'Team Red', nameJa: 'チームレッド', hex: '#CD5C5C' },
    ],
    weight: 820,
    price: 580000,
    brakeType: 'disc',
    year: 2024,
  },

  // Wilier - Groupama-FDJ
  {
    id: 'wilier-filante-slr',
    brand: 'Wilier',
    model: 'Filante SLR',
    team: 'Groupama-FDJ',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'fdj-blue', name: 'FDJ Blue', nameJa: 'FDJブルー', hex: '#0066CC' },
      { id: 'iride', name: 'Iridescent', nameJa: 'イリデッセント', hex: '#E0E0E0' },
    ],
    weight: 850,
    price: 680000,
    brakeType: 'disc',
    year: 2024,
  },
  {
    id: 'wilier-zero-slr',
    brand: 'Wilier',
    model: 'Zero SLR',
    team: 'Groupama-FDJ',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'raw', name: 'Raw Carbon', nameJa: 'ローカーボン', hex: '#404040' },
    ],
    weight: 720,
    price: 650000,
    brakeType: 'disc',
    year: 2024,
  },

  // Look - Cofidis
  {
    id: 'look-795-blade-rs',
    brand: 'Look',
    model: '795 Blade RS',
    team: 'Cofidis',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'cofidis-red', name: 'Cofidis Red', nameJa: 'コフィディスレッド', hex: '#E30613' },
      { id: 'proteam', name: 'Pro Team Black', nameJa: 'プロチームブラック', hex: '#1A1A1A' },
    ],
    weight: 780,
    price: 620000,
    brakeType: 'disc',
    year: 2024,
  },

  // Cube - Intermarché-Wanty
  {
    id: 'cube-litening-aero',
    brand: 'Cube',
    model: 'Litening Aero C:68X',
    team: 'Intermarché-Wanty',
    sizes: ['50', '53', '56', '58', '60', '62'],
    colors: [
      { id: 'team-black', name: 'Team Black', nameJa: 'チームブラック', hex: '#1F1F1F' },
      { id: 'flashwhite', name: 'Flashwhite', nameJa: 'フラッシュホワイト', hex: '#F8F8F8' },
    ],
    weight: 820,
    price: 480000,
    brakeType: 'disc',
    year: 2024,
  },

  // Factor - Israel-Premier Tech
  {
    id: 'factor-ostro-vam',
    brand: 'Factor',
    model: 'Ostro VAM',
    team: 'Israel-Premier Tech',
    sizes: ['46', '49', '52', '54', '56', '58', '61'],
    colors: [
      { id: 'ipt-blue', name: 'IPT Blue', nameJa: 'IPTブルー', hex: '#003366' },
      { id: 'naked', name: 'Naked Carbon', nameJa: 'ネイキッドカーボン', hex: '#3B3B3B' },
    ],
    weight: 760,
    price: 720000,
    brakeType: 'disc',
    year: 2024,
  },

  // ENVE - TotalEnergies
  {
    id: 'enve-melee',
    brand: 'ENVE',
    model: 'Melee',
    team: 'TotalEnergies',
    sizes: ['50', '52', '54', '56', '58', '60'],
    colors: [
      { id: 'total-white', name: 'TotalEnergies White', nameJa: 'トタルエナジーズホワイト', hex: '#FFFFFF' },
      { id: 'raw', name: 'Raw Carbon', nameJa: 'ローカーボン', hex: '#2D2D2D' },
    ],
    weight: 780,
    price: 880000,
    brakeType: 'disc',
    year: 2024,
  },

  // BMC - Tudor Pro Cycling
  {
    id: 'bmc-teammachine-slr',
    brand: 'BMC',
    model: 'Teammachine SLR',
    team: 'Tudor Pro Cycling',
    sizes: ['47', '51', '54', '56', '58', '61'],
    colors: [
      { id: 'tudor-red', name: 'Tudor Red', nameJa: 'チューダーレッド', hex: '#8B0000' },
      { id: 'carbon', name: 'Carbon Raw', nameJa: 'カーボンロー', hex: '#323232' },
    ],
    weight: 750,
    price: 720000,
    brakeType: 'disc',
    year: 2024,
  },

  // Ridley - Uno-X Mobility
  {
    id: 'ridley-noah-fast',
    brand: 'Ridley',
    model: 'Noah Fast',
    team: 'Uno-X Mobility',
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'uno-x', name: 'Uno-X Orange', nameJa: 'Uno-Xオレンジ', hex: '#FF6600' },
      { id: 'fast-black', name: 'Fast Black', nameJa: 'ファストブラック', hex: '#0F0F0F' },
    ],
    weight: 830,
    price: 550000,
    brakeType: 'disc',
    year: 2024,
  },

  // Lapierre - Team Picnic PostNL
  {
    id: 'lapierre-xelius-drs',
    brand: 'Lapierre',
    model: 'Xelius DRS',
    team: 'Team Picnic PostNL',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'orange', name: 'PostNL Orange', nameJa: 'PostNLオレンジ', hex: '#FF6600' },
      { id: 'ultimate-black', name: 'Ultimate Black', nameJa: 'アルティメットブラック', hex: '#171717' },
    ],
    weight: 760,
    price: 520000,
    brakeType: 'disc',
    year: 2024,
  },
];
