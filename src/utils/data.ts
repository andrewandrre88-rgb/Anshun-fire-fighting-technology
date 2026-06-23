/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, FactoryStation, Certification } from '../types';

export const productsList: Product[] = [
  {
    id: 'dry-powder-abc',
    name: 'Dry Powder Extinguisher',
    model: 'ABC-PREMIUM-V2',
    category: 'extinguishers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBldQamxoGO13jcZJwqtQuJHWc_QRnoedI_-_cQGz1cfKlbG_R7xhFK-DvJJEhaH79uZuW9OR0AEeqcn1oO9w7O8dIg2VkiaCItHIfJLlj82QwE9-zDWiNIL64LvnFNW4hDj6lVjUqB4FDjYvN0syhm20Axf_K1JQYJqVzyFKYMmN8jCTtlt_C_ijVPlc-kDxFsdbOoQdFJq4fM31mtNBWC48yd9YXBlPHcx1YHKzuk-hoBaAu5iSf0aDxiBcylsbdnugtz2PcSOEs3',
    certification: 'CERTIFIED EN3',
    description: 'High-performance multipurpose dry chemical fire extinguisher engineered for Class A (trash, wood, paper), Class B (liquids), and Class C (electrical) hazards. Features robust steel cylinder with corrosion-resistant premium polyester resin powder coating.',
    specs: {
      agentType: 'Monoammonium Phosphate (ABC 40% / 90% Option)',
      capacity: '6.0 kg',
      dischargeRange: '6 to 8 meters',
      dischargeTime: '15.5 seconds',
      workingPressure: '15 bar at +20°C',
      temperatureRange: '-30°C to +60°C',
      regulatoryApproval: 'EN3-7, CE 0036, MED approved',
      cylinderMaterial: 'High-tensile Grade DC04 carbon steel'
    },
    detailedSpecsList: [
      { label: 'Cylinder Volume', value: '7.2 Liters' },
      { label: 'Filling Ratio', value: '0.83 kg/L' },
      { label: 'Test Pressure', value: '27 bar' },
      { label: 'Burst Pressure', value: '> 55 bar' },
      { label: 'Paint Finish', value: 'High Gloss RAL3000 Polyester Coating' },
      { label: 'Valve Assembly', value: 'Chrome Plated Heavy Brass Body, M30x1.5 feed' },
      { label: 'Propellant Gas', value: 'Pure Dry Nitrogen (N2), dew point -50°C' },
      { label: 'Gross Weight', value: '9.80 kg' }
    ]
  },
  {
    id: 'co2-carbon-x',
    name: 'CO2 Extinguisher',
    model: 'CO2-CARBON-X',
    category: 'extinguishers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA460sbeZ8aIRDxwlYg2rE9YtLud-vTfJrlHivGkPqzhOv4TB77ZrmnrLGfPGvXKJFjftp1yoQv-8KhxlrcXh4L75E9gMBeLziPwzsyd13nWM1aHNTNbmSCQyQWXphebfoo-1JSxOYW1TumUmE8N4-NBjzpkn3tnAz1eww9qlQe5oICACvN0Y3NGu690UMP0DjsyxAgDmytJKY9h0kPbqVfr_FTrOzbkdfYRIo1an6KII2JaESW7gOQbtldRdsqW2NL4qG_3ljH8XI9',
    certification: 'UL LISTED',
    description: 'Carbon Dioxide fire extinguisher providing rapid displacement fire control for Class B (flammable liquids) and electrical fire risks without leaving toxic residue. Ideal for server rooms, industrial control units, laboratories, and high-value machinery.',
    specs: {
      agentType: 'Liquefied Carbon Dioxide (99.9% Purity)',
      capacity: '5.0 kg',
      dischargeRange: '3 to 4 meters',
      dischargeTime: '12.4 seconds',
      workingPressure: '174 bar at +60°C',
      temperatureRange: '-20°C to +60°C',
      regulatoryApproval: 'UL 154, CE Approved, EN3 Compliant',
      cylinderMaterial: 'Seamless Cr-Mo Alloy Steel (34CrMo4) / Lightweight Aluminum'
    },
    detailedSpecsList: [
      { label: 'Wall Thickness', value: '4.4 mm Minimum specification' },
      { label: 'Hydrostatic Test Pressure', value: '250 bar' },
      { label: 'Safety Release Valve', value: 'Fitted at 215-235 bar threshold' },
      { label: 'Siphon Tube', value: 'Heavy Duty Rigid PVC, high velocity draw' },
      { label: 'Discharge Horn', value: 'Anti-static, frost-free composite double-wall horn' },
      { label: 'Thread spec', value: '25E according to EN ISO 11116-1' },
      { label: 'Transport standard', value: 'TPED (PI mark) compliant' },
      { label: 'Gross Weight', value: '14.2 kg (Carbon Cr-Mo steel build)' }
    ]
  },
  {
    id: 'suppression-flow-100',
    name: 'Suppression Systems',
    model: 'INDUSTRIAL-FLOW-100',
    category: 'suppression',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoPBEwvBmX8aNgOrgSfZmUvaBbyB8XtxXBZeqhasHavYDQwpODW_aSdbiavZJs7ylZa_HC9k3LfuAMKmeIZAqiORy3OQB_Se3UBvMibajdl4cCb_CxTsa4oy7QoEgYGR2pkB-ytcl5H39k9NQmYc70_A22s45J6XL4SAQKBNubYvodGtNK_hrZekyGwY-1Q9Q_wrx6sv90FvOPzDHvanJch-LIhnO_lIx9IX2XvRl-JLATGt8XzdlMoGteahQ4b1qmsOKEjBFRduD-',
    certification: 'HIGH CAPACITY',
    description: 'Advanced automated gaseous total-flooding fire suppression system designed for high-asset density enclosures. Engineered with dual-feed fast discharge manifolds and integrated pressure gauges with intelligent safety relays.',
    specs: {
      agentType: 'FM-200 / Novec 1230 / IG-541 Inert Gas options',
      capacity: '120.0 Liters Cylinder volume',
      dischargeRange: 'Nozzle radial distribution up to 5m each',
      dischargeTime: 'Less than 10.0 seconds (for Halocarbon)',
      workingPressure: '25 bar or 42 bar (superpressurized with N2)',
      temperatureRange: '-10°C to +55°C',
      regulatoryApproval: 'UL listed, FM Approved, CE 0036',
      cylinderMaterial: 'Forged high grade carbon-alloy steel'
    },
    detailedSpecsList: [
      { label: 'Actuation mechanism', value: 'Electro-magnetic, pneumatic or manual trigger' },
      { label: 'Discharge Manifold size', value: 'DN50 (2 inch) to DN100 (4 inch) systems' },
      { label: 'Pressure Monitor', value: 'Digital smart contact pressure gauge (Realtime alert)' },
      { label: 'Nozzle material', value: 'Machined solid brass or stainless series 316' },
      { label: 'Piping spec', value: 'Seamless ASTM A106 Grade B Schedule 40/80 pipe run' },
      { label: 'Storage density', value: 'Up to 1.15 kg/L for FM-200 fill dynamic' },
      { label: 'System approvals', value: 'VdS approved, LPCB, UL 2166 safety certified' },
      { label: 'Cylinder gross weight', value: 'Over 210 kg complete with modular steel frame' }
    ]
  },
  {
    id: 'pillar-hydrant-double',
    name: 'Industrial Fire Hydrant',
    model: 'HYD-HEAVY-DN100',
    category: 'hydrants',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBldQamxoGO13jcZJwqtQuJHWc_QRnoedI_-_cQGz1cfKlbG_R7xhFK-DvJJEhaH79uZuW9OR0AEeqcn1oO9w7O8dIg2VkiaCItHIfJLlj82QwE9-zDWiNIL64LvnFNW4hDj6lVjUqB4FDjYvN0syhm20Axf_K1JQYJqVzyFKYMmN8jCTtlt_C_ijVPlc-kDxFsdbOoQdFJq4fM31mtNBWC48yd9YXBlPHcx1YHKzuk-hoBaAu5iSf0aDxiBcylsbdnugtz2PcSOEs3', // fallback layout
    certification: 'CE & FM APPROVED',
    description: 'Heavy duty, wet-barrel pillar fire hydrant designed for high-demand municipal, petroleum, and manufacturing water mains. Engineered to resist impact, corrosion, and extreme freezing temperatures.',
    specs: {
      agentType: 'Pressurized water supply',
      capacity: 'Flow up to 2500 L/min at 1.0 MPa',
      dischargeRange: 'Coupling outputs to standard fire hoses',
      dischargeTime: 'Continuous municipal flow feed',
      workingPressure: '1.6 MPa (16 bar)',
      temperatureRange: '-10°C to +65°C',
      regulatoryApproval: 'FM 1510, CE, AWWA C502 Standard',
      cylinderMaterial: 'Ductile Cast Iron (GGG50) / ASTM A536'
    },
    detailedSpecsList: [
      { label: 'Inlet connection', value: 'Flange DN100 (4 inch) PN16 standard drill' },
      { label: 'Outlets size', value: '2 x 2.5" BS 336 landing valves + 1 x 4" pumper outlet' },
      { label: 'Internal sealing', value: 'EPDM fully rubber encapsulated solid brass wedge' },
      { label: 'Impact protection', value: 'Breakable bronze shear pin safety flange system' },
      { label: 'Corrosion resistance', value: 'Internal and external fusion bonded epoxy resin coating' },
      { label: 'Valve stem', value: 'Stainless steel grade 420 with precision cold-rolled threads' },
      { label: 'Drainage setup', value: 'Auto-drain mechanism to prevent storage system frost freeze' },
      { label: 'Operational weight', value: '88 kg gross' }
    ]
  },
  {
    id: 'safety-gear-suit',
    name: 'Pro Armor bunker suit',
    model: 'PRO-GEAR-ALUM-V3',
    category: 'accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA460sbeZ8aIRDxwlYg2rE9YtLud-vTfJrlHivGkPqzhOv4TB77ZrmnrLGfPGvXKJFjftp1yoQv-8KhxlrcXh4L75E9gMBeLziPwzsyd13nWM1aHNTNbmSCQyQWXphebfoo-1JSxOYW1TumUmE8N4-NBjzpkn3tnAz1eww9qlQe5oICACvN0Y3NGu690UMP0DjsyxAgDmytJKY9h0kPbqVfr_FTrOzbkdfYRIo1an6KII2JaESW7gOQbtldRdsqW2NL4qG_3ljH8XI9', // fallback layout
    certification: 'EN 469 CLASS 2',
    description: 'Highly advanced multi-layer thermal protective suit designed for professional firefighters in industrial fire-combat operations. Fabric offers state-of-the-art breathability while maintaining severe flame deflection.',
    specs: {
      agentType: 'Aramid thermal barrier & Nomex shell',
      capacity: 'Multisize adjustable ergonomic comfort',
      dischargeRange: 'Insulation up to 1000°C radiant heat',
      dischargeTime: 'N/A',
      workingPressure: 'N/A',
      temperatureRange: '-40°C to +350°C prolonged exposure',
      regulatoryApproval: 'EN 469:2020 Level 2 compliant, NFPA 1971 approved',
      cylinderMaterial: 'N/A'
    },
    detailedSpecsList: [
      { label: 'Outer Shell Fabric', value: 'Nomex® Outershell (75% Nomex, 23% Kevlar, 2% Antistatic)' },
      { label: 'Moisture Barrier', value: 'PTFE membrane on aramid spunlace base (breathable comfort)' },
      { label: 'Thermal lining', value: 'Aramid felt quilted to 50% aramid / 50% viscose FR scrim' },
      { label: 'Stitching thread', value: 'Nomex heavy-duty flame retardant yarn throughout' },
      { label: 'Reflective tape', value: '3M™ Scotchlite™ flame resistant retroreflective layout (yellow/silver)' },
      { label: 'Zippers & Hooks', value: 'YKK brass heavy-duty quick release zippers' },
      { label: 'Weight safety ratio', value: 'Extremely lightweight, under 3.2 kg overall' },
      { label: 'Protection level', value: 'Mechanical strength index > 1500N tensile compliance' }
    ]
  }
];

