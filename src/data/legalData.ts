export type PageRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'practice-areas'; slug?: string }
  | { page: 'sectors'; slug?: string }
  | { page: 'insights'; slug?: string; category?: string }
  | { page: 'contact' };

export const BUSINESS_IDENTITY = {
  brandName: 'PUBLIC LAW HELP',
  legalName: 'Javed Akhtar',
  advocateName: 'Adv. Javed Akhtar',
  constitution: 'Proprietorship',
  registrationType: 'Regular',
  gstin: '07BCYPA7860H2Z3',
  gstRegistrationDate: '16/09/2026',
  addressLine1: 'GROUND FLOOR SHOP, R-102-A, STREET NO. 8',
  addressLine2: 'JOGA BAI EXTN, OKHLA, JAMIA NAGAR',
  addressLine3: 'NEW DELHI, SOUTH EAST DELHI, DELHI – 110025',
  fullAddress:
    'GROUND FLOOR SHOP, R-102-A, STREET NO. 8, JOGA BAI EXTN, OKHLA, JAMIA NAGAR, NEW DELHI, SOUTH EAST DELHI, DELHI – 110025',
  location: 'New Delhi, India',
  phones: [
    { display: '7982117153', href: 'tel:+917982117153' },
    { display: '70110 84760', href: 'tel:+917011084760' },
  ],
  advocatePortrait: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_14.56.15_34055e61.jpeg',
} as const;

export const SITE_IMAGES = {
  warmLawChambers: '/src/assets/images/hero_warm_law_chambers_1795458103140.jpg',
  heroScales: '/src/assets/images/hero_legal_scales_1795457683016.jpg',
  heroChambers: '/src/assets/images/hero_delhi_chambers_1795457683803.jpg',
  legalLibrary: '/src/assets/images/legal_library_editorial_1795457684341.jpg',
  awarenessForum: '/src/assets/images/public_awareness_forum_1795457685913.jpg',
} as const;

export interface PracticeAreaItem {
  slug: string;
  indexNumber: string;
  titleFirst: string;
  titleRest: string;
  fullTitle: string;
  column: 'left' | 'right';
  hasSubItems: boolean;
  subTopics: string[];
  summary: string;
  heroPoints: string[];
  statutoryFramework: {
    statute: string;
    scope: string;
  }[];
  publicQuestions: {
    question: string;
    answer: string;
  }[];
}

