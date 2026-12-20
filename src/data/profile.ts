export const PROFILE = {
  fullName: 'Mobeen Ul Islam',
  firstName: 'Mobeen',
  displayRole: 'Software Engineering Graduate | Data Science & Machine Learning Enthusiast',
  headline:
    'Software Engineering Graduate | Aspiring Data Scientist | Machine Learning & AI Enthusiast',
  shortBio:
    'BS Software Engineering graduate focused on Python, Data Science, Machine Learning, AI, and practical software solutions — turning raw data into clear, actionable insights.',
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
  profileImage: 'assets/profile.jpg',
  cvPath: 'assets/Europass_CV.pdf',
  cvDownloadName: 'Mobeen_Ul_Islam_Europass_CV.pdf',
  university: 'Abbottabad University of Science and Technology',
  degree: 'Bachelor of Science in Software Engineering',
  cgpa: '3.40 / 4.00',
  graduationYear: '2026',
} as const;

export const ABOUT_PARAGRAPHS = [
  'I am a Bachelor of Science in Software Engineering graduate from Abbottabad University of Science and Technology (CGPA 3.40 / 4.00), combining structured software engineering fundamentals with a strong focus on Python, Data Science, Machine Learning, and Artificial Intelligence.',
  'Through practical project development and continuous learning — including verified credentials from IBM and Johns Hopkins University on Coursera — I enjoy working across the full analytical workflow: cleaning and exploring datasets, building predictive models with Scikit-learn, evaluating statistical hypotheses, and communicating findings clearly.',
  'Alongside my academic background, my earlier workplace safety support experience at Pakistan Ordnance Factories strengthened my discipline, attention to detail, observation skills, and collaborative problem-solving. I am actively seeking opportunities where I can grow as a Data Scientist, ML Engineer, or Software Developer while contributing reliable, evidence-driven work.',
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
      'Focused on software engineering principles, databases, programming, web technologies, and applied data science & machine learning coursework and projects.',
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
      'Non-software operational safety support role demonstrating discipline, hazard awareness, and structured reporting.',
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
    title: 'Programming',
    subtitle: 'Core scripting and application languages',
    skills: ['Python', 'JavaScript'],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    subtitle: 'Exploration, wrangling, and visual storytelling',
    skills: ['Pandas', 'NumPy', 'Data Analysis', 'Data Visualization'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    subtitle: 'Supervised modeling and evaluation workflows',
    skills: ['Scikit-learn', 'Classification', 'Regression', 'Predictive Modelling'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured querying and schema fundamentals',
    skills: ['SQL', 'Database Management Systems'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Responsive interfaces and modern frontend fundamentals',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    subtitle: 'Version control and interactive notebooks',
    skills: ['Git', 'GitHub', 'Jupyter Notebook'],
  },
  {
    id: 'other',
    title: 'Additional Skills',
    subtitle: 'Creative communication and digital presence',
    skills: ['Graphic Design', 'SEO', 'Digital Marketing'],
  },
];
