import heroAgribusinessImg from "../assets/images/hero_agribusiness_landscape_1796661176113.jpg";
import sitePlanningImg from "../assets/images/agribusiness_site_planning_1796661175557.jpg";
import aquacultureFacilityImg from "../assets/images/commercial_aquaculture_facility_1796661176982.jpg";
import foodProcessingImg from "../assets/images/food_processing_value_addition_1796661178170.jpg";
import logisticsSupplyImg from "../assets/images/agro_logistics_supply_chain_1796661176914.jpg";
import capacityAcademyImg from "../assets/images/agribusiness_capacity_academy_1796661178391.jpg";
import riceFarmingImg from "../assets/images/rice-farming.jpg";
import fishHarvestImg from "../assets/images/ourbusinesses-1.png";
import paddyFieldImg from "../assets/images/ourbusinesses-2.png";
import smokedFishImg from "../assets/images/smoked-fish.jpg";
import EARTHEN_POND_IMG from "../assets/images/cva_earthen_pond_hq_1796724511437.jpg";
import COCONUT_NURSERY_IMG from "../assets/images/cva_coconut_nursery_hq_1796724514622.jpg";
import CONCRETE_FACILITY_IMG from "../assets/images/cva_concrete_facility_hq_1796724513285.jpg";
import TREE_NURSERY_IMG from "../assets/images/cva_tree_nursery_hq_1796724514056.jpg";
import FISH_HARVEST_TANK_IMG from "../assets/images/cva_fish_harvest_hq.jpg";
import PACKAGED_PRODUCE_IMG from "../assets/images/cva_packaged_produce_hq_1796724515215.jpg";
import FACILITY_CONSTRUCTION_IMG from "../assets/images/cva_facility_build_hq_1796724514008.jpg";
import POND_SPECIALISTS_IMG from "../assets/images/cva_pond_specialists_hq.jpg";

export const COMPANY_INFO = {
  name: "CVA Group",
  descriptor: "Agribusiness and Enterprise Development",
  tagline: "Building Value. Creating Impact.",
  operatingCompany: "CVA Multi Services Nigeria Limited",
  rcNumber: "RC: 1334003",
  address: "No. 4 Paradise Close, Iwofe, Port Harcourt, Rivers State, Nigeria",
  email: "info@cvagroup.com.ng",
  phones: ["+234 808 984 6715", "+234 703 375 4215"],
  website: "www.cvagroup.com.ng",
  websiteUrl: "https://www.cvagroup.com.ng",
  geographicFocus: "Port Harcourt, Rivers State, Nigeria — serving Nigeria and wider African markets",
  chairman: {
    name: "Chekwube Victor Azuka",
    title: "Chairman, CVA Group",
    summary:
      "As Chairman of CVA Group, Chekwube Victor Azuka leads the platform's corporate governance, strategic direction, and enterprise development mandate. Under his leadership, CVA Group focuses on structuring agricultural opportunities into disciplined, commercially viable agribusiness enterprises across Nigeria and wider African markets."
  }
};

export const IMAGES = {
  hero: heroAgribusinessImg,
  sitePlanning: sitePlanningImg,
  aquaculture: aquacultureFacilityImg,
  processing: foodProcessingImg,
  logistics: logisticsSupplyImg,
  academy: capacityAcademyImg,
  riceFarming: riceFarmingImg,
  fishHarvest: fishHarvestImg,
  paddyField: paddyFieldImg,
  smokedFish: smokedFishImg,
  earthenPond: EARTHEN_POND_IMG,
  coconutNursery: COCONUT_NURSERY_IMG,
  concreteFacility: CONCRETE_FACILITY_IMG,
  treeNursery: TREE_NURSERY_IMG,
  fishHarvestTank: FISH_HARVEST_TANK_IMG,
  packagedProduce: PACKAGED_PRODUCE_IMG,
  facilityConstruction: FACILITY_CONSTRUCTION_IMG,
  pondSpecialists: POND_SPECIALISTS_IMG
};

