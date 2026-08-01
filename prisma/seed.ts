import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { name: "Agriculture & Food", slug: "agriculture-food", icon: "Wheat", description: "Crops, grains, fresh produce, processed foods and beverages from farms around the world." },
  { name: "Apparel & Textiles", slug: "apparel-textiles", icon: "Shirt", description: "Garments, fabrics, yarn, garments accessories and textile machinery." },
  { name: "Automobiles & Parts", slug: "automobiles-parts", icon: "Car", description: "Cars, motorcycles, vehicles parts, tires and automotive accessories." },
  { name: "Beauty & Personal Care", slug: "beauty-personal-care", icon: "Sparkles", description: "Cosmetics, skincare, haircare, perfumes and personal hygiene products." },
  { name: "Building & Construction", slug: "building-construction", icon: "Building2", description: "Construction materials, hardware, tools and architectural products." },
  { name: "Chemicals", slug: "chemicals", icon: "FlaskConical", description: "Industrial chemicals, reagents, polymers and specialty compounds." },
  { name: "Consumer Electronics", slug: "consumer-electronics", icon: "Smartphone", description: "Phones, computers, home appliances, audio video and accessories." },
  { name: "Electrical Equipment", slug: "electrical-equipment", icon: "Zap", description: "Cables, switches, lighting, solar and electrical supplies." },
  { name: "Energy & Environment", slug: "energy-environment", icon: "Sun", description: "Renewable energy, solar panels, batteries and environmental tech." },
  { name: "Furniture", slug: "furniture", icon: "Armchair", description: "Home, office and commercial furniture across every material." },
  { name: "Gifts & Crafts", slug: "gifts-crafts", icon: "Gift", description: "Handicrafts, souvenirs, decorative items and gift products." },
  { name: "Health & Medical", slug: "health-medical", icon: "HeartPulse", description: "Medical devices, equipment, supplies and pharmaceutical products." },
  { name: "Home & Garden", slug: "home-garden", icon: "Home", description: "Home decor, kitchenware, tools, gardening and outdoor living." },
  { name: "Industrial Machinery", slug: "industrial-machinery", icon: "Cog", description: "Machines, tools, equipment and production lines." },
  { name: "Lighting", slug: "lighting", icon: "Lightbulb", description: "LED, decorative, industrial and smart lighting solutions." },
  { name: "Luggage & Bags", slug: "luggage-bags", icon: "Briefcase", description: "Travel luggage, handbags, backpacks and business bags." },
  { name: "Minerals & Metallurgy", slug: "minerals-metallurgy", icon: "Mountain", description: "Metal ores, alloys, steel, aluminum and mineral products." },
  { name: "Office & School Supplies", slug: "office-school-supplies", icon: "School", description: "Stationery, office equipment, school supplies and printer consumables." },
  { name: "Packaging & Printing", slug: "packaging-printing", icon: "Package", description: "Boxes, bags, labels and printing services." },
  { name: "Pharmaceuticals", slug: "pharmaceuticals", icon: "Pill", description: "Medicines, APIs, formulations and healthcare pharma products." },
  { name: "Plastic & Rubber", slug: "plastic-rubber", icon: "Box", description: "Plastic raw materials, rubber products, films and moldings." },
  { name: "Renewable Energy", slug: "renewable-energy", icon: "Leaf", description: "Solar, wind, hydro energy solutions and storage systems." },
  { name: "Security & Protection", slug: "security-protection", icon: "Shield", description: "Safety equipment, surveillance, protective gear and security systems." },
  { name: "Sports & Entertainment", slug: "sports-entertainment", icon: "Dumbbell", description: "Sports equipment, gym gear, toys and entertainment products." },
  { name: "Tools & Hardware", slug: "tools-hardware", icon: "Wrench", description: "Hand tools, power tools, fasteners and hardware fittings." },
  { name: "Toys & Hobbies", slug: "toys-hobbies", icon: "Gamepad2", description: "Kids toys, hobby items, models and creative play." },
];

