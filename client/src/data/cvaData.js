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
  smokedFish: smokedFishImg
};

export const BUSINESS_DIVISIONS = [
  {
    id: "cva-agribusiness-development",
    title: "CVA Agribusiness Development",
    description:
      "Structuring agricultural opportunities through market assessment, feasibility review, business planning, and investment-readiness advisory.",
    image: sitePlanningImg,
    alt: "Agribusiness specialists reviewing commercial farm layout plans on site",
    link: "/services#agribusiness-development"
  },
  {
    id: "cva-agricultural-projects",
    title: "CVA Agricultural Projects",
    description:
      "Coordinating farm development planning, site assessment, agricultural infrastructure design, budgeting, and disciplined implementation monitoring.",
    image: heroAgribusinessImg,
    alt: "Commercial agricultural estate with irrigated fields, aquaculture ponds, and storage facilities",
    link: "/services#agricultural-project-development"
  },
  {
    id: "cva-farms",
    title: "CVA Farms",
    description:
      "Advancing structured aquaculture, crop cultivation, and integrated farming operations built around reliable production systems.",
    image: aquacultureFacilityImg,
    alt: "Modern commercial aquaculture facility with circular rearing tanks",
    link: "/services#production-systems"
  },
  {
    id: "cva-value",
    title: "CVA Value",
    description:
      "Supporting agricultural processing, post-harvest value addition, product standards, and commercial packaging planning.",
    image: foodProcessingImg,
    alt: "Clean industrial grain cleaning and food processing facility",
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
    image: sitePlanningImg,
    alt: "Agribusiness development specialists evaluating site plans in the field",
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
    image: heroAgribusinessImg,
    alt: "Integrated commercial farmland and agricultural project infrastructure",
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
    image: aquacultureFacilityImg,
    alt: "Structured aquaculture tanks and water management system",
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
    image: foodProcessingImg,
    alt: "Modern food processing and value-addition equipment",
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
    image: logisticsSupplyImg,
    alt: "Agricultural commodity warehouse and commercial distribution coordination",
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
    id: "integrated-estate",
    title: "Commercial Agricultural Infrastructure",
    category: "Agricultural Projects",
    caption: "Coordinated land preparation, irrigation channels, aquaculture ponds, and on-site storage facilities.",
    image: heroAgribusinessImg,
    alt: "Aerial view of commercial agricultural plots, ponds, and storage warehouses"
  },
  {
    id: "site-assessment",
    title: "Field Site Assessment & Planning",
    category: "Agribusiness Development",
    caption: "On-site technical evaluation of farm boundaries, water access, and infrastructure layout.",
    image: sitePlanningImg,
    alt: "Agribusiness specialists reviewing farm layout plans outdoors"
  },
  {
    id: "aquaculture-tanks",
    title: "Structured Aquaculture Facilities",
    category: "Production Systems",
    caption: "Covered concrete fish-rearing tanks engineered for controlled water management and commercial yield.",
    image: aquacultureFacilityImg,
    alt: "Rows of circular concrete aquaculture rearing tanks under a steel roof"
  },
  {
    id: "value-addition",
    title: "Agro-Processing & Value Addition",
    category: "Value Addition",
    caption: "Hygienic grain cleaning, milling, and standardized packaging systems for commercial markets.",
    image: foodProcessingImg,
    alt: "Stainless steel grain milling and packaging equipment"
  },
  {
    id: "supply-chain",
    title: "Aggregation & Market Distribution",
    category: "Market Access",
    caption: "Organized commodity storage and regional transport coordination linking farms to buyers.",
    image: logisticsSupplyImg,
    alt: "Agricultural commodity depot and cargo distribution truck"
  },
  {
    id: "capacity-building",
    title: "Field Training & Operations Support",
    category: "Capacity Development",
    caption: "Hands-on agronomic and enterprise instruction equipping farm teams with practical systems.",
    image: capacityAcademyImg,
    alt: "Instructor leading an agricultural field training session with young operators"
  },
  {
    id: "rice-cultivation",
    title: "Irrigated Crop Cultivation",
    category: "Production Systems",
    caption: "Structured paddy cultivation focused on water stewardship and consistent crop development.",
    image: riceFarmingImg,
    alt: "Irrigated green rice terraces in daylight"
  },
  {
    id: "aquaculture-harvest",
    title: "Fishery Handling & Post-Harvest Care",
    category: "Value Addition",
    caption: "Fresh fishery harvest handling designed to preserve quality prior to processing or market delivery.",
    image: fishHarvestImg,
    alt: "Fresh fish harvest preserved in ice crate"
  }
];