export const BUSINESS_DIVISIONS = [
  {
    id: "cva-agribusiness-development",
    title: "CVA Agribusiness Development",
    description:
      "Structuring agricultural opportunities through market assessment, feasibility review, business planning, and investment-readiness advisory.",
    image: COCONUT_NURSERY_IMG,
    alt: "Sprouting coconut palm seedlings organized in a commercial CVA nursery",
    link: "/services#agribusiness-development"
  },
  {
    id: "cva-agricultural-projects",
    title: "CVA Agricultural Projects",
    description:
      "Coordinating farm development planning, site assessment, agricultural infrastructure design, budgeting, and disciplined implementation monitoring.",
    image: CONCRETE_FACILITY_IMG,
    alt: "Indoor commercial concrete aquaculture tank facility with ventilated walls",
    link: "/services#agricultural-project-development"
  },
  {
    id: "cva-farms",
    title: "CVA Farms",
    description:
      "Advancing structured aquaculture, crop cultivation, and integrated farming operations built around reliable production systems.",
    image: EARTHEN_POND_IMG,
    alt: "Stocked commercial earthen catfish pond at CVA Farms",
    link: "/services#production-systems"
  },
  {
    id: "cva-value",
    title: "CVA Value",
    description:
      "Supporting agricultural processing, post-harvest value addition, product standards, and commercial packaging planning.",
    image: PACKAGED_PRODUCE_IMG,
    alt: "Fresh leafy green produce packed in CVA branded retail and wholesale bags",
    link: "/services#value-addition"
  },
  {
    id: "cva-market-access",
    title: "CVA Market Access & Distribution",
    description:
      "Connecting agricultural production to reliable commercial markets through commodity aggregation, off-taker coordination, and supply-chain structuring.",
    image: logisticsSupplyImg,
    alt: "Agricultural aggregation warehouse and logistics loading bay",
    link: "/services#value-addition"
  },
  {
    id: "cva-academy",
    title: "CVA Academy",
    description:
      "Delivering practical capacity-building support, farm operations training, and enterprise management readiness for sector operators.",
    image: capacityAcademyImg,
    alt: "Field capacity-building session on commercial crop management",
    link: "/services#business-advisory"
  }
];

export const SERVICES_DATA = [
  {
    id: "agribusiness-development",
    number: "01",
    title: "Agribusiness Development",
    summary:
      "We help promoters, investors, and agricultural entrepreneurs evaluate ideas rigorously and turn promising agricultural concepts into structured, bankable enterprise plans.",
    image: TREE_NURSERY_IMG,
    alt: "Commercial tree-crop seedling nursery developed under structured agricultural planning",
    deliverables: [
      "Opportunity assessment",
      "Preliminary market review",
      "Farm and agricultural project concept development",
      "Feasibility support",
      "Business planning",
      "Investment-readiness support"
    ]
  },
  {
    id: "agricultural-project-development",
    number: "02",
    title: "Agricultural Project Development",
    summary:
      "From site preparation to operational commissioning, we coordinate the technical, infrastructural, and financial building blocks required to execute agricultural projects cleanly.",
    image: FACILITY_CONSTRUCTION_IMG,
    alt: "Construction of reinforced concrete aquaculture tanks, central drainage, and PVC plumbing",
    deliverables: [
      "Farm development planning",
      "Site assessment coordination",
      "Agricultural infrastructure planning",
      "Project budgeting",
      "Implementation coordination",
      "Progress monitoring"
    ]
  },
  {
    id: "production-systems",
    number: "03",
    title: "Production Systems and Farm Operations Support",
    summary:
      "Sustainable commercial output depends on repeatable farm workflows. We work alongside project teams to establish practical aquaculture, crop, and integrated production systems.",
    image: EARTHEN_POND_IMG,
    alt: "Commercial earthen catfish pond stocked and managed under structured feeding routines",
    deliverables: [
      "Aquaculture and fish-farming advisory",
      "Crop and integrated-farming concepts",
      "Production planning",
      "Operational systems",
      "Capacity-building support"
    ]
  },
  {
    id: "value-addition",
    number: "04",
    title: "Value Addition and Market Access",
    summary:
      "Primary production achieves stronger margins when connected to processing and dependable buyers. We design practical processing pathways, aggregation structures, and market linkages.",
    image: PACKAGED_PRODUCE_IMG,
    alt: "CVA branded fresh agricultural produce packaged for market distribution",
    deliverables: [
      "Processing and value-addition assessment",
      "Product and packaging planning",
      "Market linkage",
      "Aggregation and off-taker coordination",
      "Distribution and supply-chain development"
    ]
  },
  {
    id: "business-advisory",
    number: "05",
    title: "Business Advisory and Enterprise Support",
    summary:
      "Beyond the farm gate, we support emerging and established agribusinesses with clear commercial strategy, operational diagnostics, and structured partnership growth.",
    image: sitePlanningImg,
    alt: "Agribusiness advisory specialists reviewing farm expansion plans on site",
    deliverables: [
      "Business diagnostics",
      "Market research",
      "Business model development",
      "Commercial strategy",
      "Partnership development",
      "Business process improvement"
    ]
  }
];

