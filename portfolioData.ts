export const PORTFOLIO_IMAGES = {
  portrait: '/src/assets/images/hero_professor_portrait_1798296800634.jpg',
  campus: '/src/assets/images/nordic_university_campus_1798296797943.jpg',
  seminar: '/src/assets/images/seminar_classroom_students_1798296801014.jpg',
  workspace: '/src/assets/images/academic_workspace_books_1798296801706.jpg',
  researchLab: '/src/assets/images/research_timber_lab_1798296802332.jpg',
  library: '/src/assets/images/library_reading_gallery_1798296802688.jpg',
} as const;

export const PROFESSOR_PROFILE = {
  wordmark: 'Ingrid Solberg',
  fullName: 'Prof. Ingrid Solberg',
  credentials: 'PhD, MAA',
  role: 'Principal & Professor of Urban Architecture',
  department: 'Office of the Principal · Faculty of Architecture & Spatial Ethics',
  university: 'Royal Nordic University',
  city: 'Copenhagen, Denmark',
  office: 'Main Chancellery, Room 204',
  email: 'principal@royal-nordic.edu',
  phone: '+45 33 14 82 90',
  officeHours: 'Tuesdays, 13:30 – 15:30 CET',
  orcid: '0000-0002-7419-8834',
  heroSummary:
    'Stewarding academic governance, interdisciplinary research, and sustainable campus architecture across Northern Europe’s foremost school of civic design.',
  metrics: [
    { label: 'Years in Leadership', value: '19' },
    { label: 'Peer-Reviewed Papers', value: '64' },
    { label: 'Doctoral Fellows Mentored', value: '18' },
    { label: 'Research Grants Overseen', value: '€4.8M' },
  ],
};

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export const TEACHING_PHILOSOPHY: PhilosophyPillar[] = [
  {
    index: '01',
    title: 'Observation Before Form',
    description:
      'Every studio begins away from software. Students spend three weeks documenting wind patterns, seasonal daylight angles, acoustic warmth, and informal human habits on site before drawing a single wall.',
  },
  {
    index: '02',
    title: 'Material Honesty & Repair',
    description:
      'I teach architecture as a temporary custodian of forests, stone quarries, and soil. Assignments prioritize reversible timber joinery, non-toxic finishes, and buildings designed to be disassembled rather than demolished.',
  },
  {
    index: '03',
    title: 'Dialogue Over Critique',
    description:
      'The Nordic critique table replaces adversarial defense with collective inquiry. Peers, structural engineers, and municipal librarians sit beside students to sharpen ideas through calm, rigorous questioning.',
  },
];

export interface AcademicDegree {
  year: string;
  degree: string;
  institution: string;
  location: string;
  thesis: string;
}

export const ACADEMIC_BACKGROUND: AcademicDegree[] = [
  {
    year: '2014',
    degree: 'Habilitation (Docent) in Architectural Theory',
    institution: 'KTH Royal Institute of Technology',
    location: 'Stockholm, Sweden',
    thesis: 'Civic Daylight: Public Libraries and Atmospheric Equity in High-Latitude Cities.',
  },
  {
    year: '2007',
    degree: 'PhD in Sustainable Urban Architecture',
    institution: 'Royal Danish Academy',
    location: 'Copenhagen, Denmark',
    thesis: 'Structural Continuity: Adaptive Reuse of Post-Industrial Timber Warehouses.',
  },
  {
    year: '2003',
    degree: 'MSc in Architecture & Environmental Design',
    institution: 'ETH Zürich',
    location: 'Zürich, Switzerland',
    thesis: 'Passive Thermal Mass in Alpine Municipal Schools (Graduated with Distinction).',
  },
  {
    year: '2001',
    degree: 'BA in Architecture',
    institution: 'Oslo School of Architecture and Design',
    location: 'Oslo, Norway',
    thesis: 'Coastal Thresholds: Small-Scale Timber Pavilions Along the Oslofjord.',
  },
];

export interface OfficialPost {
  period: string;
  postTitle: string;
  body: string;
  category: string;
  mandate: string;
}

