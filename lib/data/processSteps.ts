export interface ProcessStep {
  number: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  keyDeliverables: string[];
  tips: string;
  iconName: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Profile Evaluation",
    shortDescription: "Understand the student's academic background, goals and preferences.",
    detailedDescription:
      "Every successful study-abroad journey starts with a thorough understanding of your unique profile. We evaluate your academic qualifications, test scores, work experience, budget constraints, and career aspirations to chart a realistic, high-impact pathway.",
    keyDeliverables: [
      "Academic transcript & GPA assessment",
      "Standardized test requirement mapping (IELTS/TOEFL/GRE/GMAT)",
      "Financial budget & timeline feasibility analysis",
      "Career interest & long-term residency goal alignment",
    ],
    tips: "Gather your semester mark sheets and preliminary test scores before the initial counselling session.",
    iconName: "UserCheck",
  },
  {
    number: "02",
    title: "Country & Course Selection",
    shortDescription: "Identify suitable destinations and study pathways.",
    detailedDescription:
      "Choosing the right destination involves balancing academic reputation, post-study work opportunities, language considerations, climate, and living expenses. We guide you through the comparative advantages of each country.",
    keyDeliverables: [
      "In-depth country comparison (USA, UK, Europe, Australia, etc.)",
      "Curriculum structure & specializations matching",
      "Post-study work visa policy overview",
      "Living cost & economic climate assessment",
    ],
    tips: "Keep an open mind about multiple destination options that match your exact field of study.",
    iconName: "Compass",
  },
  {
    number: "03",
    title: "University Shortlisting",
    shortDescription: "Create a personalized university shortlist.",
    detailedDescription:
      "We categorize universities into Dream, Reach, and Safe tiers based on historical admission criteria and your profile strengths, ensuring a balanced portfolio that maximizes admission chances.",
    keyDeliverables: [
      "Balanced shortlisting (Ambitious / Target / Safe universities)",
      "Application fee & deadline tracking calendar",
      "Faculty research areas & industry collaboration review",
      "Scholarship & funding opportunity identification",
    ],
    tips: "Aim for a focused list of 4 to 8 targeted universities rather than a scattered approach.",
    iconName: "GraduationCap",
  },
  {
    number: "04",
    title: "Application Assistance",
    shortDescription: "Support application requirements and documentation.",
    detailedDescription:
      "A compelling application stands out. We assist in crafting impactful Statements of Purpose (SOP), structuring academic resumes, curating Letters of Recommendation (LOR), and navigating individual university portals.",
    keyDeliverables: [
      "Statement of Purpose (SOP) / Personal Essay review & refinement",
      "Curriculum Vitae (CV) structuring for academic admissions",
      "Letter of Recommendation (LOR) guidance and framing",
      "Application portal submission verification",
    ],
    tips: "Authenticity in your SOP is paramount — highlight genuine projects, leadership, and personal motivations.",
    iconName: "FileCheck2",
  },
  {
    number: "05",
    title: "Admission Guidance",
    shortDescription: "Guide students through offers and admission processes.",
    detailedDescription:
      "Once admission decisions arrive, we assist you in evaluating conditional and unconditional offers, understanding deposit deadlines, and accepting the best fit for your educational journey.",
    keyDeliverables: [
      "Offer letter review & condition clearance advice",
      "Tuition deposit & acceptance deadline management",
      "Official admission confirmation (I-20, CAS, COE, etc.) acquisition",
      "Direct university correspondence support",
    ],
    tips: "Ensure all condition clauses on provisional offers are addressed promptly.",
    iconName: "Award",
  },
  {
    number: "06",
    title: "Visa Guidance",
    shortDescription: "Guide students through visa preparation.",
    detailedDescription:
      "Visa documentation requires meticulous precision. We guide you through financial documentation compliance, visa application filing, appointment scheduling, and thorough mock interview preparation.",
    keyDeliverables: [
      "Country-specific student visa checklist preparation",
      "Financial documentation & sponsorship verification",
      "Visa portal form filling (DS-160, VFS, etc.)",
      "Comprehensive 1-on-1 mock visa interview sessions",
    ],
    tips: "Financial clarity and transparent proof of funds are the most critical factors for visa approvals.",
    iconName: "ShieldCheck",
  },
  {
    number: "07",
    title: "Pre-Departure Support",
    shortDescription: "Help students prepare for their international journey.",
    detailedDescription:
      "Your transition to a foreign country should be seamless. We provide essential briefings covering student accommodation, flight bookings, foreign exchange, international SIM cards, health insurance, and cultural adaptation.",
    keyDeliverables: [
      "Student housing & accommodation guidance",
      "Foreign exchange (Forex) & student banking advice",
      "Flight booking & baggage allowance tips",
      "Port of entry & immigration protocol briefing",
    ],
    tips: "Connect with alumni and fellow students traveling to your destination before your flight.",
    iconName: "PlaneTakeoff",
  },
];