export const PRACTICE_AREAS: PracticeAreaItem[] = [
  {
    slug: 'constitutional-public-law',
    indexNumber: '01',
    titleFirst: 'Constitutional',
    titleRest: '& Public Law',
    fullTitle: 'Constitutional & Public Law',
    column: 'left',
    hasSubItems: true,
    subTopics: [
      'Fundamental Rights & Remedies',
      'Writ Jurisdiction (Articles 32 & 226)',
      'Right to Information (RTI)',
      'Administrative Action Review',
    ],
    summary:
      'Public legal awareness covering constitutional safeguards, fundamental rights, writ remedies before High Courts and the Supreme Court, and statutory transparency frameworks.',
    heroPoints: [
      'PUBLIC LAW HELP presents clear, structured guidance on constitutional protections, due process, and citizen remedies under the Constitution of India.',
      'We outline procedural pathways for writ petitions, statutory appeals against administrative orders, and public accountability under transparency legislation.',
      'Designed for citizens, institutions, and researchers seeking reliable foundational knowledge of public law duties and rights.',
    ],
    statutoryFramework: [
      {
        statute: 'Constitution of India (Part III & Articles 32, 226)',
        scope: 'Governs fundamental rights enforcement and writ jurisdiction of the Supreme Court and High Courts.',
      },
      {
        statute: 'Right to Information Act, 2005',
        scope: 'Establishes citizen access to public authority records, appellate hierarchies, and disclosure obligations.',
      },
      {
        statute: 'Administrative Tribunals & Statutory Appeal Rules',
        scope: 'Defines procedural timelines and forums for challenging public administrative decisions.',
      },
    ],
    publicQuestions: [
      {
        question: 'When is a writ petition under Article 226 appropriate?',
        answer:
          'A writ petition under Article 226 is generally invoked before a High Court when fundamental rights or legal rights are infringed by a State or public authority and no equally efficacious alternative statutory remedy exists.',
      },
      {
        question: 'What are the primary categories of writs in India?',
        answer:
          'The Constitution provides five principal writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto, each serving a distinct protective or supervisory judicial function.',
      },
    ],
  },
  {
    slug: 'corporate-commercial-law',
    indexNumber: '02',
    titleFirst: 'Corporate',
    titleRest: '& Commercial Law',
    fullTitle: 'Corporate & Commercial Law',
    column: 'left',
    hasSubItems: true,
    subTopics: [
      'Contract Drafting & Enforceability',
      'MSME & Proprietorship Compliance',
      'Partnership & Shareholder Agreements',
      'Commercial Dispute Resolution',
    ],
    summary:
      'Foundational legal resources on Indian contract validity, business entity governance, commercial documentation, and statutory compliance for enterprises.',
    heroPoints: [
      'Structured awareness on the essential elements of enforceable commercial contracts, breach remedies, and indemnity clauses under Indian law.',
      'Practical overviews of proprietorship, partnership, and company compliance frameworks including GST registration and commercial documentation.',
      'Clear guidance on resolving business disputes through pre-institution mediation, commercial courts, and arbitration.',
    ],
    statutoryFramework: [
      {
        statute: 'Indian Contract Act, 1872',
        scope: 'Establishes principles of valid agreements, consideration, free consent, breach, and damages.',
      },
      {
        statute: 'Companies Act, 2013 & Partnership Act, 1932',
        scope: 'Regulates corporate governance, entity formation, partner liabilities, and statutory filings.',
      },
      {
        statute: 'Commercial Courts Act, 2015',
        scope: 'Provides dedicated commercial dispute procedures including mandatory pre-institution mediation.',
      },
    ],
    publicQuestions: [
      {
        question: 'Are digital or electronic contracts legally valid in India?',
        answer:
          'Yes. Under Section 10A of the Information Technology Act, 2000 read with the Indian Contract Act, electronic contracts are enforceable when offer, acceptance, lawful consideration, and free consent are established.',
      },
      {
        question: 'What is mandatory pre-institution mediation in commercial disputes?',
        answer:
          'Under Section 12A of the Commercial Courts Act, 2015, commercial suits that do not seek urgent interim relief must undergo mediation before filing in court.',
      },
    ],
  },
  {
    slug: 'dispute-resolution-litigation',
    indexNumber: '03',
    titleFirst: 'Dispute',
    titleRest: 'Resolution & Civil Law',
    fullTitle: 'Dispute Resolution & Civil Law',
    column: 'right',
    hasSubItems: true,
    subTopics: [
      'Civil Procedure & Pleadings',
      'Injunctions & Specific Relief',
      'Arbitration & Conciliation',
      'Recovery & Legal Notices',
    ],
    summary:
      'Educational frameworks explaining civil litigation stages, limitation periods, statutory legal notices, injunctions, and alternative dispute resolution.',
    heroPoints: [
      'Understand the lifecycle of civil suits in India—from issuance of legal notice and plaint filing to written statements, framing of issues, and decrees.',
      'Awareness of limitation periods, temporary and permanent injunctions, and specific performance of contractual obligations.',
      'Comprehensive overview of domestic arbitration, mediation, and conciliation under statutory ADR mechanisms.',
    ],
    statutoryFramework: [
      {
        statute: 'Code of Civil Procedure, 1908 (CPC)',
        scope: 'Governs jurisdiction, pleadings, summons, evidence procedures, and execution of civil decrees.',
      },
      {
        statute: 'Limitation Act, 1963',
        scope: 'Prescribes statutory time limits within which civil suits, appeals, and applications must be instituted.',
      },
      {
        statute: 'Arbitration and Conciliation Act, 1996',
        scope: 'Regulates arbitration agreements, arbitral tribunals, interim measures, and enforcement of awards.',
      },
    ],
    publicQuestions: [
      {
        question: 'Why is a legal notice typically sent before filing a civil suit?',
        answer:
          'A formal legal notice documents the grievance, places the recipient on official notice, offers an opportunity for settlement, and is statutorily mandatory in specific proceedings such as suits against the government or cheque dishonour complaints.',
      },
      {
        question: 'What happens if a civil claim is filed after the limitation period?',
        answer:
          'Under Section 3 of the Limitation Act, 1963, a suit instituted after the prescribed period is liable to be dismissed, subject to specific statutory exceptions or condonation rules applicable to appeals and applications.',
      },
    ],
  },
  {
    slug: 'criminal-procedure-rights',
    indexNumber: '04',
    titleFirst: 'Criminal',
    titleRest: 'Procedure & Citizen Rights',
    fullTitle: 'Criminal Procedure & Citizen Rights',
    column: 'right',
    hasSubItems: true,
    subTopics: [
      'FIR & Police Investigation Rights',
      'Regular & Anticipatory Bail Framework',
      'Bharatiya Nagarik Suraksha Sanhita (BNSS)',
      'Victim & Accused Safeguards',
    ],
    summary:
      'Essential public legal awareness detailing arrest safeguards, First Information Report (FIR) procedures, bail provisions, and constitutional protections in criminal proceedings.',
    heroPoints: [
      'Clear explanation of citizen rights during police inquiry, FIR registration, zero FIRs, and e-FIR filings under updated Indian criminal procedure.',
      'Overview of statutory safeguards against arbitrary arrest, mandatory notice requirements, and medical examination rights.',
      'Structured awareness of bail frameworks—regular bail, anticipatory bail, and statutory default bail.',
    ],
    statutoryFramework: [
      {
        statute: 'Bharatiya Nyaya Sanhita, 2023 (BNS)',
        scope: 'Substantive criminal code defining offences and punishments in India.',
      },
      {
        statute: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)',
        scope: 'Procedural law governing investigation, arrest safeguards, bail, and criminal trials.',
      },
      {
        statute: 'Constitution of India (Articles 20, 21 & 22)',
        scope: 'Guarantees protection against self-incrimination, right to legal counsel, and production before a magistrate within 24 hours.',
      },
    ],
    publicQuestions: [
      {
        question: 'Can a police station refuse to register an FIR based on territorial jurisdiction?',
        answer:
          'No. Under the Zero FIR framework incorporated into the BNSS, information relating to a cognizable offence can be recorded at any police station regardless of the place of occurrence and subsequently transferred to the jurisdictional station.',
      },
      {
        question: 'What is the constitutional requirement after an arrest?',
        answer:
          'Under Article 22(2) of the Constitution and corresponding statutory provisions, any arrested person must be informed of the grounds of arrest and produced before the nearest Magistrate within 24 hours, excluding travel time.',
      },
    ],
  },
  {
    slug: 'property-real-estate-law',
    indexNumber: '05',
    titleFirst: 'Property',
    titleRest: '& Real Estate Law',
    fullTitle: 'Property & Real Estate Law',
    column: 'left',
    hasSubItems: true,
    subTopics: [
      'Title Verification & Sale Deeds',
      'Tenancy & Lease Documentation',
      'RERA Homebuyer Protections',
      'Partition & Mutation Records',
    ],
    summary:
      'Public awareness on immovable property transfers, stamp duty and registration mandates, lease agreements, and homebuyer safeguards.',
    heroPoints: [
      'Step-by-step awareness on verifying title chains, encumbrance certificates, and registered sale deeds prior to property transactions.',
      'Clear distinction between registered leases, leave and license agreements, and statutory eviction protections.',
      'Overview of homebuyer remedies under RERA authorities regarding possession delays and structural disclosures.',
    ],
    statutoryFramework: [
      {
        statute: 'Transfer of Property Act, 1882',
        scope: 'Governs sales, mortgages, leases, gifts, and actionable claims concerning immovable property.',
      },
      {
        statute: 'Registration Act, 1908',
        scope: 'Mandates compulsory registration of instruments transferring immovable property valued above Rs. 100 and leases exceeding 11 months/1 year.',
      },
      {
        statute: 'Real Estate (Regulation and Development) Act, 2016 (RERA)',
        scope: 'Regulates real estate projects and safeguards homebuyer transparency and timely delivery.',
      },
    ],
    publicQuestions: [
      {
        question: 'Does an unregistered Agreement to Sell transfer ownership of immovable property?',
        answer:
          'No. Ownership of immovable property passes only through a duly stamped and registered Conveyance or Sale Deed under the Transfer of Property Act and the Registration Act.',
      },
      {
        question: 'Why are residential rental agreements frequently drafted for 11 months?',
        answer:
          'Under Section 17(1)(d) of the Registration Act, 1908, leases of immovable property from year to year or for any term exceeding one year require compulsory registration.',
      },
    ],
  },
  {
    slug: 'labour-employment-law',
    indexNumber: '06',
    titleFirst: 'Labour',
    titleRest: '& Employment Law',
    fullTitle: 'Labour & Employment Law',
    column: 'left',
    hasSubItems: false,
    subTopics: [
      'Employment Contracts & Notice Periods',
      'Wages, Gratuity & Provident Fund',
      'Workplace Harassment Safeguards (POSH)',
      'Termination & Industrial Remedies',
    ],
    summary:
      'Clear workplace rights and employer compliance awareness covering employment terms, statutory social security, and workplace safety laws.',
    heroPoints: [
      'Awareness of lawful employment documentation, wage payment timelines, and statutory social security entitlements.',
      'Overview of workplace dignity mandates including Internal Committees under the POSH Act.',
      'Guidance on lawful termination notice requirements, full-and-final settlements, and labour forum remedies.',
    ],
    statutoryFramework: [
      {
        statute: 'Sexual Harassment of Women at Workplace (POSH) Act, 2013',
        scope: 'Mandates safe working environments, Internal Committees, and redressal mechanisms.',
      },
      {
        statute: 'Payment of Gratuity Act, 1972 & EPF Act, 1952',
        scope: 'Governs statutory retirement benefits and provident fund contributions.',
      },
      {
        statute: 'Industrial Disputes & Shops and Establishments Frameworks',
        scope: 'Regulates working hours, leave entitlements, and dispute conciliation.',
      },
    ],
    publicQuestions: [
      {
        question: 'When does an employee become eligible for statutory gratuity?',
        answer:
          'Under the Payment of Gratuity Act, 1972, an employee who has rendered continuous service of at least five years in an eligible establishment is entitled to gratuity upon superannuation, retirement, resignation, or termination.',
      },
    ],
  },
  {
    slug: 'intellectual-property-digital',
    indexNumber: '07',
    titleFirst: 'Intellectual',
    titleRest: 'Property & Cyber Law',
    fullTitle: 'Intellectual Property & Cyber Law',
    column: 'right',
    hasSubItems: true,
    subTopics: [
      'Trademark & Brand Protection',
      'Copyright & Creative Works',
      'Cyber Offences & Digital Evidence',
      'Data Privacy & Intermediary Rules',
    ],
    summary:
      'Legal knowledge covering trademark registration, copyright safeguards, digital commerce compliance, and cyber law protections.',
    heroPoints: [
      'Practical awareness on distinguishing trademarks, copyrights, and patents for creators, startups, and businesses.',
      'Overview of statutory mechanisms for reporting online fraud, identity theft, and unauthorized digital publications.',
      'Clear explanation of electronic record admissibility and digital privacy obligations.',
    ],
    statutoryFramework: [
      {
        statute: 'Trade Marks Act, 1999 & Copyright Act, 1957',
        scope: 'Protects brand names, logos, literary/artistic works, and software code.',
      },
      {
        statute: 'Information Technology Act, 2000',
        scope: 'Governs electronic signatures, cyber offences, data protection penalties, and intermediary due diligence.',
      },
      {
        statute: 'Digital Personal Data Protection Act, 2023',
        scope: 'Establishes consent-driven frameworks for processing digital personal data in India.',
      },
    ],
    publicQuestions: [
      {
        question: 'Is copyright registration mandatory to claim ownership over original work?',
        answer:
          'Copyright exists automatically upon creation of an original literary, artistic, musical, or software work in a tangible medium, though official registration provides valuable prima facie evidence in legal proceedings.',
      },
    ],
  },
  {
    slug: 'consumer-family-tax-compliance',
    indexNumber: '08',
    titleFirst: 'Consumer,',
    titleRest: 'Family & Tax Awareness',
    fullTitle: 'Consumer, Family & Tax Awareness',
    column: 'right',
    hasSubItems: true,
    subTopics: [
      'Consumer Commissions & E-Daakhil',
      'Matrimonial, Maintenance & Succession',
      'GST & Indirect Tax Basics',
      'Cheque Dishonour (Section 138 NI Act)',
    ],
    summary:
      'Accessible public legal education covering consumer complaint filing, family succession rules, negotiable instruments, and GST compliance basics.',
    heroPoints: [
      'Awareness of consumer rights against defective goods, deficiency in service, and unfair trade practices before District, State, and National Commissions.',
      'Foundational guidance on wills, succession, maintenance rights, and family mediation pathways.',
      'Clear statutory timelines for Section 138 Negotiable Instruments Act notices and regular GST compliance obligations.',
    ],
    statutoryFramework: [
      {
        statute: 'Consumer Protection Act, 2019',
        scope: 'Provides three-tier consumer dispute redressal commissions and e-commerce liability rules.',
      },
      {
        statute: 'Negotiable Instruments Act, 1881 (Section 138)',
        scope: 'Establishes criminal and civil remedies for dishonour of cheques due to insufficiency of funds.',
      },
      {
        statute: 'Central Goods and Services Tax (CGST) Act, 2017',
        scope: 'Regulates regular GST registration, invoicing standards, returns, and input tax compliance.',
      },
    ],
    publicQuestions: [
      {
        question: 'What is the statutory timeline for sending a notice after a cheque bounces?',
        answer:
          'Under Section 138 of the Negotiable Instruments Act, 1881, the payee must issue a written demand notice to the drawer within 30 days of receiving the cheque return memo from the bank.',
      },
    ],
  },
];