export const CV_POSTS_HELD: OfficialPost[] = [
  {
    period: '2022 – Present',
    postTitle: 'Principal & Head of Institution',
    body: 'Royal Nordic University, Copenhagen',
    category: 'Executive Leadership',
    mandate:
      'Chief academic and administrative officer overseeing four faculties, 1,900 students, a €38M annual operating budget, and the 2030 Net-Zero Campus Masterplan.',
  },
  {
    period: '2019 – 2022',
    postTitle: 'Dean of Academic Affairs & Chair of Civic Design',
    body: 'Royal Nordic University, Copenhagen',
    category: 'Academic Governance',
    mandate:
      'Directed curriculum renewal across undergraduate and graduate tracks, faculty hiring committees, and international accreditation reviews.',
  },
  {
    period: '2020 – Present',
    postTitle: 'Council Member — Higher Education & Built Environment',
    body: 'Nordic Council of Ministers, Stockholm & Copenhagen',
    category: 'External Board',
    mandate:
      'Advising national ministries on cross-border doctoral mobility, climate literacy standards, and sustainable public university construction.',
  },
  {
    period: '2016 – 2019',
    postTitle: 'Deputy Chair of Doctoral Studies',
    body: 'Aarhus School of Architecture',
    category: 'Research Oversight',
    mandate:
      'Chaired candidate admissions, thesis defense juries, and interdisciplinary research ethics panels for 45 active PhD fellows.',
  },
  {
    period: '2017 – Present',
    postTitle: 'Editorial Board Member',
    body: 'Nordic Journal of Urban Studies',
    category: 'Scholarly Service',
    mandate:
      'Lead peer reviewer and guest editor for special issues addressing timber civic infrastructure and pedagogical reform.',
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  institution: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2022 – Present',
    role: 'Principal & Full Professor of Urban Architecture',
    institution: 'Royal Nordic University',
    location: 'Copenhagen, Denmark',
    summary:
      'Providing strategic, financial, and academic leadership while continuing to direct research on low-carbon civic buildings and northern daylight ergonomics.',
    highlights: [
      'Delivered a 34% expansion in international research partnerships and Horizon Europe grants.',
      'Guided the phased adaptive timber renovation of the North Reading Hall and Studio Annex.',
    ],
  },
  {
    period: '2019 – 2022',
    role: 'Chair of Sustainable Civic Design & Dean',
    institution: 'Royal Nordic University',
    location: 'Copenhagen, Denmark',
    summary:
      'Led a 14-researcher laboratory examining mass timber acoustics and waterfront resilience while chairing the Faculty Academic Senate.',
    highlights: [
      'Redesigned the graduate core curriculum around life-cycle carbon literacy and physical prototyping.',
      'Secured €2.9M in Horizon Europe funding for the Nordic Civic Timber Consortium.',
    ],
  },
  {
    period: '2015 – 2019',
    role: 'Associate Professor of Urban Architecture',
    institution: 'Aarhus School of Architecture',
    location: 'Aarhus, Denmark',
    summary:
      'Led studio tracks in adaptive reuse and daylight phenomenology while serving as Deputy Chair of Doctoral Studies.',
    highlights: [
      'Supervised nine PhD dissertations to completion with 100% academic or civic placement.',
      'Co-founded the annual Autumn Symposium on Material Sufficiency.',
    ],
  },
  {
    period: '2012 – 2015',
    role: 'Visiting Fellow & Guest Critic',
    institution: 'Aalto University & Delft University of Technology',
    location: 'Espoo & Delft',
    summary:
      'Conducted comparative archival research on mid-century municipal schools and co-taught cross-border studio workshops.',
    highlights: [
      'Authored the bilingual exhibition monograph Quiet Rooms for Public Life.',
      'Advised municipal housing boards in Espoo on timber acoustic retrofits.',
    ],
  },
  {
    period: '2007 – 2012',
    role: 'Senior Architect & Research Director',
    institution: 'Nordmark & Partners Architects',
    location: 'Oslo, Norway',
    summary:
      'Directed competition research and environmental prototyping for public libraries, primary schools, and harbor boardwalks.',
    highlights: [
      'Project lead for the award-winning Lørenskog Community Reading Hall (completed 2011).',
      'Established the practice’s first post-occupancy daylight and comfort auditing protocol.',
    ],
  },
];

export type CourseLevel = 'All' | 'Undergraduate' | 'Graduate' | 'Doctoral';

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: Exclude<CourseLevel, 'All'>;
  term: string;
  credits: string;
  format: string;
  enrollment: string;
  overview: string;
  syllabusHighlights: string[];
  readingList: string[];
}

