export interface TeamMember {
  id: string;
  name: string;
  shortName: string;
  matricNo: string;
  role: string;
  department: string;
  avatarSrc: string;
  targetRevenueRm: number;
  targetBoxes: number;
  responsibilities: string[];
  contributionHighlight: string;
  keyMilestone: string;
}

export interface BmcBlock {
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export interface CostItem {
  item: string;
  quantity: string;
  costRm: number;
}

export interface RiskItem {
  number: string;
  title: string;
  riskDescription: string;
  mitigation: string;
}

export interface GalleryAsset {
  id: string;
  title: string;
  category: 'Product' | 'Promotional' | 'Business & Data' | 'Survey';
  caption: string;
  imageSrc: string;
  aspect: 'square' | 'portrait' | 'landscape';
}

export interface SurveyQuestion {
  id: string;
  question: string;
  totalResponses: number;
  imageSrc: string;
  findings: { label: string; value: string; sharePercent: number }[];
}

export const COURSE_INFO = {
  university: 'Universiti Malaysia Sabah (UMS)',
  courseCode: 'UW00302',
  courseTitle: 'Fundamentals of Entrepreneurship',
  section: 'Section 15',
  group: 'Group 1',
  lecturer: 'Dr. Dyana Chang Mui Ling',
  reportDate: '18 November 2026',
  companyName: 'Marbly Danza',
  tagline: 'Every Bite Makes You Dance',
  brandSubtitle: 'Batik Dance Empire',
  productName: 'Classic Kek Batik',
  pricePerBoxRm: 4,
  exactUnitPriceRm: 4.03,
  slicesPerBox: 4,
  targetBoxes: 263,
  targetRevenueRm: 1050,
  targetPerMemberRm: 150,
};

export const CONTACT_INFO = {
  phoneDisplay: '011-1208-2692',
  whatsappNumber: '601112082692',
  whatsappDisplay: '+60 11-1208-2692',
  instagramHandle: '@marblydanza.',
  instagramUrl: 'https://www.instagram.com/invites/contact/?utm_content=abzghen&rpxt=tlh0z9s9ax16',
  tiktokHandle: '@marblydanza',
  tiktokUrl: 'https://www.tiktok.com/@marblydanza?_r=1&_t=ZS-9BQCl21sNb2',
  facebookLabel: 'Marbly Danza Facebook',
  facebookUrl: 'https://www.facebook.com/share/1FRu8WNHE9/',
  codAreas: ['UMS Campus', '1Borneo Hypermall (Tower A / B / C)'],
  codDeliveryFeeRm: 1,
  pickupPoints: [
    'Lobby Tower A (1Borneo)',
    'Kafe TPAR (UMS)',
    'Depan Block KN (UMS)',
    'Faculty of Science & Natural Resources (FST)',
  ],
};

export const VISION_MISSION_OBJECTIVES = {
  objectives:
    'Introducing Kek Batik by Marbly Danza as a sweet, affordable dessert with high quality that not only satisfies tastebuds but is also pleasing in aspects of customer service, delivery, and post-order experience.',
  mission:
    'To be a sweet dessert for our customers and satisfy our customers with excellent customer service.',
  vision: [
    'Selling delicious Kek Batik from trusted vendors',
    'Offering excellent customer service at every touchpoint',
    'Operating an order and delivery system that is smooth and efficient',
  ],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'iqbal',
    name: 'Mohd. Iqbal Bin Jahamin',
    shortName: 'Iqbal',
    matricNo: 'BS25110016',
    role: 'Leader / CEO',
    department: 'Executive Leadership',
    avatarSrc: '/images/member-iqbal.jpg',
    targetRevenueRm: 150,
    targetBoxes: 38,
    responsibilities: [
      'Determines and assigns clear roles for each team member across operations.',
      'Establishes a conducive environment to create effective teamwork across Section 15 Group 1.',
      'Ensures the business operates strictly according to Marbly Danza’s vision, mission, and objectives.',
    ],
    contributionHighlight:
      'Coordinated the 7-member launch roadmap, aligned supplier schedules, and chaired weekly sprint check-ins balanced around lecture timetables.',
    keyMilestone: 'Led team alignment for the 263-box (RM1,050) Group 1 sales target.',
  },
  {
    id: 'mashita',
    name: 'Dayang Nur Mashita Binti Asli',
    shortName: 'Mashita',
    matricNo: 'BS25110048',
    role: 'Co-Leader',
    department: 'Executive Operations',
    avatarSrc: '/images/member-mashita.jpg',
    targetRevenueRm: 150,
    targetBoxes: 38,
    responsibilities: [
      'Supports the Leader/CEO in coordinating daily operational decisions and team execution.',
      'Oversees cross-team workflow between supplier procurement, slicing, and order fulfillment.',
      'Steps in to manage contingencies and ensure customer service standards remain consistent.',
    ],
    contributionHighlight:
      'Bridged daily operations between procurement from Papar and campus distribution checkpoints at UMS and 1Borneo.',
    keyMilestone: 'Established the shared task schedule balancing academic deadlines and batch deliveries.',
  },
  {
    id: 'elvira',
    name: 'Elvira Frenncy Jaindon',
    shortName: 'Elvira',
    matricNo: 'BS25110085',
    role: 'Secretary / Documentation',
    department: 'Documentation & Records',
    avatarSrc: '/images/member-elvira.jpg',
    targetRevenueRm: 150,
    targetBoxes: 38,
    responsibilities: [
      'Ensures all business documents, BMC records, and order logs are kept well and accurately recorded.',
      'Deals with paperwork and reaches out to the appropriate persons or stakeholders when necessary.',
      'Records any delivery schedule adjustments immediately so customers are informed promptly.',
    ],
    contributionHighlight:
      'Compiled the complete 15-page UW00302 BMC Written Report and maintained verified customer order logs to prevent fraud.',
    keyMilestone: 'Documented the 65-response customer preference survey and risk contingency protocols.',
  },
  {
    id: 'emerald',
    name: 'Emerald Engelbert',
    shortName: 'Emerald',
    matricNo: 'BS25110069',
    role: 'Treasurer / Finance',
    department: 'Finance & Pricing',
    avatarSrc: '/images/member-emerald.jpg',
    targetRevenueRm: 150,
    targetBoxes: 38,
    responsibilities: [
      'Keeps accurate finance records across supplier purchases, packaging expenses, and COD charges.',
      'Records all daily customer transactions and tracks batch-by-batch sales revenue.',
      'Creates financial statements and evaluates unit economics after every sales batch.',
    ],
    contributionHighlight:
      'Engineered the 23-box per loyang cost model (RM66.21 batch cost, RM2.88 unit cost, 40% markup at RM4.03/box).',
    keyMilestone: 'Validated unit pricing at RM4/box to achieve RM150 per-member revenue viability.',
  },
  {
    id: 'sheila',
    name: 'Nursheila Binti Norhasmawi',
    shortName: 'Sheila',
    matricNo: 'BS25110039',
    role: 'AJK Logistics',
    department: 'Logistics & Inventory',
    avatarSrc: '/images/member-sheila.jpg',
    targetRevenueRm: 150,
    targetBoxes: 38,
    responsibilities: [
      'Helps with production by moving the team efficiently to portion, pack, and sell products.',
      'Keeps real-time tabs on total units available per batch (23 boxes per loyang).',
      'Coordinates COD handoffs and self-pickup booths across Lobby Tower A, Kafe TPAR, Block KN, and FST.',
    ],
    contributionHighlight:
      'Managed food-grade container hygiene, 4-slice portioning consistency, and on-time COD transport from Papar to 1Borneo.',
    keyMilestone: 'Structured zero-spoilage storage and dual COD/pickup fulfillment routes.',
  },
  {
    id: 'adrina',
    name: 'Adrina Elvy Binti Madrin',
    shortName: 'Adrina',
    matricNo: 'BS24110380',
    role: 'AJK Multimedia',
    department: 'Creative & Visual Media',
    avatarSrc: '/images/member-adrina.jpg',
    targetRevenueRm: 150,
    targetBoxes: 38,
    responsibilities: [
      'Creates engaging and attractive visual media to spread product information across platforms.',
      'Highlights Kek Batik features and benefits to attract potential student and public buyers.',
      'Designs promotional posters, brand logo visuals, and social media creatives.',
    ],
    contributionHighlight:
      'Designed the Marbly Danza crest logo, the "Every Bite Makes You Dance" campaign poster, and the QR order poster.',
    keyMilestone: 'Built cohesive brand identity across TikTok, Instagram, Facebook, and Google Sites.',
  },
  {
    id: 'esther',
    name: 'Esthervera Leis@Lois',
    shortName: 'Esther',
    matricNo: 'BS25110041',
    role: 'AJK Marketing',
    department: 'Marketing & Customer Care',
    avatarSrc: '/images/member-esther.jpg',
    targetRevenueRm: 150,
    targetBoxes: 38,
    responsibilities: [
      'Promotes Kek Batik products across campus communities and digital channels to reach more buyers.',
      'Serves as the primary customer contact point for placing orders via WhatsApp and social platforms.',
      'Acts as the person-in-charge for customer service, pre-order confirmations, and post-order feedback.',
    ],
    contributionHighlight:
      'Led customer outreach across UMS residential colleges and 1Borneo, turning 65 survey respondents into repeat buyers.',
    keyMilestone: 'Managed direct WhatsApp order intake (011-1208-2692) and post-order feedback loops.',
  },
];

