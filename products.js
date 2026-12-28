// Data logo & kategori utama TACSHOP
const TACSHOP_LOGO = 'aset/Gemini_Generated_Image_548e101cde57df96.jpeg';

const CATEGORIES = [
  { id: 'gear', name: 'Gear & Apparel' },
  { id: 'blades', name: 'Blades & Tools' },
  { id: 'pistols', name: 'Pistols' },
  { id: 'rifles', name: 'Rifles' },
  { id: 'smg', name: 'SMG' },
  { id: 'sniper', name: 'Sniper & DMR' },
  { id: 'shotgun', name: 'Shotguns' },
  { id: 'ammo', name: 'Ammunition' }
];

// Format ringkas: [id, sku, name, category, image, priceIDR, shortSpec]
const RAW_PRODUCTS = [
  // Gear & Apparel (5)
  ['gear-01', 'TS-BP-035', 'Assault Backpack 35L OD', 'gear', 'aset/Gemini_Generated_Image_703d4845dfc36063.jpeg', 1450000, 'Cordura 1000D · Laser-cut MOLLE · Handle paracord'],
  ['gear-02', 'TS-BT-008', 'Combat Side-Zip Boots Tan', 'gear', 'aset/Gemini_Generated_Image_703d4845dfc36063 (1).jpeg', 1890000, 'Suede Coyote Tan · Resleting samping · Sol anti-slip'],
  ['gear-03', 'TS-PC-004', 'Modular Plate Carrier Vest', 'gear', 'aset/Gemini_Generated_Image_703d4845dfc36063 (2).jpeg', 2650000, 'Quick-release cummerbund · Triple mag & radio pouch'],
  ['gear-04', 'TS-JK-012', 'Softshell Hooded Jacket OD', 'gear', 'aset/Gemini_Generated_Image_703d4845dfc36063 (3).jpeg', 1290000, 'Windproof & water-repellent · Saku lengan velcro'],
  ['gear-05', 'TS-GL-021', 'Hard-Knuckle Carbon Gloves', 'gear', 'aset/Gemini_Generated_Image_703d4845dfc36063 (4).jpeg', 485000, 'Pelindung buku karbon · Telapak anti-slip bertekstur'],

  // Blades & Tools (5)
  ['blade-01', 'TS-KN-101', 'Recon Fixed-Blade Knife G10', 'blades', 'aset/Gemini_Generated_Image_192b0d132a9bddd8.jpeg', 920000, 'Full-tang matte black · Gagang G10 OD · Sarung Kydex'],
  ['blade-02', 'TS-AX-104', 'Breaching Tomahawk Axe Tan', 'blades', 'aset/Gemini_Generated_Image_192b0d132a9bddd8 (1).jpeg', 1380000, 'Kepala baja hitam + spike · Grip nylon tan · Kydex'],
  ['blade-03', 'TS-KF-108', 'Tactical Folding Knife Serrated', 'blades', 'aset/Gemini_Generated_Image_192b0d132a9bddd8 (2).jpeg', 560000, 'Bilah combo serrated · G10 camo · Pocket clip'],
  ['blade-04', 'TS-KK-112', 'Kukri Combat Machete OD', 'blades', 'aset/Gemini_Generated_Image_192b0d132a9bddd8 (3).jpeg', 1120000, 'Profil bilah lengkung Kukri · Gagang karet · Sarung nilon'],
  ['blade-05', 'TS-BT-119', 'Steel Telescopic Baton 21"', 'blades', 'aset/Gemini_Generated_Image_192b0d132a9bddd8 (4).jpeg', 640000, 'Baja hitam 3-segmen · Grip knurled · Pouch sabuk'],

  // Pistols (5)
  ['pst-01', 'TS-PS-201', 'G19 Tactical RMR + Light', 'pistols', 'aset/3757beb7-33b6-49e3-acd5-987be5429c2f.webp', 3450000, 'Red dot RMR · Senter rail · Threaded barrel + mag cadangan'],
  ['pst-02', 'TS-PS-202', 'Desert Compact FDE Two-Tone', 'pistols', 'aset/cc3726ce-d8ef-4346-9e6d-ef6d4b2eee31.webp', 2980000, 'Frame Coyote Tan · Slide hitam · Rail Picatinny'],
  ['pst-03', 'TS-PS-203', '1911 Operator G10 Rail', 'pistols', 'aset/8a5d236e-a702-4521-b624-5425454d33d2.webp', 3650000, 'Full metal hitam · Grip G10 Olive · Beavertail safety'],
  ['pst-04', 'TS-PS-204', 'Subcompact Optics-Ready', 'pistols', 'aset/41f49939-38f6-479b-9dcc-4e7c272f61bd.webp', 3150000, 'Dimensi ringkas · Optik red dot · Senter LED taktis'],
  ['pst-05', 'TS-PS-205', 'Desert Eagle .50 AE Black', 'pistols', 'aset/30004b74-1493-4b03-9fd0-b1cbeeef6437.webp', 4850000, 'Siluet magnum ikonik · Top rail Picatinny · Ported barrel'],

  // Rifles (5)
  ['rfl-01', 'TS-RF-301', 'AK-104 Tactical Modernized', 'rifles', 'aset/0877c9bb-d169-4715-ae52-721509c3a70c.webp', 6450000, 'Handguard quad-rail · Popor adjustable · Red dot + grip'],
  ['rfl-02', 'TS-RF-302', 'M4A1 CQB Block II', 'rifles', 'aset/947772f6-74c3-4e98-ba20-4d06c6e56754.webp', 6950000, 'Holographic sight · Flashlight + pressure pad · Foregrip'],
  ['rfl-03', 'TS-RF-303', 'SCAR-L Modular FDE', 'rifles', 'aset/4a536a98-abdf-41d7-b879-ab8c24851c0b.webp', 7850000, 'Flat Dark Earth · Folding stock · Magnifier + angled grip'],
  ['rfl-04', 'TS-RF-304', 'FAMAS F1 Bullpup', 'rifles', 'aset/6ac948eb-78a9-4999-8f25-a4b8522b34bf.webp', 5890000, 'Desain bullpup ikonik · Top rail Picatinny penuh'],
  ['rfl-05', 'TS-RF-305', 'Steyr AUG A1 Olive Drab', 'rifles', 'aset/065ef500-d300-4cb6-bf5a-b2827235e379.webp', 6350000, 'Bullpup OD Green · Scope terintegrasi · Mag transparan'],

  // SMG (5)
  ['smg-01', 'TS-SM-401', 'MP5A5 Tactical Navy', 'smg', 'aset/b2385b4b-1227-4990-8beb-afc5009f102f.webp', 5250000, 'Popor tarik · Micro red dot · Senter rail & grip'],
  ['smg-02', 'TS-SM-402', 'UMP-45 Folding Stock', 'smg', 'aset/fedf111f-7fe1-4624-990f-189d23117152.webp', 4950000, 'Bodi polimer ringan · Skeleton folding stock · Red dot'],
  ['smg-03', 'TS-SM-403', 'MP40 Classic Bakelite', 'smg', 'aset/e0d428c4-cbe2-4a90-b4e7-d71e540a84da.webp', 4650000, 'Finish baja klasik · Aksen bakelite cokelat · Popor lipat'],
  ['smg-04', 'TS-SM-404', 'M1A1 Thompson Classic', 'smg', 'aset/db89fb77-6164-4fbb-b925-cf79f932b0d7.webp', 5550000, 'Popor & foregrip kayu walnut · Magasin baja lurus'],
  ['smg-05', 'TS-SM-405', 'Vector CRB Gen II', 'smg', 'aset/8c0dfaa7-82a5-43c3-9536-74530bba8a10.webp', 6750000, 'Siluet futuristik · Holographic sight · Extended mag'],

  // Sniper & DMR (4)
  ['snp-01', 'TS-SN-501', 'AWM / L96A1 Olive Drab', 'sniper', 'aset/a5f1fa16-cae9-4c84-ab4b-7e8856e6f012.webp', 8950000, 'Chassis OD Green · Scope long-range · Bipod + monopod'],
  ['snp-02', 'TS-SN-502', 'M82A1 .50 BMG Anti-Materiel', 'sniper', 'aset/924eaadf-69b6-4a18-b27a-406526279a57.webp', 14500000, 'Muzzle brake besar · Carry handle · Heavy bipod & scope'],
  ['snp-03', 'TS-SN-503', 'M24 SWS Bolt-Action OD', 'sniper', 'aset/21196440-496b-4d04-ae5e-4f9d62df2fde.webp', 7450000, 'Popor olive bertekstur · Cheek riser · Scope & bipod'],
  ['snp-04', 'TS-SN-504', 'SVD Dragunov Wood', 'sniper', 'aset/9ca5207d-c9d1-48e4-8394-d73f6e17aa8c.webp', 8250000, 'Popor kayu skeleton · Cheek pad kulit · PSO-1 style scope'],

  // Shotguns (2)
  ['shg-01', 'TS-SG-601', 'M870 Breacher Tactical', 'shotgun', 'aset/75d6b6d2-f4d7-4da0-8ed6-ce277384db32.webp', 4250000, 'Heat shield · Popor shell-holder · Rail & saddle card'],
  ['shg-02', 'TS-SG-602', 'M4 Super 90 Semi-Auto', 'shotgun', 'aset/7b48f086-642f-45ef-b593-1085b4b04517.webp', 5650000, 'Receiver titanium grey · Red dot rail · 4 shell display'],

  // Ammunition (4)
  ['amo-01', 'TS-AM-901', 'TACSHOP 9mm Luger (50 Rds)', 'ammo', 'aset/9db4e569-3644-4dbe-95fa-2acbf69e0f40.webp', 320000, '50 Rounds · 115 Grain FMJ · Box eksklusif TACSHOP'],
  ['amo-02', 'TS-AM-450', 'TACSHOP .45 ACP (50 Rds)', 'ammo', 'aset/73fc15a8-07c0-45ab-9ffb-59b6b57c10d0.webp', 410000, '50 Rounds · 230 Grain FMJ · Auto Colt Pistol'],
  ['amo-03', 'TS-AM-556', 'TACSHOP 5.56x45mm NATO (20 Rds)', 'ammo', 'aset/82171482-3185-4d7d-a1f7-e9a1258be66b.webp', 390000, '20 Rounds · 55 Grain M193 FMJ Ball · Tactical Rifle'],
  ['amo-04', 'TS-AM-12G', 'TACSHOP 12 Gauge Buckshot (25 Rds)', 'ammo', 'aset/16bbe4b2-02b5-4802-9695-4be7aa37d85c.webp', 450000, '25 Shotshells · 00 Buckshot · 2-3/4 Inch · Tri-Color']
];

// Mengubah array ringkas menjadi array objek PRODUCTS
const PRODUCTS = RAW_PRODUCTS.map(([id, sku, name, category, image, priceIDR, shortSpec]) => ({
  id,
  sku,
  name,
  category,
  image,
  priceIDR,
  shortSpec
}));