export const COURSES: CourseItem[] = [
  {
    id: 'arc-204',
    code: 'ARC-204',
    title: 'Foundations of Northern Daylight & Form',
    level: 'Undergraduate',
    term: 'Autumn Semester',
    credits: '7.5 ECTS',
    format: 'Studio & Lecture',
    enrollment: '32 Students',
    overview:
      'An introduction to shaping architectural volume using diffuse sky light, low-angle winter sun, and natural surface reflectance across interior civic spaces.',
    syllabusHighlights: [
      'Heliodon calibration and 1:20 daylight study models in pale birch and plaster',
      'Site journals charting hourly luminance transitions from September to December',
      'Final design of a quiet neighborhood reading room under 320 sqm',
    ],
    readingList: [
      'Juhani Pallasmaa, The Eyes of the Skin',
      'Henry Plummer, Nordic Light: Modern Scandinavian Architecture',
    ],
  },
  {
    id: 'arc-412',
    code: 'ARC-412',
    title: 'Civic Timber Systems & Reversible Joinery',
    level: 'Graduate',
    term: 'Spring Semester',
    credits: '10 ECTS',
    format: 'Research Studio',
    enrollment: '18 Students',
    overview:
      'Hands-on exploration of cross-laminated timber (CLT), beech dowels, and acoustic wood-wool assemblies engineered for century-long service and clean disassembly.',
    syllabusHighlights: [
      'Full-scale 1:1 corner joint fabrication in the faculty materials workshop',
      'Whole-life embodied carbon accounting (Modules A1–D)',
      'Municipal critique with Copenhagen harbor engineers and foresters',
    ],
    readingList: [
      'Peter Zumthor, Thinking Architecture',
      'Ingrid Solberg, Quiet Structures: Timber Civic Halls',
    ],
  },
  {
    id: 'arc-428',
    code: 'ARC-428',
    title: 'Adaptive Reuse of Coastal Infrastructure',
    level: 'Graduate',
    term: 'Autumn Semester',
    credits: '7.5 ECTS',
    format: 'Seminar & Fieldwork',
    enrollment: '22 Students',
    overview:
      'Examines strategies for transforming aging maritime warehouses, ferry terminals, and concrete seawalls into porous, flood-resilient public commons.',
    syllabusHighlights: [
      'Four-day field survey across Øresund and Kattegat harbor towns',
      'Hybrid material pathology mapping and moisture diagnostics',
      'Collaborative policy brief presented to city planning offices',
    ],
    readingList: [
      'Anne Lacaton & Jean-Philippe Vassal, Freedom of Use',
      'Kiel Moe, Insulating Modernism',
    ],
  },
  {
    id: 'arc-605',
    code: 'ARC-605',
    title: 'Phenomenology & Ethics of Public Space',
    level: 'Doctoral',
    term: 'Annual Colloquium',
    credits: '5 ECTS',
    format: 'Reading Seminar',
    enrollment: '12 Fellows',
    overview:
      'A close-reading seminar interrogating how spatial thresholds, acoustic comfort, and unprogrammed commons uphold democratic belonging in contemporary cities.',
    syllabusHighlights: [
      'Weekly long-form manuscript workshops for work-in-progress dissertation chapters',
      'Guest dialogues with environmental psychologists and urban geographers',
      'Preparation of one peer-reviewed journal submission',
    ],
    readingList: [
      'Hannah Arendt, The Human Condition (selected chapters)',
      'Jan Gehl, Life Between Buildings',
    ],
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Pedagogy & Leadership',
    items: [
      'Research-led architectural studio direction',
      'Doctoral dissertation supervision & examination',
      'Cross-disciplinary curriculum architecture',
      'Municipal policy & public design advisory',
      'International symposium curation',
    ],
  },
  {
    category: 'Research Methodologies',
    items: [
      'Post-occupancy environmental evaluation',
      'Whole-life carbon & LCA auditing (EN 15978)',
      'Archival historiography & visual monographs',
      'Participatory ethnographic site observation',
      'Daylight factor & glare phenomenology',
    ],
  },
  {
    category: 'Technical & Studio Tools',
    items: [
      'Rhino 3D, Grasshopper & Ladybug Tools',
      'Radiance & DIVA daylight simulation',
      'Physical scale & 1:1 timber prototyping',
      'Archival drawing & orthographic CAD',
      'Acoustic reverberation modeling (Odeon)',
    ],
  },
  {
    category: 'Languages & Editorial',
    items: [
      'Danish — Native proficiency',
      'Norwegian & Swedish — Fluent reading/speaking',
      'English — Academic fluency',
      'German — Professional working proficiency',
      'French — Archival reading comprehension',
    ],
  },
];