export const BMC_ELEMENTS: BmcBlock[] = [
  {
    number: '01',
    title: 'Value Propositions',
    summary: 'Affordable, crave-worthy chocolate indulgence tailored for busy campus life.',
    items: [
      'Rich chocolate flavor and crunchy biscuit texture at an affordable RM4 per box.',
      'Ready-to-eat in convenient 4-slice portioned food-grade containers with paper doilies.',
      'Easy online ordering via WhatsApp and Google Form when campus cafés lack dessert options.',
      'Attentive customer service, clear order updates, and dependable delivery.',
    ],
  },
  {
    number: '02',
    title: 'Customer Segments',
    summary: 'Focused on sweet-snack seekers around UMS and Kota Kinabalu.',
    items: [
      'UMS students across KKTF, KKTM, KKTPAR, KKN, and KKAKF residential colleges.',
      '1Borneo Hypermall residents (Tower A, B, and C — 44.6% of surveyed audience).',
      'Local villagers, family members, friends, and the general public.',
    ],
  },
  {
    number: '03',
    title: 'Channels',
    summary: 'Social discovery paired with direct WhatsApp ordering and flexible collection.',
    items: [
      'Awareness & promotion via Facebook, TikTok (@marblydanza), Instagram (@marblydanza.), and posters.',
      'Direct order intake and enquiries through WhatsApp (011-1208-2692) and Google Form.',
      'Fulfillment via Cash on Delivery (UMS & 1Borneo) or Self-Pickup (Tower A, Kafe TPAR, Block KN, FST).',
    ],
  },
  {
    number: '04',
    title: 'Customer Relationships',
    summary: 'Trust built through consistent product quality and personal communication.',
    items: [
      'Maintaining strict freshness, crispness, and clean food-grade presentation.',
      'Collecting customer feedback via post-order surveys on taste, price, delivery, and packaging.',
      'Direct personal sales and WhatsApp confirmation to prevent order errors and build repeat business.',
    ],
  },
  {
    number: '05',
    title: 'Key Partners',
    summary: 'Trusted local supply chain supporting ready-made quality and packaging.',
    items: [
      'Kek Batik Supplier — supplies whole freshly prepared loyang trays of Kek Batik.',
      'JAMILAH Store — supplies clean food-grade plastic boxes and paper doilies for 4-slice packs.',
    ],
  },
  {
    number: '06',
    title: 'Key Activities',
    summary: 'End-to-end resale workflow from supplier procurement to campus handoff.',
    items: [
      'Contacting suppliers early and purchasing whole trays of ready-made Kek Batik.',
      'Sanitized portion cutting into uniform slices and packing 4 slices per box on paper doilies.',
      'Receiving and confirming orders on WhatsApp, producing promotional media, and delivering orders.',
    ],
  },
  {
    number: '07',
    title: 'Key Resources',
    summary: 'Lean student capital paired with dependable supply partnerships.',
    items: [
      'Reliable Kek Batik and packaging suppliers.',
      'Pooled student startup capital to fund whole-tray inventory, containers, and COD transport.',
    ],
  },
  {
    number: '08',
    title: 'Cost Structure',
    summary: 'Transparent per-batch unit economics calculated around 23 boxes per loyang.',
    items: [
      'Product cost: RM55.00 per whole loyang tray (yielding 23 boxes).',
      'Packaging & presentation: RM5.61 for plastic boxes + RM0.60 for paper doilies per batch.',
      'Transport & delivery: RM5.00 supplier COD fee (Papar to 1Borneo); optional RM1 customer delivery fee.',
    ],
  },
  {
    number: '09',
    title: 'Revenue Streams',
    summary: 'Accessible RM4 box pricing structured to achieve RM1,050 group revenue.',
    items: [
      'Direct box sales at RM4.00 per box (40% markup over RM2.88 unit cost = RM4.03 calculated).',
      'Short-term sales target: 263 boxes total across 7 members.',
      'RM150.00 revenue contribution target per team member (RM1,050 total group revenue).',
    ],
  },
];