export const factoryStations: FactoryStation[] = [
  {
    id: 'laser-cutting',
    name: 'Laser Precision Cutting Bed',
    title: 'High-Tech Laser Slicing Station',
    description: 'First production stage where high-tensile carbon steel sheets and seamless Cr-Mo steel conduits are cut to micrometer precision by a CNC controlled fiber laser.',
    fullDetail: 'Operating a 6kW dual-pallet fiber laser cutting system, this station processes premium DC04 carbon steel blanks with absolute zero thermal distortion. The CNC system dynamically calculates nested cylinder profiles to minimize material scrap to under 3.5%. Features integrated safety light curtains and automated suction dust extraction.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoPBEwvBmX8aNgOrgSfZmUvaBbyB8XtxXBZeqhasHavYDQwpODW_aSdbiavZJs7ylZa_HC9k3LfuAMKmeIZAqiORy3OQB_Se3UBvMibajdl4cCb_CxTsa4oy7QoEgYGR2pkB-ytcl5H39k9NQmYc70_A22s45J6XL4SAQKBNubYvodGtNK_hrZekyGwY-1Q9Q_wrx6sv90FvOPzDHvanJch-LIhnO_lIx9IX2XvRl-JLATGt8XzdlMoGteahQ4b1qmsOKEjBFRduD-',
    status: 'Operational',
    robotCount: 3,
    temperature: '22°C (Cutting head water-cooled to 18.5°C)',
    efficiency: '98.4%',
    metricLabel: 'Cuts / Hr',
    metricValue: '450 units'
  },
  {
    id: 'robotic-welding',
    name: 'Automated Robotic Welding Cell',
    title: 'Heavy Robotic Assembly & Joint Fusion',
    description: 'Industrial robotic arms perform flawless dual-ring seam welding on cylinder shells to guarantee structural pressure seals that comfortably survive burst-limit tests.',
    fullDetail: 'Equipped with six-axis precision welding robots running under active digital laser seam tracking. The station locks the cylinder dome and body in absolute concentric alignment before executing MIG/MAG gas-shielded deep penetration welds. Weld telemetry logs voltage, wire feed, and gas mix at 100Hz frequency.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoPBEwvBmX8aNgOrgSfZmUvaBbyB8XtxXBZeqhasHavYDQwpODW_aSdbiavZJs7ylZa_HC9k3LfuAMKmeIZAqiORy3OQB_Se3UBvMibajdl4cCb_CxTsa4oy7QoEgYGR2pkB-ytcl5H39k9NQmYc70_A22s45J6XL4SAQKBNubYvodGtNK_hrZekyGwY-1Q9Q_wrx6sv90FvOPzDHvanJch-LIhnO_lIx9IX2XvRl-JLATGt8XzdlMoGteahQ4b1qmsOKEjBFRduD-',
    status: 'Active',
    robotCount: 6,
    temperature: '26°C (Active Shielded Gas feed: Argon-CO2)',
    efficiency: '99.1%',
    metricLabel: 'Weld Speed',
    metricValue: '18 mm/sec'
  },
  {
    id: 'hydro-testing',
    name: 'Hydrostatic Pressure Testing Chamber',
    title: 'Precision Burst & Sealing Verification Panel',
    description: 'Every single cylinder produced is pressurized with water up to 25-30 bar (1.5x working limit) to verify zero structural leakage under regulatory EN3 requirements.',
    fullDetail: 'A high-stakes Quality Control gate where a rotating 12-station manifold injects water under controlled high pressure. Digital transducers measure expansion and pressure hold-levels over 30 seconds. Cylinders with a micro-drop of pressure deviation (<0.1 bar) are permanently rejected by the hydraulic lock system.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoPBEwvBmX8aNgOrgSfZmUvaBbyB8XtxXBZeqhasHavYDQwpODW_aSdbiavZJs7ylZa_HC9k3LfuAMKmeIZAqiORy3OQB_Se3UBvMibajdl4cCb_CxTsa4oy7QoEgYGR2pkB-ytcl5H39k9NQmYc70_A22s45J6XL4SAQKBNubYvodGtNK_hrZekyGwY-1Q9Q_wrx6sv90FvOPzDHvanJch-LIhnO_lIx9IX2XvRl-JLATGt8XzdlMoGteahQ4b1qmsOKEjBFRduD-',
    status: 'Operational',
    robotCount: 4,
    temperature: '19.5°C (Test medium: filtered industrial recycled water)',
    efficiency: '100.0%',
    metricLabel: 'P-Hold (max)',
    metricValue: '45.0 bar'
  },
  {
    id: 'powder-coating',
    name: 'Electrostatic Polyester Powder Painting Line',
    title: 'Anti-Corrosion Surface Finishing Tunnel',
    description: 'Finished steel cylinders receive a highly durable, high-visibility RAL3000 Red polyester powder coating baked at high temperature in a curing oven.',
    fullDetail: 'Cylinders pass through a multi-stage pre-treatment wash (surface degreasing and zinc-phosphating) and are then electrostatically sprayed with red resin powder. The assembly line carries them inside a gas-fired curing oven at 180-200°C for 22 minutes, forming an ultra-strong impact-proof protective shield.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoPBEwvBmX8aNgOrgSfZmUvaBbyB8XtxXBZeqhasHavYDQwpODW_aSdbiavZJs7ylZa_HC9k3LfuAMKmeIZAqiORy3OQB_Se3UBvMibajdl4cCb_CxTsa4oy7QoEgYGR2pkB-ytcl5H39k9NQmYc70_A22s45J6XL4SAQKBNubYvodGtNK_hrZekyGwY-1Q9Q_wrx6sv90FvOPzDHvanJch-LIhnO_lIx9IX2XvRl-JLATGt8XzdlMoGteahQ4b1qmsOKEjBFRduD-',
    status: 'Operational',
    robotCount: 2,
    temperature: '190°C (Curing Oven environment)',
    efficiency: '97.8%',
    metricLabel: 'Coated units',
    metricValue: '380 units/Hr'
  }
];