export interface ResearchProject {
  id: string;
  period: string;
  funding: string;
  title: string;
  shortDesc: string;
  image: string;
  imageAlt: string;
  caption: string;
  role: string;
  collaborators: string[];
  outcomes: string[];
  abstract: string;
}

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'timber-commons',
    period: '2023 – 2027',
    funding: 'Horizon Europe · €2.1M',
    title: 'Nordic Civic Timber Consortium',
    shortDesc:
      'Testing dowel-laminated structural frames and acoustic timber walls designed for 100-year public libraries and municipal schools.',
    image: PORTFOLIO_IMAGES.researchLab,
    imageAlt: 'Sustainable materials research studio displaying cross-laminated timber samples and daylight prisms',
    caption: 'Fig. 1 — Cross-laminated spruce prototypes and daylight testing prisms, Material Lab.',
    role: 'Principal Investigator',
    collaborators: ['Aalto University', 'ETH Zürich', 'City of Copenhagen'],
    outcomes: [
      '42% reduction in embodied carbon across three pilot school extensions',
      'Open-access digital library of 28 reversible timber joinery assemblies',
      'Two peer-reviewed monographs published with Nordic Architectural Press',
    ],
    abstract:
      'Public buildings remain among the highest-impact carbon investments made by municipalities. This four-year consortium unites structural engineers, foresters, acousticians, and architects to validate adhesive-free timber framing suited to humid coastal climates, producing buildable code guidance for Northern European civic tenders.',
  },
  {
    id: 'daylight-equity',
    period: '2021 – 2025',
    funding: 'Nordic Council of Ministers · €1.2M',
    title: 'Atmospheres of Quiet Study',
    shortDesc:
      'Measuring seasonal daylight quality, acoustic reverberation, and cognitive calm across 14 public reading rooms in Scandinavia.',
    image: PORTFOLIO_IMAGES.library,
    imageAlt: 'Tranquil contemporary Nordic university research library with pale oak shelves and sage wool seating',
    caption: 'Fig. 2 — Post-occupancy reading gallery survey examining diffuse clerestory lighting.',
    role: 'Lead Researcher',
    collaborators: ['University of Oslo', 'Royal Danish Library', 'Copenhagen Public Health'],
    outcomes: [
      'Dataset of 1,840 visitor comfort journals spanning winter solstice to midsummer',
      'Revised municipal lighting guidelines adopted by four Danish library districts',
      'Best Paper Recognition, Nordic Architectural Research Symposium 2024',
    ],
    abstract:
      'High-latitude civic spaces rely on carefully diffused daylight to support focus and psychological well-being during prolonged winter twilight. By pairing physical photometric logging with longitudinal interviews, this project articulates measurable design proportions for calm, glare-free reading halls.',
  },
  {
    id: 'studio-pedagogy',
    period: '2022 – 2026',
    funding: 'Velux Academic Grant · €680K',
    title: 'The Slow Critique Archive',
    shortDesc:
      'Documenting studio-based architectural pedagogy centered on collaborative prototyping, material literacy, and low-stress critique dialogue.',
    image: PORTFOLIO_IMAGES.seminar,
    imageAlt: 'Graduate students and faculty member discussing a basswood architectural scale model around a pale oak table',
    caption: 'Fig. 3 — Departmental roundtable critique during the Autumn Spatial Studio.',
    role: 'Project Director',
    collaborators: ['Aarhus School of Architecture', 'Lund University'],
    outcomes: [
      'Adopted as foundational workshop handbook across six European architecture schools',
      'Documented 36 longitudinal student studio journeys over four academic years',
      'Featured exhibition at the Copenhagen Architecture Biennial',
    ],
    abstract:
      'Conventional architectural education often glorifies sleepless endurance and performative defense. The Slow Critique Archive tests structured conversational critique methods, measuring studio belonging, conceptual depth, and craft precision across diverse international cohorts.',
  },
];

export type PublicationType = 'All' | 'Book' | 'Journal Article' | 'Essay';