export const APPROACH_STAGES = [
  {
    step: "01",
    title: "Understand",
    description:
      "Clarify the promoter's commercial objectives, resource realities, target markets, and regional operating context before committing capital."
  },
  {
    step: "02",
    title: "Assess",
    description:
      "Evaluate site suitability, market demand, value-chain economics, technical requirements, and operational risks objectively."
  },
  {
    step: "03",
    title: "Design",
    description:
      "Structure the enterprise model, production system, infrastructure layout, project budget, and commercial off-take pathway."
  },
  {
    step: "04",
    title: "Develop",
    description:
      "Coordinate site works, agricultural infrastructure build-out, input sourcing, operational workflows, and team readiness."
  },
  {
    step: "05",
    title: "Produce",
    description:
      "Support disciplined crop, aquaculture, and integrated production cycles guided by clear operational systems and monitoring."
  },
  {
    step: "06",
    title: "Connect",
    description:
      "Link output to processing, value addition, commodity aggregation, off-takers, and structured distribution channels."
  },
  {
    step: "07",
    title: "Improve and Scale",
    description:
      "Review operational performance, refine unit economics, strengthen enterprise processes, and prepare for sustainable expansion."
  }
];

export const WHY_CHOOSE_CVA = [
  {
    number: "01",
    title: "Agribusiness-Centred Perspective",
    description:
      "Every engagement begins with the realities of agricultural production, seasonality, and rural-to-urban value chains rather than generic corporate templates."
  },
  {
    number: "02",
    title: "Business and Commercial Approach",
    description:
      "We treat agriculture as a disciplined commercial enterprise—aligning feasibility, budgeting, operational efficiency, and margin sustainability."
  },
  {
    number: "03",
    title: "Connected Value-Chain Thinking",
    description:
      "From site assessment and primary production through value addition and market access, we design solutions where every link reinforces the next."
  },
  {
    number: "04",
    title: "Practical Sector Experience",
    description:
      "Our work spans aquaculture, crop systems, post-harvest handling, aggregation, and enterprise operations across Nigerian market conditions."
  },
  {
    number: "05",
    title: "Collaborative Project Delivery",
    description:
      "We partner closely with investors, landowners, operators, and institutional stakeholders to coordinate execution with shared accountability."
  }
];

export const CORE_VALUES = [
  {
    title: "Integrity",
    description:
      "Conducting every assessment, partnership, and commercial transaction with transparency and ethical responsibility."
  },
  {
    title: "Commercial Discipline",
    description:
      "Grounding agricultural initiatives in sound unit economics, realistic budgeting, and measurable business viability."
  },
  {
    title: "Excellence",
    description:
      "Maintaining high operational, technical, and advisory standards across planning, production, and value-chain execution."
  },
  {
    title: "Collaboration",
    description:
      "Working constructively with farmers, investors, technical specialists, and market off-takers to achieve shared outcomes."
  },
  {
    title: "Innovation",
    description:
      "Applying practical modern production methods, structured systems, and improved post-harvest processes where they create real value."
  },
  {
    title: "Sustainability",
    description:
      "Building resilient agricultural enterprises that protect land and water resources while supporting long-term economic livelihoods."
  },
  {
    title: "Accountability",
    description:
      "Taking clear ownership of milestones, operational monitoring, and commitments made to partners and stakeholders."
  }
];

