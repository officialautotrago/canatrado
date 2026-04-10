export interface Category {
  slug: string;
  icon: string;
  title: string;
  sub: string;
  description: string;
  products: string[];
  tradeAgreements: string[];
  exportValue: string;
  topProvinces: string[];
  heroStat: { n: string; l: string };
}

export const CATEGORIES: Category[] = [
  {
    slug: 'lumber-timber',
    icon: '🌲', title: 'Lumber & Timber', sub: 'Softwood, hardwood, panels',
    description: "Canada is the world's largest exporter of softwood lumber. From British Columbia's coastal forests to Quebec's mixed stands, Canadian timber is prized globally for its density, durability, and certified sustainable sourcing.",
    products: ['Dimensional softwood lumber', 'Hardwood lumber', 'Engineered wood products', 'OSB and plywood panels', 'Wood pellets and biomass', 'Pulp and newsprint', 'Log exports', 'Cedar and specialty woods'],
    tradeAgreements: ['CETA (EU)', 'CPTPP (Asia-Pacific)', 'CUSMA (US/Mexico)'],
    exportValue: '$16B+ annually',
    topProvinces: ['British Columbia', 'Quebec', 'Ontario', 'Alberta'],
    heroStat: { n: '#1', l: 'Global Softwood Exporter' },
  },
  {
    slug: 'agri-food',
    icon: '🌾', title: 'Agri-Food', sub: 'Grains, pulses, canola, maple',
    description: 'Canada is one of the world\'s top agricultural exporters, with vast prairie farmland producing wheat, canola, pulses, and specialty crops that feed billions. Canadian agri-food is synonymous with clean, high-quality, traceable production.',
    products: ['Wheat and durum wheat', 'Canola oil and meal', 'Lentils and chickpeas', 'Soybeans', 'Maple syrup and products', 'Beef and pork', 'Frozen potato products', 'Specialty crops'],
    tradeAgreements: ['CETA (EU)', 'CPTPP (Asia-Pacific)', 'CUSMA (US/Mexico)', 'CAFTA'],
    exportValue: '$75B+ annually',
    topProvinces: ['Saskatchewan', 'Alberta', 'Manitoba', 'Ontario', 'Quebec'],
    heroStat: { n: 'Top 5', l: 'Global Wheat Exporter' },
  },
  {
    slug: 'seafood',
    icon: '🐟', title: 'Seafood & Aquaculture', sub: 'Atlantic fish, lobster, shrimp',
    description: "Canada's Atlantic and Pacific coastlines produce some of the world's most sought-after seafood. Canadian lobster, snow crab, salmon, and shrimp are considered premium globally, with strict fisheries management ensuring sustainable supply.",
    products: ['Atlantic lobster', 'Snow crab', 'Pacific salmon', 'Shrimp and prawns', 'Scallops', 'Groundfish (cod, haddock)', 'Sea cucumber', 'Farmed mussels and oysters'],
    tradeAgreements: ['CETA (EU)', 'CPTPP (Asia-Pacific)', 'CUSMA'],
    exportValue: '$8B+ annually',
    topProvinces: ['Nova Scotia', 'New Brunswick', 'Newfoundland & Labrador', 'British Columbia', 'PEI'],
    heroStat: { n: '#1', l: 'Atlantic Lobster Exporter' },
  },
  {
    slug: 'mining-minerals',
    icon: '⛏️', title: 'Mining & Minerals', sub: 'Gold, nickel, potash, uranium',
    description: "Canada is a global mining superpower. From the oil sands of Alberta to the diamond mines of the Northwest Territories, Canada produces over 60 mineral commodities. Potash, nickel, uranium, and gold are among the world's most strategically important — and Canada leads in all of them.",
    products: ['Potash and fertilizers', 'Nickel and cobalt', 'Gold and silver', 'Uranium', 'Copper', 'Aluminum', 'Iron ore', 'Diamonds'],
    tradeAgreements: ['CETA (EU)', 'CPTPP', 'CUSMA', 'Multiple bilateral FTAs'],
    exportValue: '$115B+ annually',
    topProvinces: ['Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Saskatchewan', 'Manitoba', 'NWT', 'Nunavut'],
    heroStat: { n: '~30%', l: 'Global Potash Supply' },
  },
  {
    slug: 'energy-oil',
    icon: '🛢️', title: 'Energy & Oil', sub: 'Petroleum products, LNG',
    description: "Canada holds the world's third largest proven oil reserves. Canadian energy exports span crude oil, natural gas, LNG, and increasingly clean energy technology. With rising global demand for supply-chain-resilient energy, Canadian energy has never been more relevant.",
    products: ['Crude oil (oil sands, light crude)', 'Natural gas', 'Liquefied natural gas (LNG)', 'Refined petroleum products', 'Propane and butane', 'Electricity (hydro)', 'Uranium fuel', 'Bitumen'],
    tradeAgreements: ['CUSMA (US/Mexico)', 'CPTPP', 'CETA'],
    exportValue: '$175B+ annually',
    topProvinces: ['Alberta', 'Saskatchewan', 'British Columbia', 'Newfoundland & Labrador'],
    heroStat: { n: '3rd', l: "World's Largest Oil Reserves" },
  },
  {
    slug: 'pharmaceuticals',
    icon: '💊', title: 'Pharmaceuticals & Health', sub: 'Generics, health products',
    description: "Canada's pharmaceutical sector is regulated to among the highest global standards. Canadian generics, over-the-counter products, and health supplements are trusted by procurement agencies worldwide for quality, traceability, and compliance.",
    products: ['Generic pharmaceuticals', 'OTC health products', 'Vitamins and supplements', 'Diagnostics and reagents', 'Natural health products', 'Cannabis-derived medical products', 'Biotechnology products', 'Animal health products'],
    tradeAgreements: ['CETA (EU)', 'CPTPP', 'CUSMA'],
    exportValue: '$12B+ annually',
    topProvinces: ['Ontario', 'Quebec', 'British Columbia'],
    heroStat: { n: 'ICH', l: 'Compliant Standards' },
  },
  {
    slug: 'clean-technology',
    icon: '♻️', title: 'Clean Technology', sub: 'Solar, EV, water treatment',
    description: "Canada is a global leader in clean technology, with world-class expertise in hydropower, hydrogen, water treatment, and energy efficiency. Canadian cleantech solutions are being deployed in energy transitions across Asia, Africa, and Europe.",
    products: ['Hydroelectric equipment', 'Solar panels and systems', 'EV charging infrastructure', 'Water purification systems', 'Waste-to-energy technology', 'Smart grid solutions', 'Carbon capture technology', 'Green hydrogen systems'],
    tradeAgreements: ['CETA (EU)', 'CPTPP', 'CUSMA', 'Various bilateral climate agreements'],
    exportValue: '$20B+ annually',
    topProvinces: ['Ontario', 'British Columbia', 'Quebec', 'Alberta'],
    heroStat: { n: 'Top 10', l: 'Global Cleantech Exporter' },
  },
  {
    slug: 'aerospace',
    icon: '✈️', title: 'Aerospace', sub: 'Components, MRO, equipment',
    description: "Canada is the world's fifth largest aerospace nation. Montreal and Toronto are global aerospace hubs, producing aircraft, simulators, satellite components, and avionics trusted by airlines, defence departments, and space agencies worldwide.",
    products: ['Aircraft components and subassemblies', 'Flight simulators', 'Avionics systems', 'MRO services', 'Satellite equipment', 'Unmanned aerial systems', 'Landing gear systems', 'Structural components'],
    tradeAgreements: ['CETA (EU)', 'CUSMA', 'CPTPP', 'NATO defence agreements'],
    exportValue: '$25B+ annually',
    topProvinces: ['Quebec', 'Ontario', 'British Columbia'],
    heroStat: { n: '5th', l: 'Global Aerospace Nation' },
  },
  {
    slug: 'automotive-parts',
    icon: '🚗', title: 'Automotive Parts', sub: 'OEM parts, accessories',
    description: 'The Canada-US-Mexico automotive corridor is one of the most integrated manufacturing ecosystems in the world. Canadian plants produce precision parts, powertrains, and assemblies for virtually every major global auto brand.',
    products: ['Engine and powertrain components', 'Stamped metal parts', 'Electrical and electronic systems', 'Plastic and rubber components', 'Braking systems', 'Suspension and chassis parts', 'Interior components', 'EV battery components'],
    tradeAgreements: ['CUSMA (US/Mexico)', 'CETA (EU)', 'CPTPP'],
    exportValue: '$45B+ annually',
    topProvinces: ['Ontario', 'Quebec'],
    heroStat: { n: 'Top 15', l: 'Global Auto Parts Exporter' },
  },
  {
    slug: 'tech-software',
    icon: '💻', title: 'Tech & Software', sub: 'SaaS, IT services, AI tools',
    description: "Canada's technology sector — anchored by the Toronto-Waterloo corridor, Vancouver, and Montreal — is producing world-class SaaS, AI, and cybersecurity products. With a talent pipeline from world-leading universities, Canadian tech is a trusted partner for digital transformation globally.",
    products: ['SaaS platforms', 'AI and machine learning tools', 'Cybersecurity solutions', 'Cloud infrastructure services', 'Enterprise software', 'EdTech platforms', 'FinTech solutions', 'Managed IT services'],
    tradeAgreements: ['CETA (EU)', 'CPTPP', 'CUSMA', 'Digital trade provisions'],
    exportValue: '$35B+ annually',
    topProvinces: ['Ontario', 'British Columbia', 'Quebec', 'Alberta'],
    heroStat: { n: 'Top 5', l: 'Global AI Research Hub' },
  },
  {
    slug: 'education',
    icon: '🎓', title: 'Education & Training', sub: 'Training, e-learning, consulting',
    description: "Canadian educational institutions and training providers are among the world's most respected. From university partnerships to professional certification programs and e-learning platforms, Canadian education exports build human capital globally.",
    products: ['University and college partnerships', 'Professional certification programs', 'e-Learning platform licenses', 'Corporate training programs', 'Vocational skills development', 'Language training', 'Technical and trades training', 'Curriculum development services'],
    tradeAgreements: ['CETA (EU)', 'CPTPP', 'Various bilateral education MoUs'],
    exportValue: '$6B+ annually',
    topProvinces: ['Ontario', 'British Columbia', 'Quebec', 'Alberta'],
    heroStat: { n: 'Top 10', l: 'Global Education Exporter' },
  },
  {
    slug: 'construction',
    icon: '🏗️', title: 'Construction & Materials', sub: 'Materials, engineering services',
    description: "Canadian construction materials — from engineered wood products and prefabricated components to structural steel and specialty building systems — are in demand globally. Canadian engineering and project management services accompany infrastructure development worldwide.",
    products: ['Prefabricated building systems', 'Engineered wood (CLT, glulam)', 'Structural steel', 'Insulation products', 'Windows and doors', 'Roofing materials', 'Engineering and project management services', 'BIM and construction technology'],
    tradeAgreements: ['CETA (EU)', 'CUSMA', 'CPTPP'],
    exportValue: '$18B+ annually',
    topProvinces: ['Ontario', 'Quebec', 'British Columbia', 'Alberta'],
    heroStat: { n: 'Top 20', l: 'Global Construction Exporter' },
  },
  {
    slug: 'fashion-apparel',
    icon: '👗', title: 'Fashion & Apparel', sub: 'Luxury, outdoor, lifestyle brands',
    description: "Canada produces a growing portfolio of premium fashion and lifestyle brands — particularly in outdoor, sustainable, and Indigenous-designed apparel. Canadian quality standards and ethical production credentials are increasingly valued in global markets.",
    products: ['Outdoor and performance apparel', 'Luxury and premium brands', 'Sustainable fashion labels', 'Indigenous-designed collections', 'Winter outerwear', 'Athletic wear', 'Leather goods', 'Home textiles'],
    tradeAgreements: ['CETA (EU)', 'CPTPP', 'CUSMA'],
    exportValue: '$3B+ annually',
    topProvinces: ['Ontario', 'Quebec', 'British Columbia'],
    heroStat: { n: 'Growing', l: 'Sustainable Fashion Exports' },
  },
  {
    slug: 'healthcare',
    icon: '🏥', title: 'Healthcare', sub: 'Medical devices, supplies',
    description: "Canada's healthcare manufacturing sector produces medical devices, diagnostic equipment, and health supplies to the highest international standards. Health Canada-approved products are trusted by procurement agencies and healthcare systems worldwide.",
    products: ['Medical devices and equipment', 'Diagnostic tools and reagents', 'Personal protective equipment', 'Hospital furniture and fittings', 'Rehabilitation equipment', 'Dental products', 'Imaging equipment', 'Digital health solutions'],
    tradeAgreements: ['CETA (EU)', 'CPTPP', 'CUSMA', 'WHO procurement frameworks'],
    exportValue: '$10B+ annually',
    topProvinces: ['Ontario', 'Quebec', 'British Columbia'],
    heroStat: { n: 'Health Canada', l: 'Approved Standards' },
  },
  {
    slug: 'cannabis-hemp',
    icon: '🌿', title: 'Cannabis & Hemp', sub: 'Legal export markets',
    description: "Canada was among the first G7 nations to federally regulate cannabis, creating a world-class regulated supply chain. Canadian licensed producers export pharmaceutical-grade cannabis and hemp-derived products to the growing number of countries with legal frameworks.",
    products: ['Pharmaceutical cannabis (dried flower)', 'Cannabis extracts and oils', 'CBD products', 'Hemp seed and oil', 'Hemp fibre', 'Medical cannabis capsules', 'Topical cannabis products', 'Research-grade cannabis'],
    tradeAgreements: ['CETA provisions', 'Bilateral pharmaceutical agreements', 'Country-specific import licences required'],
    exportValue: '$500M+ and growing',
    topProvinces: ['Ontario', 'British Columbia', 'Alberta', 'Quebec', 'Saskatchewan'],
    heroStat: { n: 'G7', l: 'First Federal Regulator' },
  },
  {
    slug: 'industrial-goods',
    icon: '⚙️', title: 'Industrial Goods', sub: 'Machinery, equipment, tools',
    description: "Canadian industrial manufacturers produce precision machinery, agricultural equipment, mining equipment, and specialized tools trusted by industries in over 100 countries. Canadian-made durability and after-sales service are key differentiators.",
    products: ['Agricultural machinery and equipment', 'Mining and resource equipment', 'Industrial pumps and compressors', 'Power generation equipment', 'Material handling systems', 'Precision tools and instruments', 'Safety equipment', 'Process control systems'],
    tradeAgreements: ['CETA (EU)', 'CPTPP', 'CUSMA'],
    exportValue: '$30B+ annually',
    topProvinces: ['Ontario', 'Quebec', 'Alberta', 'Manitoba'],
    heroStat: { n: 'ISO', l: 'Certified Manufacturing' },
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
