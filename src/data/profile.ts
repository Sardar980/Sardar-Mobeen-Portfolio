export const PROFILE = {
  fullName: 'Mobeen Ul Islam',
  firstName: 'Mobeen',
  brandMark: 'SARDAR MOBEEN • MOBEEN DIGITAL SOLUTIONS',
  footerCredit: 'CREATED BY SARDAR MOBEEN • MOBEEN DIGITAL SOLUTIONS',
  displayRole: 'Software Engineering Graduate | Full-Stack, AI & Data Science Builder',
  headline:
    'Software Engineering Graduate | Aspiring Data Scientist | Machine Learning & AI Enthusiast',
  shortBio:
    'BS Software Engineering graduate building full-stack web apps, 3D interactive experiences, Android AR games, and Python machine learning systems under Mobeen Digital Solutions.',
  location: 'Havelian, Abbottabad, Pakistan',
  email: 'sardarmobeen345@gmail.com',
  phones: [
    { label: 'Primary Phone', display: '+92 312 574 4758', raw: '+923125744758' },
    { label: 'Secondary Phone', display: '+92 305 153 5565', raw: '+923051535565' },
  ],
  whatsappUrl: 'https://wa.me/923125744758',
  githubUrl: 'https://github.com/Sardar980',
  githubUsername: 'Sardar980',
  linkedinUrl: 'https://www.linkedin.com/in/sardar-mobeen-5428b1452',
  vercelPortfolioUrl: 'https://sardar-mobeen-portfolio.vercel.app',
  githubPagesUrl: 'https://sardar980.github.io/Sardar-Mobeen-Portfolio/',
  profileImage: 'assets/profile.jpg',
  cvPath: 'assets/Europass_CV.pdf',
  cvDownloadName: 'Mobeen_Ul_Islam_Europass_CV.pdf',
  university: 'Abbottabad University of Science and Technology',
  degree: 'Bachelor of Science in Software Engineering',
  cgpa: '3.40 / 4.00',
  graduationYear: '2026',
} as const;

export const ABOUT_PARAGRAPHS = [
  'I am a Bachelor of Science in Software Engineering graduate from Abbottabad University of Science and Technology (CGPA 3.40 / 4.00), combining structured software engineering fundamentals with hands-on work across full-stack web development, interactive 3D/AR applications, Python, Data Science, and Machine Learning.',
  'Under the independent brand Mobeen Digital Solutions, I design, build, and deploy complete digital products — ranging from school ERP platforms and client management apps to real-time 3D WebGL experiences, Android AR games, and analytical ML pipelines backed by 14 verified Coursera credentials from IBM and Johns Hopkins University.',
  'Alongside my academic background, my earlier workplace safety support experience at Pakistan Ordnance Factories strengthened my discipline, attention to detail, hazard awareness, and structured reporting habits. I focus on delivering honest, practical, maintainable software.',
] as const;

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
  details: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Science in Software Engineering',
    institution: 'Abbottabad University of Science and Technology',
    period: '2022 – 2026',
    scoreLabel: 'CGPA',
    scoreValue: '3.40 / 4.00',
    location: 'Abbottabad, Pakistan',
    details:
      'Focused on software engineering principles, databases, OOP, web technologies, software quality assurance, and applied data science & machine learning projects.',
  },
  {
    degree: 'FSc Pre-Engineering',
    institution: 'Board of Intermediate and Secondary Education, Abbottabad',
    period: '2016 – 2018',
    scoreLabel: 'Marks',
    scoreValue: '802 / 1100',
    location: 'Abbottabad, Pakistan',
    details:
      'Strong analytical foundation in mathematics, physics, and structured scientific problem solving.',
  },
  {
    degree: 'Matriculation',
    institution: 'Board of Intermediate and Secondary Education, Abbottabad',
    period: '2014 – 2016',
    scoreLabel: 'Marks',
    scoreValue: '832 / 1100',
    location: 'Abbottabad, Pakistan',
    details: 'Completed secondary education with solid academic performance in science subjects.',
  },
];

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  location: string;
  contextNote: string;
  responsibilities: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    organization: 'Pakistan Ordnance Factories (POF)',
    role: 'Workplace / Safety Support',
    period: 'December 2020 – October 2022',
    location: 'Pakistan',
    contextNote:
      'Operational workplace safety support role — presented accurately and not framed as software engineering employment.',
    responsibilities: [
      'Monitored workplace safety in areas where workers operated machinery.',
      'Observed work activities for safety compliance.',
      'Identified potential workplace hazards.',
      'Supported safe working practices.',
      'Reported unsafe conditions to relevant personnel.',
    ],
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core application and analytical languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend & 3D Web',
    subtitle: 'Modern interfaces, PWAs, and interactive WebGL',
    skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Three.js / WebGL', 'HTML & CSS'],
  },
  {
    id: 'mobile-ar',
    title: 'Android & Interactive',
    subtitle: 'Mobile packaging, ARCore, and real-time systems',
    skills: ['Capacitor Android', 'ARCore / CameraX', 'HTML5 Canvas', 'PWA Offline-First'],
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    subtitle: 'Statistical modeling, EDA, and visual storytelling',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Data Analysis', 'A/B Testing', 'Biostatistics'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning & AI',
    subtitle: 'Supervised, unsupervised, and NLP workflows',
    skills: ['Scikit-learn', 'Classification', 'Regression', 'Random Forest', 'K-Means & RFM', 'TF-IDF NLP'],
  },
  {
    id: 'databases',
    title: 'Data & Backend',
    subtitle: 'Relational schemas, persistence, and APIs',
    skills: ['DBMS', 'Supabase', 'Node.js WebSockets', 'LocalStorage Architecture'],
  },
  {
    id: 'tools',
    title: 'Tools, Cloud & Creative',
    subtitle: 'Version control, deployments, and brand design',
    skills: ['Git & GitHub', 'Vercel', 'Jupyter Notebook', 'Graphic Design', 'SEO', 'Digital Marketing'],
  },
];