export const GALLERY_ITEMS = [
  {
    id: "concrete-aquaculture-facility",
    title: "Completed Aquaculture Tank Facility",
    category: "Agricultural Projects",
    caption: "Covered indoor concrete rearing ponds designed for controlled water exchange and commercial fish production.",
    image: CONCRETE_FACILITY_IMG,
    alt: "Indoor commercial concrete aquaculture facility filled with water"
  },
  {
    id: "facility-construction-plumbing",
    title: "Aquaculture Civil Works & Plumbing",
    category: "Agricultural Projects",
    caption: "Reinforced concrete tank walls, central drainage channel, and PVC water piping installed during project build-out.",
    image: FACILITY_CONSTRUCTION_IMG,
    alt: "Concrete aquaculture tanks under construction with central drainage and plumbing lines"
  },
  {
    id: "earthen-catfish-pond",
    title: "Commercial Earthen Catfish Pond",
    category: "Production Systems",
    caption: "Open earthen pond stocked at commercial density and managed under disciplined feeding and water routines.",
    image: EARTHEN_POND_IMG,
    alt: "Open earthen catfish pond actively stocked with fish"
  },
  {
    id: "high-density-fish-harvest",
    title: "High-Density Rearing & Harvest Tank",
    category: "Production Systems",
    caption: "Mature catfish stock ready for grading, post-harvest handling, and commercial market off-take.",
    image: FISH_HARVEST_TANK_IMG,
    alt: "Concrete fish tank densely stocked with harvest-size catfish"
  },
  {
    id: "broodstock-pond-operations",
    title: "Broodstock Selection & Pond Operations",
    category: "Farm Operations",
    caption: "Aquaculture specialists conducting hands-on fish handling and broodstock inspection in active farm ponds.",
    image: POND_SPECIALISTS_IMG,
    imageClass: "cva-img-upper",
    alt: "Two aquaculture team members standing in a pond holding large live fish broodstock"
  },
  {
    id: "cva-packaged-produce",
    title: "CVA Branded Produce Packaging",
    category: "Value Addition",
    caption: "Fresh leafy green vegetables sorted and packed under the CVA Farms quality label for retail and institutional buyers.",
    image: PACKAGED_PRODUCE_IMG,
    alt: "Packaged fresh green vegetables bearing CVA Farms quality branding"
  },
  {
    id: "coconut-seedling-nursery",
    title: "Coconut Palm Seedling Nursery",
    category: "Crop Development",
    caption: "Healthy sprouted coconut seednuts raised for commercial plantation establishment and outgrower supply.",
    image: COCONUT_NURSERY_IMG,
    alt: "Rows of sprouted coconut palm seedlings in a farm nursery"
  },
  {
    id: "plantation-crop-nursery",
    title: "Shaded Tree-Crop Nursery Operations",
    category: "Crop Development",
    caption: "Poly-bagged perennial tree-crop seedlings managed under shade to ensure strong field establishment.",
    image: TREE_NURSERY_IMG,
    alt: "Dense shaded nursery of healthy green tree-crop seedlings"
  }
];