export interface SectorItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroPoints: string[];
  regulatoryFocus: string[];
  keyStatutes: string[];
}

export const SECTORS: SectorItem[] = [
  {
    slug: 'startups-msmes',
    title: 'Startups & MSMEs',
    shortTitle: 'Startups',
    tagline: 'Foundational legal literacy for emerging founders, proprietorships, and small enterprises.',
    heroPoints: [
      'PUBLIC LAW HELP provides structured legal awareness on business registration, GST compliance, founder agreements, and commercial contracts.',
      'Understanding intellectual property protection, vendor agreements, and MSME Samadhaan delayed-payment remedies helps small businesses operate securely.',
      'Clear, jargon-free guidance on statutory obligations from day one of business formation.',
    ],
    regulatoryFocus: [
      'Entity structuring (Proprietorship, Partnership, LLP, Private Limited)',
      'MSME Development Act, 2006 payment protection timelines',
      'Regular GST invoicing and statutory record retention',
      'Non-disclosure, employment, and service-level agreements',
    ],
    keyStatutes: ['MSMED Act, 2006', 'Indian Contract Act, 1872', 'CGST Act, 2017'],
  },
  {
    slug: 'ecommerce-digital',
    title: 'E-Commerce & Digital Platforms',
    shortTitle: 'E-Commerce',
    tagline: 'Regulatory compliance and consumer protection frameworks for online marketplaces and sellers.',
    heroPoints: [
      'Comprehensive public information on mandatory seller disclosures, return/refund transparency, and grievance officer norms under Indian e-commerce rules.',
      'Awareness of digital contract validity, electronic invoicing, and intermediary safe-harbour conditions.',
      'Guidance on consumer rights when addressing unfair digital trade practices or defective online deliveries.',
    ],
    regulatoryFocus: [
      'Consumer Protection (E-Commerce) Rules, 2020 compliance',
      'Terms of Service, Privacy Policies, and refund disclosures',
      'Digital payments and online dispute redressal',
      'Data consent and personal information safeguards',
    ],
    keyStatutes: ['Consumer Protection Act, 2019', 'IT Act, 2000', 'DPDP Act, 2023'],
  },
  {
    slug: 'real-estate-housing',
    title: 'Real Estate & Housing',
    shortTitle: 'Real Estate',
    tagline: 'Public guidance on property documentation, tenancy rights, and RERA statutory protections.',
    heroPoints: [
      'Clear legal education on title due diligence, registered conveyance deeds, mutation entries, and encumbrance verification in Delhi and across India.',
      'Detailed breakdown of landlord-tenant obligations, security deposits, and statutory notice periods.',
      'Structured awareness of homebuyer remedies before RERA authorities and consumer commissions.',
    ],
    regulatoryFocus: [
      'RERA project registration and allotment transparency',
      'Stamp duty and compulsory registration under the Registration Act',
      'Residential and commercial lease structuring',
      'Co-operative housing society governance and bye-laws',
    ],
    keyStatutes: ['RERA, 2016', 'Transfer of Property Act, 1882', 'Registration Act, 1908'],
  },
  {
    slug: 'pharma-healthcare',
    title: 'Pharma & Healthcare',
    shortTitle: 'Pharma & Healthcare',
    tagline: 'Informational overview of healthcare licensing, patient rights, and medical regulatory standards.',
    heroPoints: [
      'PUBLIC LAW HELP shares structured awareness on statutory licensing, clinical establishment norms, and patient privacy duties.',
      'Overview of regulatory frameworks governing pharmaceutical distribution, labeling accuracy, and medical device standards.',
      'Clarity on consumer grievance mechanisms and ethical compliance standards in healthcare delivery.',
    ],
    regulatoryFocus: [
      'Drugs and Cosmetics Act licensing and compliance basics',
      'Patient consent documentation and medical record access',
      'Clinical Establishments regulatory standards',
      'Healthcare advertising and misrepresentation restrictions',
    ],
    keyStatutes: [
      'Drugs and Cosmetics Act, 1940',
      'Clinical Establishments Act, 2010',
      'Consumer Protection Act, 2019',
    ],
  },
  {
    slug: 'information-technology',
    title: 'Information Technology',
    shortTitle: 'Information Technology',
    tagline: 'Legal frameworks for software licensing, SaaS contracts, cybersecurity, and data governance.',
    heroPoints: [
      'Educational resources on software copyright ownership, open-source licensing obligations, and client work-for-hire clauses.',
      'Awareness of cybersecurity incident reporting, electronic evidence certification, and digital signatures.',
      'Structured overview of India’s Digital Personal Data Protection framework for technology providers.',
    ],
    regulatoryFocus: [
      'Master Services Agreements (MSA) and Statement of Work (SOW) clauses',
      'Data processing, cross-border transfer, and consent notices',
      'CERT-In cybersecurity compliance awareness',
      'Intellectual property assignment in software development',
    ],
    keyStatutes: ['IT Act, 2000', 'Copyright Act, 1957', 'DPDP Act, 2023'],
  },
  {
    slug: 'civic-public-welfare',
    title: 'Civic & Public Welfare',
    shortTitle: 'Civic & Public Welfare',
    tagline: 'Empowering citizens with clear knowledge of municipal, RTI, and public grievance mechanisms.',
    heroPoints: [
      'Accessible legal literacy focused on everyday citizen interactions with civic bodies, municipal authorities, and public utilities.',
      'Step-by-step guidance on drafting Right to Information (RTI) applications and first appeals.',
      'Overview of public grievance redressal portals, Lok Adalats, and free legal aid entitlements under statutory schemes.',
    ],
    regulatoryFocus: [
      'RTI applications, fee exemptions, and statutory 30-day response timelines',
      'Legal Services Authorities Act, 1987 & Lok Adalat mechanisms',
      'Public utility and municipal civic complaint remedies',
      'Senior citizen maintenance and welfare protections',
    ],
    keyStatutes: [
      'Right to Information Act, 2005',
      'Legal Services Authorities Act, 1987',
      'Maintenance and Welfare of Parents and Senior Citizens Act, 2007',
    ],
  },
];

