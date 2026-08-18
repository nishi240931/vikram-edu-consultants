export interface DestinationData {
  id: string;
  name: string;
  slug: string;
  flag: string;
  tagline: string;
  heroImage: string;
  cardImage: string;
  overview: string;
  whyStudyHere: {
    title: string;
    description: string;
  }[];
  popularCourses: string[];
  intakes: string[];
  generalRequirements: string[];
  applicationJourney: string[];
  consultancySupport: string[];
}

export const DESTINATIONS: DestinationData[] = [
  {
    id: "usa",
    name: "USA",
    slug: "usa",
    flag: "🇺🇸",
    tagline: "Global hub for innovation, research & diverse campus experiences",
    heroImage: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?q=80&w=1600&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=800&auto=format&fit=crop",
    overview:
      "The United States is home to a world-renowned higher education ecosystem offering flexible curriculum structures, cutting-edge research opportunities, and vibrant campus communities across thousands of accredited colleges and universities.",
    whyStudyHere: [
      {
        title: "Academic Flexibility",
        description: "Choose from interdisciplinary programs with flexible major and minor combinations tailored to your career goals.",
      },
      {
        title: "Research & Innovation",
        description: "Access state-of-the-art laboratories, research grants, and industry-collaborative development projects.",
      },
      {
        title: "Practical Training (OPT/CPT)",
        description: "Opportunities for Curricular Practical Training (CPT) and up to 3 years of Optional Practical Training (OPT) for eligible STEM graduates.",
      },
      {
        title: "Diverse Campus Culture",
        description: "Experience multicultural student bodies with extensive global networking opportunities.",
      },
    ],
    popularCourses: [
      "Computer Science & Artificial Intelligence",
      "Data Science & Analytics",
      "Business Administration & Management (MBA)",
      "Mechanical & Electrical Engineering",
      "Biotechnology & Health Sciences",
      "Finance & Economics",
    ],
    intakes: ["Fall (August/September) — Primary", "Spring (January/February)", "Summer (May/June) — Select programs"],
    generalRequirements: [
      "Academic Transcripts & Degree Certificates",
      "English Proficiency: IELTS / TOEFL / PTE / Duolingo",
      "Standardized Tests: GRE / GMAT (where applicable)",
      "Statement of Purpose (SOP) & Letters of Recommendation (LOR)",
      "Financial Proof of Funds for I-20 issuance",
    ],
    applicationJourney: [
      "Profile evaluation and target university shortlisting",
      "SOP writing, resume polish, and LOR curation",
      "University application submission before deadlines",
      "Receive I-20 Form upon offer confirmation",
      "DS-160 filing, SEVIS payment & F-1 Visa Interview preparation",
    ],
    consultancySupport: [
      "Profile-matched US university shortlisting across target states",
      "Detailed SOP and resume structural feedback",
      "Complete I-20 documentation and SEVIS fee guidance",
      "Intensive 1-on-1 mock US visa interview training",
      "Pre-departure briefing for US campus arrival",
    ],
  },
  {
    id: "uk",
    name: "UK",
    slug: "uk",
    flag: "🇬🇧",
    tagline: "Centuries of academic excellence with intensive, focused degree paths",
    heroImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1600&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?q=80&w=800&auto=format&fit=crop",
    overview:
      "The United Kingdom offers world-class education recognized globally for rigorous academic standards, one-year master's degrees, and a vibrant multicultural heritage.",
    whyStudyHere: [
      {
        title: "Shorter Course Duration",
        description: "Most master's programs are 1 year and bachelor's degrees are 3 years, reducing total tuition and living costs.",
      },
      {
        title: "Graduate Route Visa",
        description: "Eligible international students can stay and work in the UK for up to 2 years (3 years for doctoral graduates) post-graduation.",
      },
      {
        title: "Global Recognition",
        description: "UK qualifications are held in high esteem by employers and academic institutions worldwide.",
      },
      {
        title: "Rich Cultural Experience",
        description: "Live and study in historic academic cities with great student connectivity across the UK and Europe.",
      },
    ],
    popularCourses: [
      "International Business & Management",
      "Data Analytics & Information Systems",
      "FinTech & Accounting",
      "Civil & Structural Engineering",
      "Law (LLM)",
      "Digital Marketing & Media",
    ],
    intakes: ["Autumn (September/October) — Primary", "Winter/Spring (January/February)"],
    generalRequirements: [
      "Academic Transcripts (minimum percentage criteria based on university)",
      "English Proficiency: IELTS / PTE / Medium of Instruction (MOI) waivers where applicable",
      "Statement of Purpose (SOP)",
      "Letters of Recommendation (Academic/Professional)",
      "Valid Passport & Financial maintenance proof",
    ],
    applicationJourney: [
      "Select suitable UK universities & courses",
      "Submit application through direct portals or UCAS",
      "Receive Conditional/Unconditional Offer Letter",
      "Complete pre-CAS checks & obtain Confirmation of Acceptance for Studies (CAS)",
      "Student Route Visa application submission & biometrics",
    ],
    consultancySupport: [
      "Guidance on course selection and 1-year master's efficiency",
      "SOP and LOR review tailored for UK admissions",
      "Assistance with CAS issuance requirements and financial documents",
      "UK Student Visa application filing & TB test / VFS guidance",
      "Accommodation search support in university towns",
    ],
  },
  {
    id: "europe",
    name: "Europe",
    slug: "europe",
    flag: "🇪🇺",
    tagline: "High-quality education, cultural richness & diverse pan-European pathways",
    heroImage: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1600&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop",
    overview:
      "European countries like Germany, France, Italy, Poland, and the Netherlands offer accessible, high-standard higher education with thousands of English-taught programs in technology, business, and arts.",
    whyStudyHere: [
      {
        title: "Affordable & Quality Education",
        description: "Many public universities offer low or subsidized tuition fees alongside exceptional educational infrastructure.",
      },
      {
        title: "English-Taught Degrees",
        description: "Widespread availability of undergraduate and postgraduate degrees taught completely in English.",
      },
      {
        title: "Schengen Area Mobility",
        description: "Travel freely across 29 Schengen countries for leisure, conferences, and student exchange.",
      },
      {
        title: "Robust Industrial Hubs",
        description: "Proximity to global engineering, automotive, aerospace, and finance conglomerates.",
      },
    ],
    popularCourses: [
      "Automotive & Mechanical Engineering",
      "Renewable Energy & Sustainability",
      "Information Technology & Embedded Systems",
      "Supply Chain & International Logistics",
      "Fashion & Luxury Brand Management",
      "Applied Sciences & Biotechnology",
    ],
    intakes: ["Winter (September/October) — Primary", "Summer (March/April)"],
    generalRequirements: [
      "Recognized Bachelor's / High School Certificate (APS certificate for Germany where applicable)",
      "English Proficiency: IELTS / TOEFL",
      "Curriculum Vitae (Europass format preferred in certain countries)",
      "Motivation Letter & Academic References",
      "Blocked Account / Proof of Financial Funds",
    ],
    applicationJourney: [
      "Determine country criteria (e.g. Uni-Assist for Germany, Campus France, etc.)",
      "Complete credential evaluation & document verification",
      "Submit university applications",
      "Receive Admission Letter & set up required blocked account / financial proof",
      "National Student Visa application at the respective Embassy/VFS",
    ],
    consultancySupport: [
      "Multi-country European university screening based on budget and language preferences",
      "Document legalization, translation, and APS/Uni-Assist guidance",
      "Motivation letter structuring for European academic committees",
      "National D-Visa application and blocked account guidance",
      "Pre-departure relocation orientation",
    ],
  },
  {
    id: "australia",
    name: "Australia",
    slug: "australia",
    flag: "🇦🇺",
    tagline: "World-class universities, outstanding quality of life & strong student rights",
    heroImage: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1600&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=800&auto=format&fit=crop",
    overview:
      "Australia is a leading destination for international students, known for top-ranked research universities, progressive learning environments, and welcoming cosmopolitan cities.",
    whyStudyHere: [
      {
        title: "Globally Ranked Institutions",
        description: "Consistently home to top-tier universities offering globally recognized qualifications.",
      },
      {
        title: "Post-Study Work Rights",
        description: "Temporary Graduate Visa (subclass 485) provides clear pathways for international graduates to gain local experience.",
      },
      {
        title: "Student Support & Consumer Protection",
        description: "Strong regulatory framework under ESOS (Education Services for Overseas Students) protecting international students.",
      },
      {
        title: "High Standard of Living",
        description: "Safe, vibrant student-friendly cities like Melbourne, Sydney, Brisbane, Adelaide, and Perth.",
      },
    ],
    popularCourses: [
      "Cybersecurity & Cloud Computing",
      "Mining & Civil Engineering",
      "Nursing & Healthcare Management",
      "Professional Accounting & Business Analytics",
      "Hospitality & Tourism Management",
      "Agricultural & Environmental Sciences",
    ],
    intakes: ["Semester 1 (February/March) — Primary", "Semester 2 (July/August)"],
    generalRequirements: [
      "Academic Transcripts with required minimum percentage",
      "English Proficiency: IELTS / PTE Academic / TOEFL",
      "Genuine Student (GS) assessment documentation",
      "Statement of Purpose (SOP)",
      "Overseas Student Health Cover (OSHC) & Evidence of Financial Capacity",
    ],
    applicationJourney: [
      "Course and university selection matching career aspirations",
      "Submit application with verified academic documents",
      "Receive Offer Letter and complete Genuine Student (GS) criteria",
      "Pay tuition deposit & acquire Confirmation of Enrolment (CoE)",
      "Apply for Student Visa (Subclass 500) online",
    ],
    consultancySupport: [
      "University shortlisting aligned with Australian regional and metropolitan opportunities",
      "Assistance with Genuine Student (GS) compliance documentation",
      "CoE processing and OSHC health insurance setup",
      "Comprehensive Australian Student Visa (Subclass 500) guidance",
      "Pre-departure advice on accommodation and airport pickup",
    ],
  },
  {
    id: "ireland",
    name: "Ireland",
    slug: "ireland",
    flag: "🇮🇪",
    tagline: "The European hub for leading global technology, pharma & financial leaders",
    heroImage: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?q=80&w=1600&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1549918864-48ac978761a4?q=80&w=800&auto=format&fit=crop",
    overview:
      "Ireland is an English-speaking European powerhouse hosting the European headquarters of major tech and pharmaceutical giants, offering students premier education combined with close industry ties.",
    whyStudyHere: [
      {
        title: "Silicon Valley of Europe",
        description: "Home to European headquarters for global leaders in software, cloud computing, biotech, and finance.",
      },
      {
        title: "2-Year Stay-Back Option",
        description: "Third Level Graduate Scheme allows master's graduates to work in Ireland for up to 24 months post-study.",
      },
      {
        title: "English-Speaking Nation",
        description: "Smooth transition for international students with high quality of life and friendly communities.",
      },
      {
        title: "Research Excellence",
        description: "Universities in Ireland rank in the top 1% of research institutions worldwide in specific scientific fields.",
      },
    ],
    popularCourses: [
      "Software Engineering & Artificial Intelligence",
      "Data Analytics & Big Data",
      "Pharmaceutical Science & Biotechnology",
      "Digital Marketing & E-Commerce",
      "International Finance & FinTech",
      "Supply Chain Management",
    ],
    intakes: ["Autumn (September) — Primary", "Spring (January) — Select programs"],
    generalRequirements: [
      "Academic Transcripts (60%+ minimum in bachelor's for most master's programs)",
      "English Proficiency: IELTS / Duolingo / PTE",
      "Statement of Purpose (SOP)",
      "Academic and Professional Letters of Recommendation",
      "Financial documentation showing tuition and living expenses",
    ],
    applicationJourney: [
      "Select Irish universities & institutes of technology",
      "Submit application documentation",
      "Receive Conditional / Full Offer Letter",
      "Pay initial tuition fee deposit & receive official receipt",
      "Apply for Irish Student Visa (AVATS) & submit biometrics",
    ],
    consultancySupport: [
      "Expert course matching tailored to Ireland's tech and pharma job markets",
      "SOP curation highlighting career motivations",
      "Visa documentation review adhering strictly to Irish Immigration Service Delivery (ISD) guidelines",
      "Pre-departure session on accommodation in Dublin, Cork, Galway, and Limerick",
    ],
  },
  {
    id: "south-korea",
    name: "South Korea",
    slug: "south-korea",
    flag: "🇰🇷",
    tagline: "Global center for advanced technology, robotics, media & emerging education",
    heroImage: "https://images.unsplash.com/photo-1538485399081-7191377e8241?q=80&w=1600&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?q=80&w=800&auto=format&fit=crop",
    overview:
      "South Korea has emerged as an exciting destination for higher education, combining cutting-edge technological advancements, prestigious universities, and a dynamic global cultural presence.",
    whyStudyHere: [
      {
        title: "Technological Leadership",
        description: "Study in an environment leading the world in semiconductors, electronics, automotive innovation, and AI.",
      },
      {
        title: "English-Taught International Degrees",
        description: "Top universities offer comprehensive English-medium degree programs across STEM and business.",
      },
      {
        title: "Affordable Living & Tuition",
        description: "Reasonable tuition costs compared to traditional Western destinations with robust infrastructure.",
      },
      {
        title: "Safe & Modern Society",
        description: "Ultra-safe urban centers with world-leading transit, connectivity, and cultural energy.",
      },
    ],
    popularCourses: [
      "Information & Communication Technology",
      "Electronics & Semiconductor Engineering",
      "International Business & Global Management",
      "Media, Game Design & Creative Contents",
      "Biomedical Sciences",
      "Korean Language & Cultural Studies",
    ],
    intakes: ["Spring (March) — Primary", "Fall (September)"],
    generalRequirements: [
      "Academic Transcripts with Apostle/Consular verification",
      "English Proficiency: IELTS / TOEFL (or TOPIK for Korean-medium courses)",
      "Personal Statement & Study Plan",
      "Proof of Bank Balance (typically equivalent to $20,000 USD)",
      "Family relationship documentation",
    ],
    applicationJourney: [
      "Select universities and verify English-taught program availability",
      "Complete document notarization and apostille certification",
      "Submit online and physical university applications",
      "Receive Certificate of Admission (CoA)",
      "Apply for D-2 Student Visa at Korean Embassy/Consulate",
    ],
    consultancySupport: [
      "Identification of accredited English-taught Korean university programs",
      "Guidance on apostille and consular document authentication",
      "Study Plan formulation assistance",
      "D-2 visa application filing and document check",
      "Pre-departure cultural and orientation guidance",
    ],
  },
  {
    id: "japan",
    name: "Japan",
    slug: "japan",
    flag: "🇯🇵",
    tagline: "Pinnacle of precision engineering, safety, research & distinct culture",
    heroImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop",
    overview:
      "Japan offers world-renowned academic standards, exceptional safety, and pioneering research institutions with an increasing number of international degree programs taught entirely in English.",
    whyStudyHere: [
      {
        title: "High Educational Standards",
        description: "Consistently ranked among the world's best for engineering, robotics, science, and design.",
      },
      {
        title: "High Safety & Quality of Life",
        description: "One of the safest countries in the world with immaculate public transit and healthcare.",
      },
      {
        title: "Post-Study Career Opportunities",
        description: "Growing demand for skilled international talent in engineering, technology, and international trade.",
      },
      {
        title: "English-Medium Programs",
        description: "Access degree programs under university internationalization initiatives without initial Japanese fluency.",
      },
    ],
    popularCourses: [
      "Robotics & Mechatronics",
      "Computer Science & Systems Engineering",
      "Global Business & Economics",
      "Architecture & Urban Planning",
      "Environmental Science & Disaster Management",
      "Japanese Language & Cultural Studies",
    ],
    intakes: ["Spring (April) — Traditional", "Autumn (September/October) — Primary for international programs"],
    generalRequirements: [
      "Academic Transcripts & Graduation Certificates",
      "English Proficiency: IELTS / TOEFL",
      "Statement of Purpose & Statement of Research (for graduate studies)",
      "Letters of Recommendation",
      "Financial Sponsor & Bank Balance Verification",
    ],
    applicationJourney: [
      "Select English-taught programs at designated Japanese universities",
      "Prepare academic dossier and research proposal",
      "Submit application to university selection committees",
      "Receive Certificate of Eligibility (COE) sponsored by the university",
      "Apply for Student Visa at the Japanese Embassy/VFS",
    ],
    consultancySupport: [
      "Shortlisting English-track undergraduate and master's degree programs",
      "Research proposal and Statement of Purpose structuring",
      "Assistance with Certificate of Eligibility (COE) submission",
      "Student visa filing and mock interview preparation",
      "Arrival guidance and Japanese student life orientation",
    ],
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    slug: "new-zealand",
    flag: "🇳🇿",
    tagline: "Innovative education, breathtaking nature & practical hands-on learning",
    heroImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1600&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=800&auto=format&fit=crop",
    overview:
      "New Zealand is globally recognized for high student satisfaction, pristine natural surroundings, progressive teaching methods, and practical career-oriented qualifications across universities and institutes of technology.",
    whyStudyHere: [
      {
        title: "World-Ranked Universities",
        description: "All 8 New Zealand universities rank in top tiers worldwide for quality of education and research.",
      },
      {
        title: "Post-Study Work Pathways",
        description: "Eligible graduates can apply for a Post-Study Work Visa for up to 3 years depending on the qualification.",
      },
      {
        title: "Welcoming & Peaceful Environment",
        description: "Ranked among the most peaceful, friendly, and unpolluted countries in the world.",
      },
      {
        title: "Hands-on Practical Learning",
        description: "Curriculum designed to build real-world problem-solving and critical thinking skills.",
      },
    ],
    popularCourses: [
      "Information Technology & Software Development",
      "Agribusiness & Food Science",
      "Civil & Environmental Engineering",
      "Hospitality & Tourism Management",
      "Business Analytics & Management",
      "Healthcare & Nursing",
    ],
    intakes: ["Semester 1 (February/March) — Primary", "Semester 2 (July/August)"],
    generalRequirements: [
      "Academic Transcripts with minimum GPA requirements",
      "English Proficiency: IELTS / PTE Academic / TOEFL",
      "Statement of Purpose (SOP)",
      "Letters of Recommendation",
      "Proof of funds to cover tuition fees and NZ living costs",
    ],
    applicationJourney: [
      "Select approved New Zealand institutions and courses",
      "Submit application and verified transcripts",
      "Receive Offer of Place (Conditional / Unconditional)",
      "Pay tuition fee and receive official Fee Receipt",
      "Apply for New Zealand Fee-Paying Student Visa online",
    ],
    consultancySupport: [
      "Matching programs with New Zealand's long-term skill priority areas",
      "SOP review emphasizing academic background and career goals",
      "Assistance with Fee Payment and Fund Transfer Scheme (FTS) where applicable",
      "Online Student Visa application filing & medical/police clearance guidance",
      "Pre-departure travel and accommodation orientation",
    ],
  },
];