export const BATCH_COST_ITEMS: CostItem[] = [
  { item: 'Kek Batik (per batch / 1 loyang)', quantity: '1 loyang', costRm: 55.0 },
  { item: 'Packaging (Food-grade plastic boxes)', quantity: '23 units', costRm: 5.61 },
  { item: 'Paper Doilies', quantity: '23 pieces', costRm: 0.6 },
  { item: 'COD Kek Charge (Papar to 1Borneo)', quantity: '1 trip', costRm: 5.0 },
];

export const BATCH_SUMMARY = {
  boxesPerBatch: 23,
  totalCostPerBatchRm: 66.21,
  costPerUnitRm: 2.88,
  markupPercent: 40,
  markupAmountRm: 1.15,
  calculatedPriceRm: 4.03,
  sellingPriceRm: 4.0,
};

export const RISK_ITEMS: RiskItem[] = [
  {
    number: '5.1',
    title: 'Product Delivery Risk',
    riskDescription:
      'Potential delays from third-party suppliers or transport bottlenecks when delivering orders from Papar to UMS and 1Borneo.',
    mitigation:
      'Contact the supplier early to track batch readiness, notify confirmed customers immediately via WhatsApp if delays arise, and offer flexible self-pickup points.',
  },
  {
    number: '5.2',
    title: 'Environmental & Food Safety Risk',
    riskDescription:
      'Exposure to dust, ambient heat, unclean cutting tools, or improper storage during portioning and transit.',
    mitigation:
      'Mandatory handwashing, sanitized cutting utensils, clean food-grade plastic containers lined with paper doilies, clean prep surfaces, and cool storage conditions.',
  },
  {
    number: '5.3',
    title: 'Customer Fraud Risk',
    riskDescription:
      'Fake orders, inaccurate contact or location details, or uncollected orders upon delivery.',
    mitigation:
      'Confirm every order detail directly on WhatsApp, maintain written and digital order logs, and agree on exact pickup or COD handoff slots prior to dispatch.',
  },
  {
    number: '5.4',
    title: 'Sales Performance Risk',
    riskDescription:
      'Slower demand due to campus competition, exam periods, or offering a single core dessert SKU.',
    mitigation:
      'Active campus social media campaigns, systematic customer feedback surveys, batch-by-batch financial reviews, and adaptive promotional tactics.',
  },
];