export interface InsightArticle {
  slug: string;
  indexNumber: string;
  category: 'Citizen Rights' | 'Civil & Property' | 'Business Compliance' | 'Criminal Procedure';
  title: string;
  readTime: string;
  publishedLabel: string;
  summary: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  keyTakeaways: string[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'understanding-zero-fir-and-citizen-rights-bnss',
    indexNumber: '01',
    category: 'Criminal Procedure',
    title: 'Understanding Zero FIR, e-FIR, and Citizen Safeguards Under the BNSS',
    readTime: '5 min read',
    publishedLabel: 'Public Legal Guide',
    summary:
      'A plain-language explanation of how First Information Reports work under the Bharatiya Nagarik Suraksha Sanhita, including jurisdictional rules and complainant rights.',
    sections: [
      {
        heading: 'What is a First Information Report (FIR)?',
        body: [
          'An FIR is the foundational written record prepared by police upon receiving information regarding the commission of a cognizable offence. Under the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS), statutory procedures clarify both physical and electronic reporting mechanisms.',
          'Once recorded, the informant is legally entitled to receive a copy of the FIR free of cost.',
        ],
      },
      {
        heading: 'How Zero FIR Removes Territorial Barriers',
        body: [
          'Historically, complainants faced delays when an incident occurred outside the local police station’s jurisdiction. The Zero FIR principle ensures that any police station receiving information about a cognizable offence must record it immediately under serial number "0" and forward it to the station with territorial jurisdiction.',
          'This preserves contemporaneous evidence and prevents critical delays in urgent matters.',
        ],
      },
      {
        heading: 'Remedies if Information Is Not Recorded',
        body: [
          'If an officer in charge declines to record information concerning a cognizable offence, the complainant may send the substance of the information in writing to the Superintendent of Police or equivalent senior officer, and may subsequently approach the jurisdictional Magistrate.',
        ],
      },
    ],
    keyTakeaways: [
      'Police cannot decline to record a cognizable offence merely due to territorial jurisdiction.',
      'A free copy of the recorded FIR must be provided to the informant.',
      'Written escalation to senior police leadership and the Magistrate remains available under statute.',
    ],
  },
  {
    slug: 'essential-property-title-checks-before-purchase',
    indexNumber: '02',
    category: 'Civil & Property',
    title: 'Essential Legal Checks Before Purchasing Immovable Property in Delhi',
    readTime: '6 min read',
    publishedLabel: 'Property Awareness',
    summary:
      'An educational checklist covering chain of title, encumbrance searches, registered deeds, and statutory clearances prior to property execution.',
    sections: [
      {
        heading: 'Verifying the Complete Chain of Title',
        body: [
          'Before executing an Agreement to Sell or paying earnest money, a prospective buyer should trace the uninterrupted chain of ownership documents—typically covering prior registered sale deeds, conveyance deeds, or allotment records.',
          'Special care is required where ownership derives from inheritance, gift, or Power of Attorney transactions.',
        ],
      },
      {
        heading: 'Registration vs. Unregistered Agreements',
        body: [
          'Under Section 54 of the Transfer of Property Act, 1882 and Section 17 of the Registration Act, 1908, transfer of immovable property valued above Rs. 100 must be effected through a duly stamped and registered instrument.',
          'Unregistered General Power of Attorney (GPA) or Agreement to Sell documents alone do not confer full legal title of ownership.',
        ],
      },
      {
        heading: 'Municipal Dues, Mutation & Encumbrance Check',
        body: [
          'Inspection of Sub-Registrar records helps verify whether prior mortgages, charges, or litigation notices exist against the property, alongside verifying up-to-date property tax and municipal mutation status.',
        ],
      },
    ],
    keyTakeaways: [
      'Always inspect original prior title deeds and verify Sub-Registrar records.',
      'Ensure conveyance happens through a properly stamped and registered Sale Deed.',
      'Confirm that municipal property taxes and utility dues are cleared prior to handover.',
    ],
  },
  {
    slug: 'filing-an-effective-rti-application',
    indexNumber: '03',
    category: 'Citizen Rights',
    title: 'How to Draft and File an Effective Right to Information (RTI) Application',
    readTime: '4 min read',
    publishedLabel: 'Transparency Guide',
    summary:
      'Practical rules, timelines, and appellate stages for seeking official public records under the Right to Information Act, 2005.',
    sections: [
      {
        heading: 'Scope of the Right to Information Act',
        body: [
          'The Right to Information Act, 2005 enables Indian citizens to request accessible records, documents, circulars, inspection of works, and certified copies held by public authorities.',
          'Applications should ask specific, factual questions seeking existing records rather than open-ended legal opinions or hypothetical explanations.',
        ],
      },
      {
        heading: 'Statutory Timelines & First Appeal',
        body: [
          'A Public Information Officer (PIO) is ordinarily required to respond within 30 days of receipt (48 hours where the matter concerns life or personal liberty).',
          'If no response arrives within 30 days, or if the applicant is aggrieved by the reply or fee calculation, a First Appeal may be filed before the designated First Appellate Authority within 30 days.',
        ],
      },
    ],
    keyTakeaways: [
      'Keep queries concise, numbered, and tied to identifiable official records or timeframes.',
      'Retain postal or online submission receipts to calculate the 30-day statutory deadline accurately.',
      'Follow the First Appeal and Second Appeal (Information Commission) hierarchy in sequence.',
    ],
  },
  {
    slug: 'legal-checklist-for-proprietorships-and-msmes',
    indexNumber: '04',
    category: 'Business Compliance',
    title: 'Core Legal & GST Documentation Checklist for Proprietorships and Small Businesses',
    readTime: '5 min read',
    publishedLabel: 'Commercial Guide',
    summary:
      'Understanding commercial invoicing, regular GST registration records, written vendor agreements, and statutory dispute prevention.',
    sections: [
      {
        heading: 'Written Agreements Over Verbal Understandings',
        body: [
          'Small businesses and proprietorships frequently rely on informal messages when engaging vendors or clients. Clear written contracts specifying scope of work, delivery timelines, payment milestones, and jurisdiction prevent costly misunderstandings.',
        ],
      },
      {
        heading: 'Tax Invoicing & Regular GST Records',
        body: [
          'Registered businesses under the Regular GST scheme must display their GSTIN clearly on tax invoices, maintain accurate principal place of business records, and reconcile periodic returns carefully.',
          'Proper invoice documentation also serves as vital evidentiary support in commercial recovery proceedings or MSME payment claims.',
        ],
      },
    ],
    keyTakeaways: [
      'Document scope, pricing, and dispute jurisdiction in writing before commencing work.',
      'Maintain accurate GST tax invoices, purchase orders, and delivery acknowledgments.',
      'Address overdue receivables promptly through formal written reminders or legal notices.',
    ],
  },
];