const countries = [
  { name: "United States", code: "US", flag: "🇺🇸", region: "North America", population: "331M", currency: "USD", description: "World's largest importer and a leading technology and consumer goods market." },
  { name: "China", code: "CN", flag: "🇨🇳", region: "Asia", population: "1.41B", currency: "CNY", description: "The world's largest manufacturer and exporter of consumer and industrial goods." },
  { name: "Germany", code: "DE", flag: "🇩🇪", region: "Europe", population: "83M", currency: "EUR", description: "Engineering powerhouse and Europe's largest economy." },
  { name: "India", code: "IN", flag: "🇮🇳", region: "Asia", population: "1.42B", currency: "INR", description: "Rising manufacturing hub for textiles, pharma, IT and agri-products." },
  { name: "Japan", code: "JP", flag: "🇯🇵", region: "Asia", population: "125M", currency: "JPY", description: "Leader in precision machinery, electronics and automobiles." },
  { name: "Vietnam", code: "VN", flag: "🇻🇳", region: "Asia", population: "98M", currency: "VND", description: "Fast-growing exporter of apparel, footwear, electronics and seafood." },
  { name: "South Korea", code: "KR", flag: "🇰🇷", region: "Asia", population: "51M", currency: "KRW", description: "Advanced producer of semiconductors, ships, steel and beauty products." },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧", region: "Europe", population: "67M", currency: "GBP", description: "Global financial center with strong demand for luxury and specialty goods." },
  { name: "Brazil", code: "BR", flag: "🇧🇷", region: "South America", population: "215M", currency: "BRL", description: "Top exporter of coffee, soybeans, meat and iron ore." },
  { name: "Italy", code: "IT", flag: "🇮🇹", region: "Europe", population: "59M", currency: "EUR", description: "Renowned for fashion, machinery, food and luxury design." },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪", region: "Middle East", population: "9.9M", currency: "AED", description: "Global re-export hub connecting Asia, Africa and Europe." },
  { name: "Turkey", code: "TR", flag: "🇹🇷", region: "Middle East", population: "85M", currency: "TRY", description: "Bridge market producing textiles, automotive and home goods." },
  { name: "Netherlands", code: "NL", flag: "🇳🇱", region: "Europe", population: "17M", currency: "EUR", description: "Europe's logistics gateway and top agri-food exporter." },
  { name: "Mexico", code: "MX", flag: "🇲🇽", region: "North America", population: "126M", currency: "MXN", description: "North American manufacturing partner for auto and electronics." },
  { name: "Spain", code: "ES", flag: "🇪🇸", region: "Europe", population: "47M", currency: "EUR", description: "Major exporter of food, machinery and construction materials." },
  { name: "Indonesia", code: "ID", flag: "🇮🇩", region: "Asia", population: "273M", currency: "IDR", description: "Rich in palm oil, rubber, minerals and coffee exports." },
  { name: "Thailand", code: "TH", flag: "🇹🇭", region: "Asia", population: "70M", currency: "THB", description: "Hub for food processing, rubber and auto manufacturing." },
  { name: "Singapore", code: "SG", flag: "🇸🇬", region: "Asia", population: "5.7M", currency: "SGD", description: "Premium trade and logistics hub in Southeast Asia." },
  { name: "France", code: "FR", flag: "🇫🇷", region: "Europe", population: "67M", currency: "EUR", description: "Leader in aerospace, cosmetics, wine and luxury goods." },
  { name: "Canada", code: "CA", flag: "🇨🇦", region: "North America", population: "38M", currency: "CAD", description: "Major supplier of lumber, minerals, energy and agri-products." },
];

const incoterms = [
  { code: "EXW", name: "Ex Works", category: "Any mode of transport", description: "The seller makes goods available at their premises. The buyer bears all costs and risks from pickup onward.", risk: "Buyer", cost: "Buyer", transport: "Any" },
  { code: "FCA", name: "Free Carrier", category: "Any mode of transport", description: "Seller delivers goods to a carrier nominated by the buyer at an agreed location. Seller clears goods for export.", risk: "Transfers at delivery point", cost: "Buyer pays main carriage", transport: "Any" },
  { code: "CPT", name: "Carriage Paid To", category: "Any mode of transport", description: "Seller pays freight to transport goods to the named destination. Risk transfers to buyer when goods are handed to the first carrier.", risk: "Transfers at first carrier", cost: "Seller pays main carriage", transport: "Any" },
  { code: "CIP", name: "Carriage and Insurance Paid To", category: "Any mode of transport", description: "Same as CPT but seller also procures cargo insurance for the buyer.", risk: "Transfers at first carrier", cost: "Seller pays carriage + insurance", transport: "Any" },
  { code: "DAP", name: "Delivered at Place", category: "Any mode of transport", description: "Seller delivers goods ready for unloading at the named destination. Seller bears all risks and costs up to arrival.", risk: "Seller until arrival", cost: "Seller until arrival", transport: "Any" },
  { code: "DPU", name: "Delivered at Place Unloaded", category: "Any mode of transport", description: "Seller delivers and unloads goods at the named destination. Seller bears all risks and costs including unloading.", risk: "Seller until unloaded", cost: "Seller until unloaded", transport: "Any" },
  { code: "DDP", name: "Delivered Duty Paid", category: "Any mode of transport", description: "Seller delivers goods cleared for import at the named destination, paying all duties and taxes.", risk: "Seller maximum risk", cost: "Seller pays all incl. duty", transport: "Any" },
  { code: "FAS", name: "Free Alongside Ship", category: "Sea & inland waterway", description: "Seller places goods alongside the vessel at the named port of shipment.", risk: "Buyer after alongside", cost: "Buyer pays loading onward", transport: "Sea" },
  { code: "FOB", name: "Free On Board", category: "Sea & inland waterway", description: "Seller delivers goods on board the vessel nominated by the buyer at the named port.", risk: "Transfers on board", cost: "Buyer pays sea freight", transport: "Sea" },
  { code: "CFR", name: "Cost and Freight", category: "Sea & inland waterway", description: "Seller pays freight to the named port of destination. Risk transfers on board at origin.", risk: "Transfers on board", cost: "Seller pays freight", transport: "Sea" },
  { code: "CIF", name: "Cost, Insurance and Freight", category: "Sea & inland waterway", description: "Seller pays freight and marine insurance to the named port of destination.", risk: "Transfers on board", cost: "Seller pays freight + insurance", transport: "Sea" },
];