export const EDITORIAL_INSIGHTS = [
  {
    id: "structuring-bankable-agribusiness-projects",
    category: "Project Development",
    date: "Reference Brief",
    readTime: "4 min read",
    title: "Structuring Agricultural Opportunities into Commercially Viable Enterprises",
    excerpt:
      "Why disciplined feasibility review, realistic project budgeting, and connected off-take planning must precede capital deployment in Nigerian agribusiness.",
    image: sitePlanningImg,
    alt: "Agribusiness project specialists reviewing site plans on a farm",
    body: [
      "Across Nigeria and wider African agricultural markets, strong natural demand for food and industrial inputs does not automatically translate into profitable farm enterprises. Many agricultural initiatives struggle not because the underlying commodity lacks demand, but because project design stops at primary cultivation.",
      "A commercially viable agribusiness requires an integrated blueprint before land clearing or tank construction begins. That starts with an objective opportunity assessment and preliminary market review—clarifying target buyers, seasonal pricing dynamics, input availability, and logistics realities.",
      "At CVA Group, project development connects site assessment coordination and agricultural infrastructure planning directly to realistic project budgeting and operational systems. When production capacity, working capital, and market access are planned as a single system, promoters gain clearer visibility over timelines, risks, and long-term commercial sustainability."
    ]
  },
  {
    id: "commercial-aquaculture-operational-discipline",
    category: "Production Systems",
    date: "Reference Brief",
    readTime: "4 min read",
    title: "Operational Systems in Commercial Aquaculture and Integrated Farming",
    excerpt:
      "How water quality routines, feed conversion tracking, and structured production scheduling support consistent fish-farming performance.",
    image: aquacultureFacilityImg,
    alt: "Commercial aquaculture facility with organized fish rearing tanks",
    body: [
      "Aquaculture remains one of the fastest-growing segments of commercial protein production in Nigeria, yet farm profitability is highly sensitive to daily operational discipline. Feed efficiency, water exchange schedules, stocking density, and biosecurity determine whether a cycle meets commercial targets.",
      "Moving from informal pond management to structured production systems requires clear standard operating procedures, regular biometric sampling, and accurate input record-keeping. Integrating aquaculture with complementary crop systems can also improve resource efficiency where site conditions allow.",
      "Through CVA Farms and Production Systems Support, advisory engagements focus on practical workflows—helping farm operators plan stocking cycles, structure team responsibilities, and align harvest schedules with reliable buyers."
    ]
  },
  {
    id: "value-addition-and-aggregation-linkages",
    category: "Market Access",
    date: "Reference Brief",
    readTime: "3 min read",
    title: "Connecting Farm Production to Value Addition and Structured Market Access",
    excerpt:
      "Reducing post-harvest losses and strengthening commercial resilience through processing assessment, packaging planning, and off-taker coordination.",
    image: logisticsSupplyImg,
    alt: "Agricultural commodity warehouse and logistics loading bay",
    body: [
      "Selling raw commodities at the farm gate immediately after harvest often exposes producers to peak-supply price pressure and high post-harvest spoilage. Structured value addition and coordinated market access address both constraints together.",
      "Assessing whether to clean, dry, mill, smoke, or package agricultural output requires evaluating processing costs alongside genuine buyer specifications. Equally important is organizing aggregation volumes so processors and institutional off-takers can rely on consistent quality and delivery schedules.",
      "CVA Value and CVA Market Access & Distribution bridge this gap by aligning post-harvest planning, packaging standards, aggregation logistics, and commercial off-taker relationships into a cohesive value chain."
    ]
  }
];
