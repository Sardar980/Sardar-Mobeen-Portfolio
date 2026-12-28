export type CertificateCategory =
  | 'All'
  | 'Specializations'
  | 'IBM Data Science'
  | 'Johns Hopkins'
  | 'AI & Career';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  subtitle: string;
  category: Exclude<CertificateCategory, 'All'>;
  completedDate: string;
  credentialId: string;
  verificationUrl: string;
  pdfPath: string;
  thumbnailPath: string;
  downloadFilename: string;
  accent: 'violet' | 'blue' | 'cyan';
  coursesCount?: string;
}

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'Specializations',
  'IBM Data Science',
  'Johns Hopkins',
  'AI & Career',
];

/**
 * Exactly 14 verified Coursera credentials:
 * - 5 preserved original certificates
 * - 9 newly attached original certificates
 *
 * Explicitly excluded per user instructions:
 * - Python Project for Data Science
 * - Databases and SQL for Data Science with Python
 * - Advanced Linear Models for Data Science 2: Statistical Linear Models
 */
export const CERTIFICATES: CertificateItem[] = [
  // === 5 PRESERVED CERTIFICATES ===
  {
    id: 'ibm-data-science',
    title: 'IBM Data Science Professional Certificate',
    issuer: 'IBM / Coursera',
    subtitle: 'Professional Certificate Program',
    category: 'Specializations',
    coursesCount: '12 Courses',
    completedDate: 'December 4, 2026',
    credentialId: 'IM6PSCFL0YW7',
    verificationUrl: 'https://coursera.org/verify/professional-cert/IM6PSCFL0YW7',
    pdfPath: 'assets/certificates/ibm-data-science.pdf',
    thumbnailPath: 'assets/certificates/ibm-data-science.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_IBM_Data_Science_Professional_Certificate.pdf',
    accent: 'violet',
  },
  {
    id: 'johns-hopkins-statistics',
    title: 'Advanced Statistics for Data Science',
    issuer: 'Johns Hopkins University / Coursera',
    subtitle: 'Specialization Certificate',
    category: 'Specializations',
    coursesCount: '4 Courses',
    completedDate: 'November 22, 2026',
    credentialId: 'GVPZMBWMNAMW',
    verificationUrl: 'https://coursera.org/verify/specialization/GVPZMBWMNAMW',
    pdfPath: 'assets/certificates/johns-hopkins-statistics.pdf',
    thumbnailPath: 'assets/certificates/johns-hopkins-statistics.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Johns_Hopkins_Advanced_Statistics.pdf',
    accent: 'blue',
  },
  {
    id: 'data-visualization-python',
    title: 'Data Visualization with Python: Hands-On Projects',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'IBM Data Science',
    completedDate: 'December 4, 2026',
    credentialId: 'OXSW2H5SRHI2',
    verificationUrl: 'https://coursera.org/verify/OXSW2H5SRHI2',
    pdfPath: 'assets/certificates/data-visualization-python.pdf',
    thumbnailPath: 'assets/certificates/data-visualization-python.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Data_Visualization_with_Python.pdf',
    accent: 'cyan',
  },
  {
    id: 'generative-ai',
    title: 'Generative AI: Elevate Your Data Science Career',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'AI & Career',
    completedDate: 'November 28, 2026',
    credentialId: 'AI0FZDOOCWND',
    verificationUrl: 'https://coursera.org/verify/AI0FZDOOCWND',
    pdfPath: 'assets/certificates/generative-ai.pdf',
    thumbnailPath: 'assets/certificates/generative-ai.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Generative_AI_Data_Science.pdf',
    accent: 'violet',
  },
  {
    id: 'data-scientist-career-guide',
    title: 'Data Scientist Career Guide and Interview Preparation',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'AI & Career',
    completedDate: 'November 28, 2026',
    credentialId: 'DZMSC8FOX58D',
    verificationUrl: 'https://coursera.org/verify/DZMSC8FOX58D',
    pdfPath: 'assets/certificates/data-scientist-career-guide.pdf',
    thumbnailPath: 'assets/certificates/data-scientist-career-guide.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Data_Scientist_Career_Guide.pdf',
    accent: 'blue',
  },

  // === 9 NEWLY ADDED ORIGINAL CERTIFICATES ===
  {
    id: 'essential-tools-data-scientists',
    title: 'Essential Tools for Data Scientists: Git, Jupyter & More',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'IBM Data Science',
    completedDate: 'November 22, 2026',
    credentialId: 'YQWZAXXBGXAP',
    verificationUrl: 'https://coursera.org/verify/YQWZAXXBGXAP',
    pdfPath: 'assets/certificates/essential-tools-data-scientists.pdf',
    thumbnailPath: 'assets/certificates/essential-tools-data-scientists.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Essential_Tools_for_Data_Scientists.pdf',
    accent: 'blue',
  },
  {
    id: 'data-science-methodology',
    title: 'Data Science Methodology: Apply the Framework in Real Projects',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'IBM Data Science',
    completedDate: 'November 22, 2026',
    credentialId: 'I5F1NOJZTL21',
    verificationUrl: 'https://coursera.org/verify/I5F1NOJZTL21',
    pdfPath: 'assets/certificates/data-science-methodology.pdf',
    thumbnailPath: 'assets/certificates/data-science-methodology.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Data_Science_Methodology.pdf',
    accent: 'cyan',
  },
  {
    id: 'python-for-data-science-ai',
    title: 'Python for Data Science & AI: Hands-On Development',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'IBM Data Science',
    completedDate: 'November 22, 2026',
    credentialId: '4VI2S74BSO5I',
    verificationUrl: 'https://coursera.org/verify/4VI2S74BSO5I',
    pdfPath: 'assets/certificates/python-for-data-science-ai.pdf',
    thumbnailPath: 'assets/certificates/python-for-data-science-ai.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Python_for_Data_Science_and_AI.pdf',
    accent: 'violet',
  },
  {
    id: 'data-analysis-with-python',
    title: 'Data Analysis with Python: From Raw Data to Insights',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'IBM Data Science',
    completedDate: 'November 24, 2026',
    credentialId: 'OJH9Y1XVG6ST',
    verificationUrl: 'https://coursera.org/verify/OJH9Y1XVG6ST',
    pdfPath: 'assets/certificates/data-analysis-with-python.pdf',
    thumbnailPath: 'assets/certificates/data-analysis-with-python.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Data_Analysis_with_Python.pdf',
    accent: 'blue',
  },
  {
    id: 'machine-learning-with-python',
    title: 'Machine Learning with Python: Build Real-World ML Models',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'IBM Data Science',
    completedDate: 'November 27, 2026',
    credentialId: 'ZWI2Z9UXAV3H',
    verificationUrl: 'https://coursera.org/verify/ZWI2Z9UXAV3H',
    pdfPath: 'assets/certificates/machine-learning-with-python.pdf',
    thumbnailPath: 'assets/certificates/machine-learning-with-python.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Machine_Learning_with_Python.pdf',
    accent: 'violet',
  },
  {
    id: 'applied-data-science-capstone',
    title: 'Applied Data Science Capstone',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Capstone Certificate',
    category: 'IBM Data Science',
    completedDate: 'November 27, 2026',
    credentialId: '5D7NI9H1A1XG',
    verificationUrl: 'https://coursera.org/verify/5D7NI9H1A1XG',
    pdfPath: 'assets/certificates/applied-data-science-capstone.pdf',
    thumbnailPath: 'assets/certificates/applied-data-science-capstone.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Applied_Data_Science_Capstone.pdf',
    accent: 'cyan',
  },
  {
    id: 'advanced-linear-models-1',
    title: 'Advanced Linear Models for Data Science 1: Least Squares',
    issuer: 'Johns Hopkins University / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'Johns Hopkins',
    completedDate: 'November 22, 2026',
    credentialId: '42DM2Q88L4YN',
    verificationUrl: 'https://coursera.org/verify/42DM2Q88L4YN',
    pdfPath: 'assets/certificates/advanced-linear-models-1.pdf',
    thumbnailPath: 'assets/certificates/advanced-linear-models-1.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Advanced_Linear_Models_1.pdf',
    accent: 'blue',
  },
  {
    id: 'mathematical-biostatistics-2',
    title: 'Mathematical Biostatistics Boot Camp 2',
    issuer: 'Johns Hopkins University / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'Johns Hopkins',
    completedDate: 'November 21, 2026',
    credentialId: 'P5UW0ZUW4BIV',
    verificationUrl: 'https://coursera.org/verify/P5UW0ZUW4BIV',
    pdfPath: 'assets/certificates/mathematical-biostatistics-2.pdf',
    thumbnailPath: 'assets/certificates/mathematical-biostatistics-2.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Mathematical_Biostatistics_Boot_Camp_2.pdf',
    accent: 'violet',
  },
  {
    id: 'mathematical-biostatistics-1',
    title: 'Mathematical Biostatistics Boot Camp 1',
    issuer: 'Johns Hopkins University / Coursera',
    subtitle: 'Verified Course Certificate',
    category: 'Johns Hopkins',
    completedDate: 'November 21, 2026',
    credentialId: '90T0JL8731D1',
    verificationUrl: 'https://coursera.org/verify/90T0JL8731D1',
    pdfPath: 'assets/certificates/mathematical-biostatistics-1.pdf',
    thumbnailPath: 'assets/certificates/mathematical-biostatistics-1.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Mathematical_Biostatistics_Boot_Camp_1.pdf',
    accent: 'cyan',
  },
];