const suppliers = [
  {
    name: "Shenzhen TechVision Electronics Co., Ltd.",
    slug: "shenzhen-techvision-electronics",
    type: "manufacturer",
    countryCode: "CN",
    verified: true,
    rating: 4.8,
    reviewCount: 1240,
    established: 2009,
    employees: "501-1000",
    logo: "STV",
    website: "https://example.com",
    email: "sales@techvision.example.com",
    phone: "+86 755 8123 4567",
    location: "Shenzhen, Guangdong",
    description: "ISO 9001 certified manufacturer of consumer electronics, smart devices and components with 15+ years exporting to 90+ countries.",
    specialties: ["Consumer Electronics", "Smart Home", "OEM/ODM"],
    certifications: ["ISO 9001", "CE", "FCC", "RoHS"],
    mainProducts: ["Wireless Earbuds", "Smart Watches", "USB-C Hubs"],
    minOrder: "100 pcs",
    responseTime: "Within 4 hours",
  },
  {
    name: "Delhi Spice House Exports",
    slug: "delhi-spice-house-exports",
    type: "supplier",
    countryCode: "IN",
    verified: true,
    rating: 4.7,
    reviewCount: 890,
    established: 2012,
    employees: "51-200",
    logo: "DSH",
    website: "https://example.com",
    email: "export@delhispice.example.com",
    phone: "+91 11 4987 6521",
    location: "New Delhi, India",
    description: "Leading exporter of premium Indian spices, herbs and pulses with FSSAI and APEDA certifications.",
    specialties: ["Spices", "Pulses", "Herbal Products"],
    certifications: ["ISO 22000", "FSSAI", "APEDA", "Organic"],
    mainProducts: ["Turmeric Powder", "Cumin Seeds", "Basmati Rice"],
    minOrder: "500 kg",
    responseTime: "Within 8 hours",
  },
  {
    name: "Hamburg Precision Machinery GmbH",
    slug: "hamburg-precision-machinery",
    type: "manufacturer",
    countryCode: "DE",
    verified: true,
    rating: 4.9,
    reviewCount: 654,
    established: 1988,
    employees: "201-500",
    logo: "HPM",
    website: "https://example.com",
    email: "info@hamburgmachinery.example.com",
    phone: "+49 40 786 3344",
    location: "Hamburg, Germany",
    description: "German engineered industrial machinery, CNC tools and automation solutions trusted by factories worldwide.",
    specialties: ["CNC Machinery", "Automation", "Precision Tools"],
    certifications: ["ISO 9001", "TUV", "CE", "DIN"],
    mainProducts: ["CNC Lathes", "Automation Cells", "Precision Bearings"],
    minOrder: "1 unit",
    responseTime: "Within 6 hours",
  },
  {
    name: "Hanoi Garment Manufacturing JSC",
    slug: "hanoi-garment-manufacturing",
    type: "manufacturer",
    countryCode: "VN",
    verified: true,
    rating: 4.6,
    reviewCount: 412,
    established: 2015,
    employees: "1001-5000",
    logo: "HGM",
    website: "https://example.com",
    email: "sales@hanoigarment.example.com",
    phone: "+84 24 3562 7788",
    location: "Hanoi, Vietnam",
    description: "WRAP certified garment factory producing apparel, sportswear and denim for global brands.",
    specialties: ["Apparel", "Sportswear", "Denim"],
    certifications: ["WRAP", "ISO 9001", "BSCI", "OEKO-TEX"],
    mainProducts: ["T-Shirts", "Hoodies", "Denim Jeans"],
    minOrder: "1000 pcs",
    responseTime: "Within 12 hours",
  },
  {
    name: "São Paulo AgroFresh Trading",
    slug: "sao-paulo-agrofresh-trading",
    type: "distributor",
    countryCode: "BR",
    verified: true,
    rating: 4.5,
    reviewCount: 328,
    established: 2010,
    employees: "11-50",
    logo: "SPA",
    website: "https://example.com",
    email: "trade@agrofresh.example.com",
    phone: "+55 11 3344 8899",
    location: "São Paulo, Brazil",
    description: "Distributor of Brazilian coffee, soybeans, fresh produce and agri commodities with cold-chain logistics.",
    specialties: ["Coffee", "Soybeans", "Fresh Produce"],
    certifications: ["ISO 22000", "GlobalG.A.P.", "Rainforest Alliance"],
    mainProducts: ["Arabica Coffee Beans", "Green Soybeans", "Frozen Fruit"],
    minOrder: "1 MT",
    responseTime: "Within 24 hours",
  },
  {
    name: "Istanbul Home Textile Group",
    slug: "istanbul-home-textile-group",
    type: "manufacturer",
    countryCode: "TR",
    verified: true,
    rating: 4.7,
    reviewCount: 522,
    established: 2005,
    employees: "501-1000",
    logo: "IHT",
    website: "https://example.com",
    email: "export@istanbultextile.example.com",
    phone: "+90 212 445 7788",
    location: "Istanbul, Turkey",
    description: "Manufacturer of high-quality home textiles, towels and bed linens serving hotel chains and retailers.",
    specialties: ["Home Textiles", "Towels", "Bed Linen"],
    certifications: ["ISO 9001", "OEKO-TEX", "BSCI"],
    mainProducts: ["Cotton Towels", "Bedding Sets", "Curtains"],
    minOrder: "500 pcs",
    responseTime: "Within 8 hours",
  },
  {
    name: "Osaka EcoSolar Industries",
    slug: "osaka-ecosolar-industries",
    type: "manufacturer",
    countryCode: "JP",
    verified: true,
    rating: 4.8,
    reviewCount: 386,
    established: 2007,
    employees: "201-500",
    logo: "OES",
    website: "https://example.com",
    email: "info@ecosolar.example.com",
    phone: "+81 6 4567 8899",
    location: "Osaka, Japan",
    description: "Japanese precision manufacturer of high-efficiency solar panels, inverters and energy storage systems.",
    specialties: ["Solar Panels", "Inverters", "Battery Storage"],
    certifications: ["ISO 9001", "TUV", "JET", "CE"],
    mainProducts: ["Monocrystalline Panels", "Hybrid Inverters", "LFP Batteries"],
    minOrder: "10 units",
    responseTime: "Within 6 hours",
  },
  {
    name: "Dubai Global Re-export FZE",
    slug: "dubai-global-reexport",
    type: "trading company",
    countryCode: "AE",
    verified: true,
    rating: 4.4,
    reviewCount: 274,
    established: 2016,
    employees: "11-50",
    logo: "DGR",
    website: "https://example.com",
    email: "trade@dubaireexport.example.com",
    phone: "+971 4 554 3322",
    location: "Jebel Ali, Dubai",
    description: "Strategic re-export house connecting Asian manufacturers with Middle East and African buyers.",
    specialties: ["Re-export", "Procurement", "Consolidation"],
    certifications: ["ISO 9001", "DMCC"],
    mainProducts: ["Building Materials", "Consumer Goods", "Machinery"],
    minOrder: "1 FCL",
    responseTime: "Within 12 hours",
  },
  {
    name: "Seoul Beauty Lab Co.",
    slug: "seoul-beauty-lab",
    type: "manufacturer",
    countryCode: "KR",
    verified: true,
    rating: 4.9,
    reviewCount: 718,
    established: 2011,
    employees: "101-200",
    logo: "SBL",
    website: "https://example.com",
    email: "export@seoulbeautylab.example.com",
    phone: "+82 2 555 8877",
    location: "Seoul, South Korea",
    description: "K-Beauty R&D manufacturer offering custom skincare and cosmetic formulation with FDA GMP facilities.",
    specialties: ["K-Beauty", "Skincare", "Private Label"],
    certifications: ["ISO 22716", "KFDA", "US FDA GMP", "EU CPNP"],
    mainProducts: ["Serums", "Sheet Masks", "Sunscreens"],
    minOrder: "3000 pcs",
    responseTime: "Within 5 hours",
  },
  {
    name: "Mexico Norte Auto Parts",
    slug: "mexico-norte-auto-parts",
    type: "supplier",
    countryCode: "MX",
    verified: false,
    rating: 4.2,
    reviewCount: 156,
    established: 2018,
    employees: "51-200",
    logo: "MNA",
    website: "https://example.com",
    email: "ventas@norteautoparts.example.com",
    phone: "+52 81 8123 4455",
    location: "Monterrey, Mexico",
    description: "Supplier of automotive parts and accessories serving the NAFTA corridor.",
    specialties: ["Auto Parts", "Accessories", "Brake Systems"],
    certifications: ["ISO/TS 16949", "IATF 16949"],
    mainProducts: ["Brake Pads", "Filters", "Suspension Parts"],
    minOrder: "200 pcs",
    responseTime: "Within 24 hours",
  },
  {
    name: "Jakarta Naturals Herbals",
    slug: "jakarta-naturals-herbals",
    type: "supplier",
    countryCode: "ID",
    verified: true,
    rating: 4.6,
    reviewCount: 289,
    established: 2014,
    employees: "11-50",
    logo: "JNH",
    website: "https://example.com",
    email: "export@jakartanaturals.example.com",
    phone: "+62 21 4488 5566",
    location: "Jakarta, Indonesia",
    description: "Exporter of Indonesian herbal products, palm oil derivatives and natural oils.",
    specialties: ["Herbal", "Palm Oil", "Essential Oils"],
    certifications: ["ISO 22000", "Halal", "BPOM"],
    mainProducts: ["Coconut Oil", "Palm Oil", "Essential Oils"],
    minOrder: "1 MT",
    responseTime: "Within 10 hours",
  },
  {
    name: "Singapore Meridian Logistics",
    slug: "singapore-meridian-logistics",
    type: "trading company",
    countryCode: "SG",
    verified: true,
    rating: 4.7,
    reviewCount: 445,
    established: 2003,
    employees: "201-500",
    logo: "SML",
    website: "https://example.com",
    email: "ops@meridianlogistics.example.com",
    phone: "+65 6886 3344",
    location: "Singapore",
    description: "Integrated freight forwarding and trade services hub across the Asia-Pacific corridor.",
    specialties: ["Freight", "Warehousing", "Trade Finance"],
    certifications: ["ISO 9001", "AEO", "IATA"],
    mainProducts: ["Consolidation", "Customs Brokerage", "Distribution"],
    minOrder: "1 CBM",
    responseTime: "Within 4 hours",
  },
];