export interface PublicationItem {
  id: string;
  year: string;
  type: Exclude<PublicationType, 'All'>;
  title: string;
  venue: string;
  coauthors: string;
  doi: string;
  citation: string;
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-1',
    year: '2026',
    type: 'Book',
    title: 'Quiet Structures: Timber Civic Halls in Northern Europe',
    venue: 'Nordic Architectural Press, Copenhagen (312 pp., linen hardcover)',
    coauthors: 'Ingrid Solberg',
    doi: '10.4855/nap.2026.0114',
    citation: 'Solberg, I. (2026). Quiet Structures: Timber Civic Halls in Northern Europe. Nordic Architectural Press.',
  },
  {
    id: 'pub-2',
    year: '2025',
    type: 'Journal Article',
    title: 'Daylight Sufficiency and Acoustic Calm in High-Latitude Public Libraries',
    venue: 'Journal of Architectural & Planning Research, Vol. 42(3), pp. 188–214',
    coauthors: 'Ingrid Solberg, Mikkel Holm, Anja Lind',
    doi: '10.1080/japr.2025.0089',
    citation: 'Solberg, I., Holm, M., & Lind, A. (2025). Daylight sufficiency and acoustic calm in high-latitude public libraries. JAPR, 42(3), 188–214.',
  },
  {
    id: 'pub-3',
    year: '2024',
    type: 'Journal Article',
    title: 'Reversible Dowel-Laminated Joinery: A Century-Scale Lifecycle Assessment',
    venue: 'Building Research & Information, Vol. 52(6), pp. 641–659',
    coauthors: 'Ingrid Solberg, Thomas Bergström',
    doi: '10.1080/bri.2024.229140',
    citation: 'Solberg, I., & Bergström, T. (2024). Reversible dowel-laminated joinery: A century-scale lifecycle assessment. Building Research & Information, 52(6), 641–659.',
  },
  {
    id: 'pub-4',
    year: '2023',
    type: 'Essay',
    title: 'On Pale Surfaces and Winter Patience: Learning from Nordic Municipal Schools',
    venue: 'Arkitektur Review, Issue 19, pp. 42–55',
    coauthors: 'Ingrid Solberg',
    doi: '10.3121/ark.2023.1904',
    citation: 'Solberg, I. (2023). On pale surfaces and winter patience: Learning from Nordic municipal schools. Arkitektur Review, 19, 42–55.',
  },
  {
    id: 'pub-5',
    year: '2022',
    type: 'Book',
    title: 'After the Harbor Wall: Adaptive Reuse Along the Øresund Coast',
    venue: 'Strandberg Publishing, Aarhus (248 pp., illustrated)',
    coauthors: 'Ingrid Solberg, Signe Dalgaard (eds.)',
    doi: '10.4855/str.2022.0942',
    citation: 'Solberg, I., & Dalgaard, S. (Eds.). (2022). After the Harbor Wall: Adaptive Reuse Along the Øresund Coast. Strandberg Publishing.',
  },
  {
    id: 'pub-6',
    year: '2021',
    type: 'Journal Article',
    title: 'The Dialogic Table: Reimagining Critique Culture in Architectural Education',
    venue: 'Journal of Architectural Education, Vol. 75(2), pp. 210–225',
    coauthors: 'Ingrid Solberg, Henrik Nyman',
    doi: '10.1080/jae.2021.190221',
    citation: 'Solberg, I., & Nyman, H. (2021). The dialogic table: Reimagining critique culture in architectural education. JAE, 75(2), 210–225.',
  },
  {
    id: 'pub-7',
    year: '2020',
    type: 'Essay',
    title: 'Repair as a Civic Virtue in Post-Carbon Cities',
    venue: 'Nordic Journal of Urban Studies, Issue 08, pp. 14–29',
    coauthors: 'Ingrid Solberg',
    doi: '10.18261/njus.2020.0802',
    citation: 'Solberg, I. (2020). Repair as a civic virtue in post-carbon cities. Nordic Journal of Urban Studies, 8, 14–29.',
  },
];

export interface AwardItem {
  year: string;
  title: string;
  body: string;
  detail: string;
}