export const certificationsList: Certification[] = [
  {
    id: 'en3-standard',
    title: 'EN 3-7 European Fire Certification',
    authority: 'TÜV SÜD Deutschland AG',
    code: 'Cert: EN3-7:2004+A1:2007',
    description: 'Specifies the characteristics, performance requirements and test methods for portable fire extinguishers. High extinguishing rating requirements are verified through standard test fires.',
    standards: [
      'Class A Test Fire: Stacked softwood logs (14A, 27A, 43A benchmarks)',
      'Class B Test Fire: Flammable liquid blend of heptane and water (144B, 233B benchmarks)',
      'Electrical Conductivity assessment: Insulative rating up to 1000V at 1m distance'
    ],
    testParameters: [
      'Minimum discharge duration threshold compliance based on mass',
      'Operating temperature performance test at limit bounds (-30°C to +60°C)',
      'Dielectric safety verification'
    ],
    status: 'Fully Certified & Logged'
  },
  {
    id: 'ce-marking',
    title: 'Pressure Equipment Directive (PED)',
    authority: 'Apragaz A.S.B.L. Belgium',
    code: 'CE Mark: CE 0029 & CE 0036',
    description: 'Verifies safety, design, and manufacturing standards for pressurized tanks and cylinders. Restricts materials and manufacturing procedures to prevent sudden burst hazards under tension.',
    standards: [
      'Annex I Essential Safety Requirements for physical metallurgy and welds',
      '97/23/EC compliance transitioning to modern 2014/68/EU guidelines',
      'Manufacturing welding controls and X-ray beam joint inspection logs'
    ],
    testParameters: [
      'Material elongation limits validation (steel raw batch evaluation)',
      'Burst limit safety margins (> 2.5x working limit bounds verified)',
      'Ultrasonic inspection logs'
    ],
    status: 'Approved & Stamped'
  },
  {
    id: 'iso-certification',
    title: 'ISO 9001:2015 Quality Management',
    authority: 'Bureau Veritas Certification Holding SAS',
    code: 'ISO 9001:2015 - CN58941QQ',
    description: 'Ensures the manufacturing plant processes, tracking systems, material provenance logs, and calibration protocols follow rigorous standardized workflows for perfect consistency.',
    standards: [
      'Clause 8.4: Control of externally provided processes, materials, products, and services',
      'Clause 8.5: Traceability from raw steel coil to finished product serial number',
      'Clause 9.1: Customer feedback tracking and continuous machinery calibration metrics'
    ],
    testParameters: [
      'Annual modular calibration testing for welding robots and pressure gauges',
      'Raw supplier raw material certificates auditing (traceability verification)',
      'Non-conforming parts discard tracking index'
    ],
    status: 'Validated & Active'
  }
];