const productTemplates = [
  { cat: "consumer-electronics", title: "Wireless Noise-Cancelling Earbuds Pro", keywords: "earbuds bluetooth wireless audio anc headphones", tags: ["Wireless", "Bluetooth 5.3", "ANC"], priceMin: 8.5, priceMax: 15, moq: 200, unit: "pair", stock: 50000, featured: true, rating: 4.7 },
  { cat: "consumer-electronics", title: "Smart Fitness Watch with AMOLED Display", keywords: "smartwatch fitness wearable health tracker", tags: ["Smart Watch", "AMOLED", "IP68"], priceMin: 18, priceMax: 32, moq: 100, unit: "piece", stock: 20000, featured: true, rating: 4.8 },
  { cat: "consumer-electronics", title: "USB-C 7-in-1 Multi Port Hub", keywords: "usb c hub adapter dock laptop accessories", tags: ["USB-C", "Hub", "4K HDMI"], priceMin: 6, priceMax: 11, moq: 500, unit: "piece", stock: 80000, featured: false, rating: 4.5 },
  { cat: "agriculture-food", title: "Premium Indian Basmati Rice 1121", keywords: "basmati rice indian long grain export", tags: ["Basmati", "1121", "Premium"], priceMin: 950, priceMax: 1250, moq: 1000, unit: "MT", stock: 500, featured: true, rating: 4.8 },
  { cat: "agriculture-food", title: "Cold-Pressed Extra Virgin Olive Oil", keywords: "olive oil extra virgin cold pressed healthy", tags: ["Olive Oil", "Organic", "Glass Bottle"], priceMin: 6.2, priceMax: 9.8, moq: 1000, unit: "bottle", stock: 30000, featured: false, rating: 4.6 },
  { cat: "agriculture-food", title: "Roasted Coffee Beans Arabica Premium", keywords: "coffee arabica roasted beans specialty", tags: ["Arabica", "Roasted", "Single Origin"], priceMin: 12, priceMax: 20, moq: 200, unit: "kg", stock: 12000, featured: false, rating: 4.7 },
  { cat: "industrial-machinery", title: "CNC Precision Lathe Machine XL-420", keywords: "cnc lathe machine precision industrial automation", tags: ["CNC", "Lathe", "Industrial"], priceMin: 18000, priceMax: 35000, moq: 1, unit: "unit", stock: 25, featured: true, rating: 4.9 },
  { cat: "industrial-machinery", title: "Industrial Injection Molding Machine", keywords: "injection molding machine plastic industrial", tags: ["Injection", "Plastic", "Servo"], priceMin: 25000, priceMax: 68000, moq: 1, unit: "unit", stock: 12, featured: false, rating: 4.8 },
  { cat: "apparel-textiles", title: "Organic Cotton Plain T-Shirt Wholesale", keywords: "tshirt cotton apparel wholesale clothing", tags: ["Cotton", "Organic", "Oversized"], priceMin: 2.4, priceMax: 4.2, moq: 1000, unit: "piece", stock: 150000, featured: true, rating: 4.5 },
  { cat: "apparel-textiles", title: "Heavyweight Denim Jeans Custom", keywords: "denim jeans custom manufacturer apparel", tags: ["Denim", "Custom", "Heavyweight"], priceMin: 8, priceMax: 14, moq: 500, unit: "piece", stock: 40000, featured: false, rating: 4.6 },
  { cat: "apparel-textiles", title: "100% Cotton Turkish Bath Towels", keywords: "towels cotton turkish home textile", tags: ["Cotton", "Turkish", "Hotel"], priceMin: 3.5, priceMax: 6.8, moq: 500, unit: "piece", stock: 60000, featured: true, rating: 4.7 },
  { cat: "renewable-energy", title: "550W Monocrystalline Solar Panel", keywords: "solar panel monocrystalline renewable energy", tags: ["Solar", "Monocrystalline", "550W"], priceMin: 95, priceMax: 140, moq: 10, unit: "piece", stock: 5000, featured: true, rating: 4.8 },
  { cat: "renewable-energy", title: "10kW Hybrid Solar Inverter", keywords: "inverter solar hybrid renewable battery", tags: ["Hybrid", "Inverter", "10kW"], priceMin: 850, priceMax: 1350, moq: 5, unit: "unit", stock: 800, featured: false, rating: 4.7 },
  { cat: "beauty-personal-care", title: "K-Beauty Hydrating Serum Set", keywords: "serum skincare korean beauty cosmetic", tags: ["Serum", "K-Beauty", "Hyaluronic"], priceMin: 2.8, priceMax: 5.5, moq: 3000, unit: "piece", stock: 90000, featured: true, rating: 4.9 },
  { cat: "beauty-personal-care", title: "Aloe Vera Sheet Mask 30ml", keywords: "sheet mask aloe skincare cosmetic", tags: ["Sheet Mask", "Aloe", "Single Use"], priceMin: 0.35, priceMax: 0.8, moq: 10000, unit: "piece", stock: 500000, featured: false, rating: 4.6 },
  { cat: "building-construction", title: "Waterproof Aluminum Composite Panel", keywords: "acp panel aluminum composite building facade", tags: ["ACP", "Aluminum", "Fireproof"], priceMin: 4.5, priceMax: 9, moq: 300, unit: "sheet", stock: 20000, featured: false, rating: 4.5 },
  { cat: "building-construction", title: "Marble Effect Porcelain Tiles 800x800", keywords: "tiles porcelain marble ceramic flooring", tags: ["Porcelain", "Marble", "Flooring"], priceMin: 3.8, priceMax: 7.5, moq: 500, unit: "m2", stock: 40000, featured: false, rating: 4.6 },
  { cat: "chemicals", title: "Bulk Citric Acid Anhydrous Powder", keywords: "citric acid chemical powder food grade", tags: ["Citric Acid", "Food Grade", "Bulk"], priceMin: 850, priceMax: 1150, moq: 1, unit: "MT", stock: 300, featured: false, rating: 4.5 },
  { cat: "packaging-printing", title: "Kraft Paper Corrugated Shipping Boxes", keywords: "boxes kraft corrugated packaging shipping", tags: ["Kraft", "Corrugated", "Custom Print"], priceMin: 0.12, priceMax: 0.45, moq: 10000, unit: "piece", stock: 900000, featured: false, rating: 4.6 },
  { cat: "lighting", title: "Smart LED Bulb RGB WiFi 9W", keywords: "led bulb smart wifi rgb lighting", tags: ["LED", "Smart", "RGB"], priceMin: 1.6, priceMax: 3.2, moq: 1000, unit: "piece", stock: 120000, featured: true, rating: 4.7 },
  { cat: "furniture", title: "Ergonomic Mesh Office Chair", keywords: "office chair ergonomic mesh furniture", tags: ["Ergonomic", "Mesh", "BIFMA"], priceMin: 38, priceMax: 65, moq: 50, unit: "piece", stock: 8000, featured: false, rating: 4.6 },
  { cat: "health-medical", title: "Non-Woven Disposable Medical Masks", keywords: "medical masks disposable health protection", tags: ["Disposable", "3-Ply", "CE"], priceMin: 0.02, priceMax: 0.06, moq: 50000, unit: "piece", stock: 3000000, featured: false, rating: 4.7 },
  { cat: "home-garden", title: "Ceramic Kitchen Cookware Set 10pcs", keywords: "cookware kitchen ceramic pots pans", tags: ["Ceramic", "Non-Stick", "Set"], priceMin: 22, priceMax: 38, moq: 100, unit: "set", stock: 15000, featured: false, rating: 4.5 },
  { cat: "sports-entertainment", title: "Foldable Adjustable Dumbbells Set", keywords: "dumbbells fitness gym adjustable weights", tags: ["Dumbbell", "Adjustable", "Home Gym"], priceMin: 18, priceMax: 35, moq: 100, unit: "pair", stock: 25000, featured: false, rating: 4.6 },
  { cat: "tools-hardware", title: "Cordless Impact Driver Kit 20V", keywords: "impact driver cordless power tool 20v", tags: ["Cordless", "Impact", "20V"], priceMin: 28, priceMax: 48, moq: 50, unit: "set", stock: 9000, featured: false, rating: 4.7 },
  { cat: "toys-hobbies", title: "STEM Building Blocks Robot Kit", keywords: "toys stem robot building blocks educational", tags: ["STEM", "Educational", "Robot"], priceMin: 4.5, priceMax: 9, moq: 1000, unit: "set", stock: 60000, featured: false, rating: 4.5 },
  { cat: "security-protection", title: "4MP WiFi Security Camera PTZ", keywords: "security camera wifi ptz surveillance", tags: ["Camera", "WiFi", "PTZ"], priceMin: 14, priceMax: 26, moq: 200, unit: "piece", stock: 20000, featured: false, rating: 4.6 },
  { cat: "minerals-metallurgy", title: "Stainless Steel Coil 304 2B", keywords: "stainless steel coil 304 metal", tags: ["SS304", "Coil", "2B Finish"], priceMin: 2200, priceMax: 2800, moq: 5, unit: "MT", stock: 200, featured: false, rating: 4.5 },
];