export const AWARDS: AwardItem[] = [
  {
    year: '2025',
    title: 'Nordic Educator of the Year in Architecture',
    body: 'Association of Nordic Schools of Architecture',
    detail: 'Recognized for pioneering collaborative critique pedagogy and material carbon literacy.',
  },
  {
    year: '2024',
    title: 'Best Paper Prize — Daylight & Well-Being',
    body: 'Nordic Architectural Research Symposium, Stockholm',
    detail: 'Awarded for empirical post-occupancy findings across 14 Scandinavian reading rooms.',
  },
  {
    year: '2022',
    title: 'Danish Arts Foundation Monograph Fellowship',
    body: 'Statens Kunstfond, Copenhagen',
    detail: 'One-year writing grant supporting archival fieldwork for Quiet Structures.',
  },
  {
    year: '2018',
    title: 'C.F. Hansen Research Commendation',
    body: 'Royal Academy of Fine Arts, Denmark',
    detail: 'Honorary recognition for sustained scholarship in low-carbon civic architecture.',
  },
];

export interface CertificationItem {
  year: string;
  name: string;
  issuer: string;
  credential: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    year: '2023',
    name: 'Certified Passive House Designer (CPHD)',
    issuer: 'Passive House Institute, Darmstadt',
    credential: 'Credential ID · PHI-DK-4812',
  },
  {
    year: '2021',
    name: 'University Pedagogy & Doctoral Supervision Certificate',
    issuer: 'Centre for Higher Education Teaching, Copenhagen',
    credential: '300-hour accredited program',
  },
  {
    year: '2020',
    name: 'DGNB Auditor for Sustainable Civic Buildings',
    issuer: 'Green Building Council Denmark',
    credential: 'Credential ID · DK-AUD-1109',
  },
  {
    year: '2016',
    name: 'Licensed Chartered Architect (MAA)',
    issuer: 'Danish Association of Architects',
    credential: 'Active standing since 2006',
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  institution: string;
  context: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Studying under Professor Solberg fundamentally changed how I read a building site. Within one semester of her timber studio, I shifted from rendering surface aesthetics to measuring daylight, joinery tolerances, and embodied carbon—skills that directly led to my current role leading municipal library commissions.',
    author: 'Freja Kjeldsen',
    role: 'Lead Architect, M.Arch (Class of 2021)',
    institution: 'Nordic Civic Studio, Aarhus',
    context: 'Former Graduate Studio Student',
  },
  {
    quote:
      'Ingrid possesses a rare intellectual calm. During my four years as her doctoral fellow, she challenged every unsupported assumption in my thesis while cultivating a research lab where vulnerability and rigor genuinely coexist. I secured my assistant professorship three months prior to defense.',
    author: 'Dr. Lukas Vestergaard',
    role: 'Assistant Professor of Sustainable Construction',
    institution: 'Lund University, Sweden',
    context: 'Doctoral Advisee, 2020–2024',
  },
  {
    quote:
      'Her advisory work with Copenhagen’s library renovation board bridged peer-reviewed acoustics and everyday human warmth. The pilot reading room she helped calibrate lowered peak reverberation by 28 percent and quickly became the city’s most visited weekday study space.',
    author: 'Henrik Møller-Sørensen',
    role: 'Director of Cultural Facilities',
    institution: 'Municipality of Copenhagen',
    context: 'Civic Research Partner',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are you currently accepting new doctoral (PhD) candidates?',
    answer:
      'Yes. I typically supervise one to two incoming PhD fellows each autumn whose proposals intersect with mass timber civic infrastructure, daylight equity, or coastal adaptation. Please send a two-page research prospectus and CV prior to the university’s March deadline.',
  },
  {
    question: 'How do students schedule office hours or thesis consultations?',
    answer:
      'Weekly office hours are held on Tuesdays from 13:30 to 15:30 CET in Atelier Building B, Room 314, with video appointments available for visiting researchers. Please submit a brief note via the contact form below at least 48 hours beforehand.',
  },
  {
    question: 'Are you available for keynote lectures, design juries, or peer review?',
    answer:
      'I accept a curated number of keynote invitations, external thesis jury roles, and editorial review assignments each semester. When writing, kindly include tentative dates, venue location, and the thematic scope of the program.',
  },
  {
    question: 'Can I request recommendation letters for fellowships or graduate programs?',
    answer:
      'I am glad to support former studio and seminar students with letters of recommendation. Please allow at least three weeks before your deadline and share your updated CV, statement of purpose, and a brief list of courses we completed together.',
  },
  {
    question: 'Are research datasets and timber joinery drawings publicly accessible?',
    answer:
      'Yes. Open-access joinery templates, daylight survey summaries, and bibliographic citations from funded consortium projects are distributed under a Creative Commons BY-NC license upon request through the research office.',
  },
];
