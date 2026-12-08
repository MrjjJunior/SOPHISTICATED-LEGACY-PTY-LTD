import { Product } from '../types';

export const HERO_IMAGE_URL =
  '/src/assets/images/hero_electronics_showcase_1796724695033.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'legacybook-pro-16',
    sku: 'SL-CMP-1601',
    name: 'LegacyBook Pro 16" Workstation',
    category: 'Computers',
    price: 2199,
    stockStatus: 'In Stock',
    shortDesc: 'CNC-milled aluminum chassis, 14-core CPU, 120Hz Mini-LED display.',
    description:
      'Engineered for sustained studio, engineering, and software workloads. Features a vapor-chamber thermal architecture, calibrated 3456x2234 display, and three Thunderbolt ports.',
    imageUrl: '/src/assets/images/product_laptop_pro_1796724696349.jpg',
    variants: [
      { label: '16 GB RAM · 512 GB NVMe', priceDelta: 0 },
      { label: '32 GB RAM · 1 TB NVMe', priceDelta: 350 },
      { label: '64 GB RAM · 2 TB NVMe', priceDelta: 780 },
    ],
    specs: [
      { label: 'Processor', value: '14-Core Pro Silicon' },
      { label: 'Display', value: '16.2" 120Hz Reference' },
      { label: 'Battery Life', value: 'Up to 21 Hours' },
      { label: 'Connectivity', value: '3x USB-C / HDMI 2.1 / SD' },
    ],
    featured: true,
  },
  {
    id: 'studiocube-m4-desktop',
    sku: 'SL-CMP-2040',
    name: 'StudioCube Desktop & 4K Display Bundle',
    category: 'Computers',
    price: 1849,
    stockStatus: 'In Stock',
    shortDesc: 'Compact anodized graphite workstation paired with a 27" 4K IPS monitor.',
    description:
      'Whisper-quiet desk computing with dual-fan laminar airflow, front-facing USB-C I/O, and an anti-reflective 27-inch factory-calibrated 4K display.',
    imageUrl: '/src/assets/images/product_desktop_workstation_1796724696110.jpg',
    variants: [
      { label: '24 GB RAM · 1 TB SSD', priceDelta: 0 },
      { label: '48 GB RAM · 2 TB SSD', priceDelta: 420 },
    ],
    specs: [
      { label: 'Architecture', value: '12-Core Workstation CPU' },
      { label: 'Monitor', value: '27" 3840x2160 10-Bit IPS' },
      { label: 'Ethernet', value: '10GbE RJ45 + Wi-Fi 7' },
      { label: 'Noise Floor', value: '18 dBA Idle' },
    ],
    featured: true,
  },
  {
    id: 'ultrabook-air-14',
    sku: 'SL-CMP-1408',
    name: 'Legacy Aero 14" Ultrabook',
    category: 'Computers',
    price: 1349,
    stockStatus: 'In Stock',
    shortDesc: '1.18 kg magnesium-aluminum executive notebook with OLED display.',
    description:
      'Designed for high-mobility executives and consultants requiring full-day battery endurance, tactile scissor-switch keys, and hardware biometric security.',
    svgKey: 'ultrabook-14',
    variants: [
      { label: '16 GB RAM · 512 GB SSD', priceDelta: 0 },
      { label: '32 GB RAM · 1 TB SSD', priceDelta: 260 },
    ],
    specs: [
      { label: 'Weight', value: '1.18 kg' },
      { label: 'Display', value: '14.0" 2.8K OLED' },
      { label: 'Thickness', value: '12.4 mm' },
      { label: 'Charging', value: '65W USB-C PD' },
    ],
    featured: false,
  },
  {
    id: 'sovereign-16-titanium',
    sku: 'SL-PHN-9010',
    name: 'Sovereign Pro Titanium 5G',
    category: 'Phones',
    price: 1199,
    stockStatus: 'In Stock',
    shortDesc: 'Grade-5 brushed titanium frame, triple optical telephoto array, USB-C 10Gbps.',
    description:
      'Flagship communications device machined from Grade-5 titanium with sapphire crystal lens protection, 120Hz LTPO AMOLED panel, and multi-band global 5G.',
    imageUrl: '/src/assets/images/product_smartphone_titanium_1796724697355.jpg',
    variants: [
      { label: '256 GB · Natural Titanium', priceDelta: 0 },
      { label: '512 GB · Natural Titanium', priceDelta: 180 },
      { label: '1 TB · Natural Titanium', priceDelta: 380 },
    ],
    specs: [
      { label: 'Chassis', value: 'Grade-5 Titanium' },
      { label: 'Display', value: '6.7" 120Hz LTPO OLED' },
      { label: 'Camera', value: '50MP Main + 5x Periscope' },
      { label: 'Ingress Rating', value: 'IP68 Sealed' },
    ],
    featured: true,
  },
  {
    id: 'obsidian-s1-dock-edition',
    sku: 'SL-PHN-9025',
    name: 'Obsidian S1 Smartphone & Desk Dock',
    category: 'Phones',
    price: 949,
    stockStatus: 'In Stock',
    shortDesc: 'Matte ceramic-glass handset bundled with machined aluminum desktop dock.',
    description:
      'Seamless transition from mobile field work to desktop standby. Includes our solid anodized aluminum pogo-pin dock with pass-through 45W fast charging.',
    imageUrl: '/src/assets/images/product_smartphone_obsidian_1796724697279.jpg',
    variants: [
      { label: '256 GB · Matte Obsidian', priceDelta: 0 },
      { label: '512 GB · Matte Obsidian', priceDelta: 150 },
    ],
    specs: [
      { label: 'Finish', value: 'Bead-Blasted Ceramic Glass' },
      { label: 'Battery', value: '5100 mAh / 45W Wired' },
      { label: 'Included', value: 'CNC Aluminum Desk Dock' },
      { label: 'Security', value: 'Hardware Enclave + Dual SIM' },
    ],
    featured: true,
  },
  {
    id: 'horizon-compact-5g',
    sku: 'SL-PHN-8402',
    name: 'Horizon Compact 6.1" 5G Handset',
    category: 'Phones',
    price: 729,
    stockStatus: 'Low Stock',
    shortDesc: 'Pocket-sized anodized aluminum phone with dual eSIM and 2-day battery.',
    description:
      'Built for one-handed ergonomics without sacrificing flagship optics or battery density. Clean software profile with 5 years of guaranteed security updates.',
    svgKey: 'studio-phone-air',
    variants: [
      { label: '128 GB · Slate Silver', priceDelta: 0 },
      { label: '256 GB · Slate Silver', priceDelta: 100 },
    ],
    specs: [
      { label: 'Display', value: '6.1" 120Hz AMOLED' },
      { label: 'SIM Support', value: 'Nano-SIM + Dual eSIM' },
      { label: 'Weight', value: '168 g' },
      { label: 'Port', value: 'USB-C 3.2 Gen 2' },
    ],
    featured: false,
  },
  {
    id: 'thunderbolt-4-braided-cable',
    sku: 'SL-CBL-4001',
    name: 'Thunderbolt 4 Pro Braided Cable',
    category: 'Cables',
    price: 59,
    stockStatus: 'In Stock',
    shortDesc: '40Gbps data, 100W power delivery, dual 4K display output, CNC strain relief.',
    description:
      'High-density slate nylon weave shielding coaxial copper conductors for zero signal attenuation across 40Gbps transfers and single 8K or dual 4K displays.',
    imageUrl: '/src/assets/images/product_braided_cables_1796724697148.jpg',
    variants: [
      { label: '1.0 Meter · Slate Gray', priceDelta: 0 },
      { label: '2.0 Meter · Slate Gray', priceDelta: 20 },
    ],
    specs: [
      { label: 'Bandwidth', value: '40 Gbps Bi-Directional' },
      { label: 'Power Rating', value: '100W USB-PD 3.0' },
      { label: 'Video Output', value: 'Up to 8K 60Hz' },
      { label: 'Connectors', value: 'Knurled Aluminum USB-C' },
    ],
    featured: true,
  },
  {
    id: 'hdmi-21-8k-studio-lead',
    sku: 'SL-CBL-2108',
    name: 'Ultra-High-Speed HDMI 2.1 8K Cable',
    category: 'Cables',
    price: 45,
    stockStatus: 'In Stock',
    shortDesc: '48Gbps certified uncompressed 8K60 / 4K120 lead with gold-plated shells.',
    description:
      'Triple-shielded studio video interconnect engineered for reference monitors, workstations, and low-latency eARC audio pipelines.',
    svgKey: 'hdmi-8k-cable',
    variants: [
      { label: '1.5 Meter · Graphite Weave', priceDelta: 0 },
      { label: '3.0 Meter · Graphite Weave', priceDelta: 18 },
      { label: '5.0 Meter · Active Optical', priceDelta: 49 },
    ],
    specs: [
      { label: 'Standard', value: 'HDMI 2.1 Certified 48 Gbps' },
      { label: 'Refresh Rate', value: '4K @ 120Hz / 8K @ 60Hz' },
      { label: 'Audio', value: 'eARC Uncompressed Atmos' },
      { label: 'Jacket', value: 'Double-Braided Aramid' },
    ],
    featured: false,
  },
  {
    id: 'usb-c-240w-epd-cable',
    sku: 'SL-CBL-2400',
    name: '240W Extended Power USB-C Lead',
    category: 'Cables',
    price: 39,
    stockStatus: 'In Stock',
    shortDesc: 'E-Marker smart chip regulates up to 48V/5A fast charging for laptops & phones.',
    description:
      'Tested to 35,000 bend cycles with an integrated E-Marker chip that negotiates safe, cool power delivery from 15W phones up to 240W mobile workstations.',
    svgKey: 'gan-power-cable',
    variants: [
      { label: '1.5 Meter · Charcoal', priceDelta: 0 },
      { label: '2.5 Meter · Charcoal', priceDelta: 12 },
    ],
    specs: [
      { label: 'Max Output', value: '240W (48V / 5A EPR)' },
      { label: 'Safety IC', value: 'Certified E-Marker' },
      { label: 'Durability', value: '35,000+ Bend Rating' },
      { label: 'Compatibility', value: 'USB-C Laptops & Phones' },
    ],
    featured: false,
  },
];