const rfqs = [
  { title: "5,000 MT Wheat Flour for Retail Distribution", slug: "wheat-flour-retail-distribution", cat: "agriculture-food", countryCode: "AE", quantity: 5000, targetPrice: "FOB $380/MT", requirements: "Bulk wheat flour 50kg bags, HACCP certified, delivery to Jebel Ali port within 45 days.", company: "Gulf Food Distribution LLC" },
  { title: "500,000 Disposable Medical Masks", slug: "disposable-medical-masks-bulk", cat: "health-medical", countryCode: "US", quantity: 500000, targetPrice: "CIF $0.045/pc", requirements: "EN14683 Type IIR certified, CE marked, neutral packaging with private label option.", company: "MedSupply America Inc." },
  { title: "Solar Panel 550W - 20,000 Pieces", slug: "solar-panels-550w-20000", cat: "renewable-energy", countryCode: "DE", quantity: 20000, targetPrice: "EXW $98/pc", requirements: "MONO 550W, half-cut cells, 25-year warranty, TUV certified, container shipment monthly.", company: "Berlin Clean Energy GmbH" },
  { title: "Custom Sportswear Uniforms for Chain Gym", slug: "custom-sportswear-uniforms", cat: "apparel-textiles", countryCode: "GB", quantity: 30000, targetPrice: "FOB $6.5/pc", requirements: "Polyester blends, sublimation printing, sizes XS-XXL, 4 colorways, OEM branding.", company: "FitLife UK" },
  { title: "Industrial CNC Lathe Machines x5", slug: "industrial-cnc-lathe-x5", cat: "industrial-machinery", countryCode: "BR", quantity: 5, targetPrice: "DDP $31,000/unit", requirements: "Ø420mm swing, 8-inch chuck, Siemens control, installation and training included.", company: "MetalWorks Brasil" },
];