export const CONTINGENCY_AND_FUTURE = {
  riskTolerance:
    'Marbly Danza maintains a moderate risk tolerance. Operating with pooled student capital and academic schedules, the team takes calculated growth steps while avoiding over-ordering bulk stock ahead of confirmed customer demand.',
  contingencyPlan: [
    'Contact a pre-vetted backup supplier immediately if the primary supplier cannot deliver Kek Batik on schedule.',
    'Inform confirmed buyers promptly via WhatsApp so they can choose between a rescheduled delivery or self-pickup.',
    'In extreme supply disruptions—and only with unanimous agreement from all 7 members—offer an equivalent-quality brownie alternative that meets Marbly Danza’s flavor standards, with every change logged by the Secretary.',
  ],
  futurePlan: [
    'Distribute short post-purchase surveys evaluating taste, price, delivery speed, and packaging.',
    'Refine TikTok, Instagram, and Facebook content to expand reach across UMS and Kota Kinabalu.',
    'Evaluate sales performance and operating expenses after every 23-box batch to optimize pricing and volume.',
    'Maintain a shared team roster aligned with lecture timetables and coursework so responsibilities stay balanced.',
  ],
};

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: 'flavour',
    question: 'Which flavour of Kek Batik do you like?',
    totalResponses: 65,
    imageSrc: '/images/survey-flavour.png',
    findings: [
      { label: 'Classic Kek Batik', value: '47.7%', sharePercent: 47.7 },
      { label: 'Horlicks Cheese Kek Batik', value: '27.7%', sharePercent: 27.7 },
      { label: 'Kek Batik Ganache', value: '23.1%', sharePercent: 23.1 },
      { label: 'Horlicks Kek Batik', value: '1.5%', sharePercent: 1.5 },
    ],
  },
  {
    id: 'price',
    question: 'Preferred portion size and price point?',
    totalResponses: 65,
    imageSrc: '/images/survey-price.png',
    findings: [
      { label: '4 pieces for RM4', value: '61.5%', sharePercent: 61.5 },
      { label: '4 pieces for RM5', value: '24.6%', sharePercent: 24.6 },
      { label: '5 pieces for RM6', value: '13.8%', sharePercent: 13.8 },
    ],
  },
  {
    id: 'delivery',
    question: 'Do you prefer COD or Self-Pickup?',
    totalResponses: 65,
    imageSrc: '/images/survey-delivery.png',
    findings: [
      { label: 'Cash on Delivery (COD)', value: '64.6% (42 votes)', sharePercent: 64.6 },
      { label: 'Self-Pickup on Campus', value: '49.2% (32 votes)', sharePercent: 49.2 },
      { label: 'Preferred COD Fee: RM0.50 – RM2.00 (RM1 most common)', value: '6.2%', sharePercent: 15 },
    ],
  },
  {
    id: 'location',
    question: 'Where are respondents staying?',
    totalResponses: 65,
    imageSrc: '/images/survey-location.png',
    findings: [
      { label: '1Borneo (Tower A / B / C)', value: '44.6%', sharePercent: 44.6 },
      { label: 'Kolej Kediaman Nilam (KKN)', value: '9.2%', sharePercent: 9.2 },
      { label: 'Other UMS Colleges & KK Areas (KKTF, KKTM, KKTPAR, Sulaman, KKAKF)', value: '46.2%', sharePercent: 46.2 },
    ],
  },
];

