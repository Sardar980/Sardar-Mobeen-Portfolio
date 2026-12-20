export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  subtitle: string;
  completedDate: string;
  credentialId: string;
  verificationUrl: string;
  pdfPath: string;
  accent: 'blue' | 'cyan' | 'indigo';
  coursesCount?: string;
}

/**
 * Verified credentials — exact titles, dates, verification URLs, and expected local PDF paths.
 * Place the original PDFs inside `public/assets/certificates/` to enable inline PDF viewing.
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
    accent: 'blue',
  },
  {
    id: 'johns-hopkins-statistics',
    title: 'Advanced Statistics for Data Science',
    issuer: 'Johns Hopkins University',
    subtitle: 'Specialization',
    coursesCount: '4 Courses',
    completedDate: 'November 22, 2026',
    credentialId: 'GVPZMBWMNAMW',
    verificationUrl: 'https://coursera.org/verify/specialization/GVPZMBWMNAMW',
    pdfPath: 'assets/certificates/johns-hopkins-statistics.pdf',
    accent: 'indigo',
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization with Python: Hands-On Projects',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    completedDate: 'December 4, 2026',
    credentialId: 'OXSW2H5SRHI2',
    verificationUrl: 'https://coursera.org/verify/OXSW2H5SRHI2',
    pdfPath: 'assets/certificates/data-visualization.pdf',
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
    accent: 'indigo',
  },
  {
    id: 'data-scientist-career',
    title: 'Data Scientist Career Guide and Interview Preparation',
    issuer: 'IBM / Coursera',
    subtitle: 'Verified Course Certificate',
    completedDate: 'November 28, 2026',
    credentialId: 'DZMSC8FOX58D',
    verificationUrl: 'https://coursera.org/verify/DZMSC8FOX58D',
    pdfPath: 'assets/certificates/data-scientist-career.pdf',
    accent: 'blue',
  },
];