const blogPosts = [
  {
    title: "Understanding Incoterms 2024: A Complete Buyer & Seller Guide",
    slug: "understanding-incoterms-2024-guide",
    excerpt: "Decode every Incoterm rule and learn exactly who pays what, and who takes on risk at every stage of the shipment journey.",
    category: "Trade Basics",
    author: "Trade Insights Team",
    tags: ["Incoterms", "Shipping", "Risk"],
    readingTime: 9,
    content: "Incoterms are the universal language of international trade... EXW puts the least obligation on the seller while DDP places maximum responsibility. For containerized cargo, use FCA, CIP, and DAP; for bulk break-bulk shipments, use FOB, CFR, and CIF.",
  },
  {
    title: "How to Find Verified Suppliers: 7 Red Flags to Avoid",
    slug: "find-verified-suppliers-7-red-flags",
    excerpt: "Scams cost importers billions every year. Here is the exact checklist we use to vet factories, traders, and distributors.",
    category: "Sourcing",
    author: "Sourcing Desk",
    tags: ["Suppliers", "Verification", "Scams"],
    readingTime: 7,
    content: "A verified supplier shares 3+ years of audited export history... Check for realistic pricing, responsive communication, production capacity evidence, and third-party audit reports before placing a deposit.",
  },
  {
    title: "Complete Guide to Calculating Landed Cost for Imports",
    slug: "calculate-landed-cost-imports",
    excerpt: "Your product cost is not the FOB price. Learn to calculate freight, insurance, duties, and taxes to price profitably.",
    category: "Costs & Pricing",
    author: "Finance Desk",
    tags: ["Landed Cost", "Duties", "Pricing"],
    readingTime: 6,
    content: "Landed cost = product price + freight + insurance + customs duties + taxes + port handling + inland freight. Use our Landed Cost Calculator to model scenarios before negotiating.",
  },
  {
    title: "Top 10 Countries for Textile Sourcing in 2025",
    slug: "top-countries-textile-sourcing-2025",
    excerpt: "From Vietnam to Turkey, we compare labor costs, lead times, tariffs, and certifications for apparel sourcing.",
    category: "Market Intelligence",
    author: "Analytics Team",
    tags: ["Textiles", "Sourcing", "Countries"],
    readingTime: 8,
    content: "Vietnam leads on cost-effective production with strong FTAs... India excels at handmade textiles, while Turkey offers fast lead times for European buyers. Always compare total landed cost, not unit price.",
  },
  {
    title: "Letter of Credit vs T/T: Payment Terms Explained",
    slug: "letter-of-credit-vs-tt-payment",
    excerpt: "Understand the difference between L/C, T/T, D/P and D/A so you can negotiate safer payment terms on every order.",
    category: "Payments",
    author: "Finance Desk",
    tags: ["Payments", "L/C", "T/T"],
    readingTime: 6,
    content: "L/C is the safest method for first-time trades... T/T 30/70 offers a balance of trust. For high-value machinery, prefer L/C at sight to protect both parties.",
  },
  {
    title: "FCL vs LCL: Which Shipping Mode Saves You Money?",
    slug: "fcl-vs-lcl-shipping-mode",
    excerpt: "Containerized or consolidated? We break down the math behind FCL and LCL freight for small and large buyers.",
    category: "Logistics",
    author: "Logistics Desk",
    tags: ["FCL", "LCL", "Freight"],
    readingTime: 5,
    content: "For volumes above 15 CBM, FCL is usually more economical per unit. LCL makes sense for trial orders under 8 CBM, but factor in consolidation and handling fees at both ends.",
  },
];

