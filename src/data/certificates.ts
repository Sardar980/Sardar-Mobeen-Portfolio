export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  subtitle: string;
  completedDate: string;
  credentialId: string;
  verificationUrl: string;
  pdfPath: string;
  thumbnailPath: string;
  downloadFilename: string;
  accent: 'blue' | 'cyan' | 'indigo';
  coursesCount?: string;
}

/**
 * Verified Coursera credentials using the exact original uploaded PDFs
 * stored in `public/assets/certificates/` (unmodified) alongside page-1
 * preview thumbnails rendered directly from those PDFs.
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ibm-data-science',
    title: 'IBM Data Science Professional Certificate',
    issuer: 'IBM / Coursera',
    subtitle: 'Professional Certificate Program',
    coursesCount: '12 Courses',
    completedDate: 'December 4, 2026',
    credentialId: 'IM6PSCFL0YW7',
    verificationUrl: 'https://coursera.org/verify/professional-cert/IM6PSCFL0YW7',
    pdfPath: 'assets/certificates/ibm-data-science.pdf',
    thumbnailPath: 'assets/certificates/ibm-data-science.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_IBM_Data_Science_Professional_Certificate.pdf',
    accent: 'blue',
  },
  {
    id: 'johns-hopkins-statistics',
    title: 'Advanced Statistics for Data Science',
    issuer: 'Johns Hopkins University / Coursera',
    subtitle: 'Specialization Certificate',
    coursesCount: '4 Courses',
    completedDate: 'November 22, 2026',
    credentialId: 'GVPZMBWMNAMW',
    verificationUrl: 'https://coursera.org/verify/specialization/GVPZMBWMNAMW',
    pdfPath: 'assets/certificates/johns-hopkins-statistics.pdf',
    thumbnailPath: 'assets/certificates/johns-hopkins-statistics.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Johns_Hopkins_Advanced_Statistics.pdf',
    accent: 'indigo',
  },
  {
    id: 'data-visualization-python',
    title: 'Data Visualization with Python: Hands-On Projects',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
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
    completedDate: 'November 28, 2026',
    credentialId: 'AI0FZDOOCWND',
    verificationUrl: 'https://coursera.org/verify/AI0FZDOOCWND',
    pdfPath: 'assets/certificates/generative-ai.pdf',
    thumbnailPath: 'assets/certificates/generative-ai.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Generative_AI_Data_Science.pdf',
    accent: 'indigo',
  },
  {
    id: 'data-scientist-career-guide',
    title: 'Data Scientist Career Guide and Interview Preparation',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    completedDate: 'November 28, 2026',
    credentialId: 'DZMSC8FOX58D',
    verificationUrl: 'https://coursera.org/verify/DZMSC8FOX58D',
    pdfPath: 'assets/certificates/data-scientist-career-guide.pdf',
    thumbnailPath: 'assets/certificates/data-scientist-career-guide.jpg',
    downloadFilename: 'Mobeen_Ul_Islam_Data_Scientist_Career_Guide.pdf',
    accent: 'blue',
  },
];