export const GALLERY_ASSETS: GalleryAsset[] = [
  {
    id: 'poster-order',
    title: 'Official Order Poster (RM4/Box)',
    category: 'Promotional',
    caption: 'Primary campaign poster detailing RM4/Box pricing, COD availability, UMS & Tower A pickup spots, and WhatsApp QR.',
    imageSrc: '/images/poster-order.png',
    aspect: 'portrait',
  },
  {
    id: 'poster-teaser',
    title: 'Every Bite Makes You Dance Poster',
    category: 'Promotional',
    caption: 'Social media launch visual highlighting the rich chocolate finish and 4-piece boxed presentation.',
    imageSrc: '/images/poster-teaser.png',
    aspect: 'square',
  },
  {
    id: 'kek-batik-tray',
    title: 'Freshly Sliced Whole Loyang Batch',
    category: 'Product',
    caption: 'A single whole loyang tray (RM55 supplier batch) yielding 23 boxed portions of 4 crunchy chocolate slices.',
    imageSrc: '/images/kek-batik-tray.png',
    aspect: 'portrait',
  },
  {
    id: 'kek-batik-box',
    title: '4-Slice Packed Box on Paper Doily',
    category: 'Product',
    caption: 'Ready-to-eat food-grade container lined with paper doily — clean, portable, and ideal for students on the move.',
    imageSrc: '/images/kek-batik-box.png',
    aspect: 'portrait',
  },
  {
    id: 'bmc-canvas',
    title: 'Business Model Canvas (BMC) Diagram',
    category: 'Business & Data',
    caption: 'Nine-block strategic overview prepared by UW00302 Section 15, Group 1.',
    imageSrc: '/images/bmc-canvas.jpg',
    aspect: 'landscape',
  },
  {
    id: 'cost-structure',
    title: 'Batch Cost & Markup Sheet',
    category: 'Business & Data',
    caption: 'Itemized breakdown of RM66.21 batch cost, RM2.88 unit cost, 40% markup, and RM4.03 target price.',
    imageSrc: '/images/cost-structure.jpg',
    aspect: 'landscape',
  },
  {
    id: 'team-poster',
    title: 'Group 1 Organization Board',
    category: 'Business & Data',
    caption: 'All seven Universiti Malaysia Sabah Group 1 founders with assigned executive and operational roles.',
    imageSrc: '/images/team-poster.jpg',
    aspect: 'portrait',
  },
];