async function main() {
  console.log("Clearing existing data...");
  await prisma.buyingRequest.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.quote.deleteMany();
  await prisma.rfq.deleteMany();
  await prisma.inquiry.deleteMany();
  await prisma.user.deleteMany();
  await prisma.product.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.incoterm.deleteMany();
  await prisma.country.deleteMany();
  await prisma.category.deleteMany();

  console.log("Seeding categories...");
  for (const c of categories) {
    await prisma.category.create({ data: c });
  }

  console.log("Seeding countries...");
  for (const c of countries) {
    await prisma.country.create({ data: c });
  }

  console.log("Seeding incoterms...");
  for (const i of incoterms) {
    await prisma.incoterm.create({ data: i });
  }

  const categoryBySlug: Record<string, string> = {};
  for (const c of categories) {
    categoryBySlug[c.slug] = (await prisma.category.findUnique({ where: { slug: c.slug } }))!.id;
  }
  const countryByCode: Record<string, string> = {};
  for (const c of countries) {
    countryByCode[c.code] = (await prisma.country.findUnique({ where: { code: c.code } }))!.id;
  }

  console.log("Seeding suppliers...");
  const supplierIds: Record<string, string> = {};
  for (const s of suppliers) {
    const created = await prisma.supplier.create({
      data: {
        name: s.name,
        slug: s.slug,
        type: s.type,
        countryId: countryByCode[s.countryCode],
        verified: s.verified,
        rating: s.rating,
        reviewCount: s.reviewCount,
        established: s.established,
        employees: s.employees,
        logo: s.logo,
        website: s.website,
        email: s.email,
        phone: s.phone,
        location: s.location,
        description: s.description,
        specialties: JSON.stringify(s.specialties),
        certifications: JSON.stringify(s.certifications),
        mainProducts: JSON.stringify(s.mainProducts),
        minOrder: s.minOrder,
        responseTime: s.responseTime,
      },
    });
    supplierIds[s.slug] = created.id;
  }

  console.log("Seeding products...");
  const supplierCat = [
    ["shenzhen-techvision-electronics", "consumer-electronics"],
    ["delhi-spice-house-exports", "agriculture-food"],
    ["hamburg-precision-machinery", "industrial-machinery"],
    ["hanoi-garment-manufacturing", "apparel-textiles"],
    ["sao-paulo-agrofresh-trading", "agriculture-food"],
    ["istanbul-home-textile-group", "apparel-textiles"],
    ["osaka-ecosolar-industries", "renewable-energy"],
    ["dubai-global-reexport", "building-construction"],
    ["seoul-beauty-lab", "beauty-personal-care"],
    ["mexico-norte-auto-parts", "automobiles-parts"],
    ["jakarta-naturals-herbals", "agriculture-food"],
    ["singapore-meridian-logistics", "packaging-printing"],
  ];
  const supplierCountry: Record<string, string> = {
    "shenzhen-techvision-electronics": "CN",
    "delhi-spice-house-exports": "IN",
    "hamburg-precision-machinery": "DE",
    "hanoi-garment-manufacturing": "VN",
    "sao-paulo-agrofresh-trading": "BR",
    "istanbul-home-textile-group": "TR",
    "osaka-ecosolar-industries": "JP",
    "dubai-global-reexport": "AE",
    "seoul-beauty-lab": "KR",
    "mexico-norte-auto-parts": "MX",
    "jakarta-naturals-herbals": "ID",
    "singapore-meridian-logistics": "SG",
  };

  for (const p of productTemplates) {
    const sup = supplierCat.find((s) => s[1] === p.cat) || supplierCat[0];
    const supplierSlug = sup[0];
    const cat = categoryBySlug[p.cat];
    const country = countryByCode[supplierCountry[supplierSlug]];
    const supplier = supplierIds[supplierSlug];
    const slug =
      p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") +
      "-" + Math.random().toString(36).slice(2, 6);
    const c = await prisma.category.findUnique({ where: { id: cat } });
    const s = await prisma.supplier.findUnique({ where: { id: supplier } });
    await prisma.product.create({
      data: {
        title: p.title,
        slug,
        description: `${p.title} — premium ${c?.name} offering from ${s?.name}. ${p.tags.join(", ")} quality with flexible MOQ starting at ${p.moq} ${p.unit}. Competitive pricing, reliable supply chain, full export documentation and international shipping available.`,
        categoryId: cat,
        supplierId: supplier,
        countryId: country,
        priceMin: p.priceMin,
        priceMax: p.priceMax,
        unit: p.unit,
        moq: p.moq,
        stock: p.stock,
        tags: JSON.stringify(p.tags),
        certifications: JSON.stringify(["ISO 9001", "CE"]),
        keywords: p.keywords,
        rating: p.rating,
        featured: p.featured,
      },
    });
  }

  console.log("Seeding RFQs...");
  for (const r of rfqs) {
    await prisma.rfq.create({
      data: {
        title: r.title,
        slug: r.slug,
        description: `${r.requirements} We are a ${r.company} looking for reliable suppliers with verifiable export track records.`,
        categoryId: categoryBySlug[r.cat],
        countryId: countryByCode[r.countryCode],
        quantity: r.quantity,
        targetPrice: r.targetPrice,
        deadline: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
        requirements: r.requirements,
        contactEmail: "buyer@example.com",
        company: r.company,
      },
    });
  }

  console.log("Seeding buying requests...");
  const buyingRequests = [
    { title: "Need 20,000 pcs of Ceramic Cookware Sets", cat: "home-garden", countryCode: "US", quantity: "20,000 sets", description: "Seeking ceramic non-stick cookware sets with private label packaging for US retail chain." },
    { title: "1,000 MT of Stainless Steel Coil 304", cat: "minerals-metallurgy", countryCode: "IN", quantity: "1,000 MT", description: "Bulk 304 2B stainless steel coils for industrial fabrication, monthly contract possible." },
    { title: "100,000 pcs Foldable Dumbbells", cat: "sports-entertainment", countryCode: "CA", quantity: "100,000 pcs", description: "Home gym equipment for online retail, adjustable weight designs preferred." },
    { title: "500 MT Citric Acid Food Grade", cat: "chemicals", countryCode: "MX", quantity: "500 MT", description: "Anhydrous food grade citric acid in 25kg bags, long term supply agreement." },
  ];
  for (const b of buyingRequests) {
    await prisma.buyingRequest.create({
      data: {
        title: b.title,
        categoryId: categoryBySlug[b.cat],
        countryId: countryByCode[b.countryCode],
        quantity: b.quantity,
        description: b.description,
      },
    });
  }

  console.log("Seeding blog posts...");
  for (const b of blogPosts) {
    await prisma.blogPost.create({
      data: {
        title: b.title,
        slug: b.slug,
        excerpt: b.excerpt,
        category: b.category,
        author: b.author,
        tags: JSON.stringify(b.tags),
        readingTime: b.readingTime,
        content: b.content,
      },
    });
  }

  console.log("Seeding demo user...");
  await prisma.user.create({
    data: {
      email: "demo@aiglobal.com",
      name: "Demo Buyer",
      role: "buyer",
      company: "Demo Trading Co.",
      country: "United States",
    },
  });

  console.log("Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