export const EDITORIAL_INSIGHTS = [
  {
    id: "structuring-bankable-agribusiness-projects",
    filterGroup: "Business Insights",
    category: "Business Insights",
    date: "Advisory Brief",
    readTime: "4 min read",
    title: "Structuring Agricultural Opportunities into Commercially Viable Enterprises",
    excerpt:
      "Why disciplined feasibility review, realistic project budgeting, and connected off-take planning must precede capital deployment in Nigerian agribusiness.",
    image: FACILITY_CONSTRUCTION_IMG,
    alt: "Concrete aquaculture tank infrastructure under construction with central drainage",
    body: [
      "Across Nigeria and wider African agricultural markets, strong natural demand for food and industrial inputs does not automatically translate into profitable farm enterprises. Many agricultural initiatives struggle not because the underlying commodity lacks demand, but because project design stops at primary cultivation.",
      "A commercially viable agribusiness requires an integrated blueprint before land clearing or tank construction begins. That starts with an objective opportunity assessment and preliminary market review—clarifying target buyers, seasonal pricing dynamics, input availability, and logistics realities.",
      "At CVA Group, project development connects site assessment coordination and agricultural infrastructure planning directly to realistic project budgeting and operational systems. When production capacity, working capital, and market access are planned as a single system, promoters gain clearer visibility over timelines, risks, and long-term commercial sustainability."
    ]
  },
  {
    id: "commercial-aquaculture-operational-discipline",
    filterGroup: "Business Insights",
    category: "Business Insights",
    date: "Operations Brief",
    readTime: "4 min read",
    title: "Operational Systems in Commercial Aquaculture and Integrated Farming",
    excerpt:
      "How water quality routines, feed conversion tracking, and structured production scheduling support consistent fish-farming performance.",
    image: FISH_HARVEST_TANK_IMG,
    alt: "Commercial concrete rearing tank densely stocked with mature catfish",
    body: [
      "Aquaculture remains one of the fastest-growing segments of commercial protein production in Nigeria, yet farm profitability is highly sensitive to daily operational discipline. Feed efficiency, water exchange schedules, stocking density, and biosecurity determine whether a cycle meets commercial targets.",
      "Moving from informal pond management to structured production systems requires clear standard operating procedures, regular biometric sampling, and accurate input record-keeping. Integrating aquaculture with complementary crop systems can also improve resource efficiency where site conditions allow.",
      "Through CVA Farms and Production Systems Support, advisory engagements focus on practical workflows—helping farm operators plan stocking cycles, structure team responsibilities, and align harvest schedules with reliable buyers."
    ]
  },
  {
    id: "value-addition-and-aggregation-linkages",
    filterGroup: "Business Insights",
    category: "Business Insights",
    date: "Value Chain Brief",
    readTime: "3 min read",
    title: "Connecting Farm Production to Value Addition and Structured Market Access",
    excerpt:
      "Reducing post-harvest losses and strengthening commercial resilience through processing assessment, packaging planning, and off-taker coordination.",
    image: PACKAGED_PRODUCE_IMG,
    alt: "CVA branded packaged fresh leafy produce ready for market distribution",
    body: [
      "Selling raw commodities at the farm gate immediately after harvest often exposes producers to peak-supply price pressure and high post-harvest spoilage. Structured value addition and coordinated market access address both constraints together.",
      "Assessing whether to clean, dry, mill, smoke, or package agricultural output requires evaluating processing costs alongside genuine buyer specifications. Equally important is organizing aggregation volumes so processors and institutional off-takers can rely on consistent quality and delivery schedules.",
      "CVA Value and CVA Market Access & Distribution bridge this gap by aligning post-harvest planning, packaging standards, aggregation logistics, and commercial off-taker relationships into a cohesive value chain."
    ]
  },
  {
    id: "indoor-concrete-aquaculture-infrastructure",
    filterGroup: "Project Updates",
    category: "Project Updates",
    date: "Infrastructure Focus",
    readTime: "3 min read",
    title: "Engineered Concrete Hatchery and Rearing Facilities for Year-Round Aquaculture",
    excerpt:
      "How purpose-built concrete ponds, ventilated housing, and central drainage networks improve water stewardship and harvest predictability.",
    image: CONCRETE_FACILITY_IMG,
    alt: "Indoor commercial concrete aquaculture tank facility filled with water",
    body: [
      "Reliable commercial aquaculture depends heavily on physical farm infrastructure. Poor pond sealing, inadequate drainage slopes, and unplanned plumbing layouts create recurring water-quality bottlenecks and unnecessary maintenance expenses once stocking begins.",
      "Covered concrete tank facilities—combining ventilated block walls, daylight roof trusses, dedicated PVC supply manifolds, and central effluent drainage channels—allow farm teams to monitor stocking density, water exchange, and grading systematically across seasons.",
      "Through CVA Agricultural Projects, infrastructure planning and civil implementation monitoring ensure pond geometry, water capacity, and workflow layout support sustainable commercial production from day one."
    ]
  },
  {
    id: "tree-crop-and-coconut-nursery-establishment",
    filterGroup: "Project Updates",
    category: "Project Updates",
    date: "Crop Development",
    readTime: "3 min read",
    title: "Building High-Survival Perennial Tree-Crop and Coconut Nurseries",
    excerpt:
      "Why disciplined seedling selection, shaded nursery management, and phased land preparation anchor viable plantation ventures.",
    image: COCONUT_NURSERY_IMG,
    alt: "Rows of sprouted coconut palm seedlings in a commercial nursery",
    body: [
      "Long-cycle tree crops such as coconut and plantation perennials require patient, disciplined establishment long before field transplanting. Weak planting material or uneven nursery care reduces field survival rates and delays commercial maturity.",
      "Structured nursery operations focus on uniform seednut selection, clean moisture management, regulated shade protection, and timely culling prior to field layout. Pairing nursery readiness with soil and land preparation keeps planting schedules aligned with optimal rainfall windows.",
      "CVA Group supports agricultural promoters and farm managers in planning nursery budgets, operational routines, and downstream market pathways for perennial crop enterprises."
    ]
  },
  {
    id: "cva-group-integrated-port-harcourt-platform",
    filterGroup: "Company Announcements",
    category: "Company Announcements",
    date: "Corporate Overview",
    readTime: "3 min read",
    title: "Advancing Structured Agribusiness Development Across Nigeria and Africa",
    excerpt:
      "Operating from Port Harcourt, Rivers State, CVA Multi Services Nigeria Limited aligns six specialized business divisions across the agricultural value chain.",
    image: EARTHEN_POND_IMG,
    alt: "Commercial earthen catfish pond operated under structured CVA farm systems",
    body: [
      "CVA Group operates through CVA Multi Services Nigeria Limited (RC: 1334003) from Port Harcourt, Rivers State, with a clear mandate: turning under-structured agricultural potential into disciplined, commercially viable enterprises across Nigeria and wider African markets.",
      "Under the leadership of Chairman Chekwube Victor Azuka, the platform integrates six complementary categories—CVA Agribusiness Development, CVA Agricultural Projects, CVA Farms, CVA Value, CVA Market Access & Distribution, and CVA Academy—so promoters and partners do not face fragmented advisory or disconnected farm operations.",
      "From initial feasibility reviews and agricultural infrastructure coordination to active pond production, packaged food value addition, and capacity building, our team welcomes project enquiries from investors, landowners, and institutional stakeholders."
    ]
  },
  {
    id: "nigerian-aquaculture-and-value-chain-demand",
    filterGroup: "Industry Updates",
    category: "Industry Updates",
    date: "Sector Perspective",
    readTime: "3 min read",
    title: "Growing Demand for Structured Aquaculture and Packaged Farm Produce in Nigeria",
    excerpt:
      "Urban food demand across Port Harcourt and major Nigerian cities continues to favor producers who combine reliable supply with clean post-harvest packaging.",
    image: TREE_NURSERY_IMG,
    alt: "Shaded commercial plantation tree-crop nursery supporting structured agriculture",
    body: [
      "Across Nigeria's urban centers, institutional buyers, food processors, and retail households increasingly prioritize consistent supply, hygienic handling, and predictable product grading over informal spot-market purchasing.",
      "This shift creates clear commercial advantages for structured aquaculture enterprises and organized crop-nursery operators that plan stocking, water stewardship, harvest timing, and branded packaging as connected stages.",
      "By bridging production support with aggregation and value-chain advisory, CVA Group helps agricultural ventures meet the operational reliability required by modern domestic and regional food markets."
    ]
  }
];