export const hazardConfigs = {
  server_room: {
    label: 'Data Center / Server Room',
    agent: 'Novec 1230 Clean Agent / FM-200',
    multiplier: 0.70, // kg of gas required per cubic meter
    nozzleFactor: 15, // cubic meters covered per discharge nozzle
    piping: 'Seamless Carbon Steel ASTM A106 Grade B (Sch 40) - 2 inch mains',
    standards: ['NFPA 2001 Standard on Clean Agent Fire Extinguishing Systems', 'ISO 14520-5 Gaseous Fire suppression designs']
  },
  chemical_storage: {
    label: 'Flammable Chemical Storage Vault',
    agent: 'Carbon Dioxide Total Flooding System',
    multiplier: 1.35,
    nozzleFactor: 10,
    piping: 'High-Pressure Heavy Wall Seamless Conduits (Sch 80) - 1.5 inch mains',
    standards: ['NFPA 12 Standard on Carbon Dioxide Extinguishing Systems', 'BS EN 15004-9 Gaseous medium specifications']
  },
  warehouse: {
    label: 'High-Piled Logistic Warehouse',
    agent: 'Dry Chemical ABC Automated Modular Flooding',
    multiplier: 0.45,
    nozzleFactor: 24,
    piping: 'Standard Schedule 40 Piping layout with corrosion protection',
    standards: ['NFPA 17 Standard for Dry Chemical Extinguishing Systems', 'EN 12094 Modular fire system guidelines']
  },
  cnc_workshop: {
    label: 'Automated Precision CNC Machining Works',
    agent: 'FM-200 Direct High-Pressure Localized System',
    multiplier: 0.62,
    nozzleFactor: 12,
    piping: 'High-Flex high strength stainless reinforced braided flex hoses',
    standards: ['NFPA 2001 Halocarbon Clean Agent designs', 'VdS 2381 Local asset suppression layout']
  },
  electrical_substation: {
    label: 'High Voltage Transformer / Substation Room',
    agent: 'IG-541 (Inergen) Gaseous Suppression',
    multiplier: 0.82,
    nozzleFactor: 18,
    piping: 'Heavy Steel High Pressure Tubing with cold-formed fittings',
    standards: ['NFPA 2001 Inert Gas Fire extinguishing designs', 'ISO 14520-15 Gaseous systems specifications']
  }
};
