export type ProjectCategory =
  | 'Machine Learning'
  | 'Data Analytics'
  | 'AI & NLP'
  | 'Capstone'
  | 'Concept';

export type ProjectStatus =
  | 'Completed Repo'
  | 'Capstone Report'
  | 'ML Demo'
  | 'Concept / Planned';

export type ArtworkVariant =
  | 'student'
  | 'house'
  | 'churn'
  | 'diabetes'
  | 'netflix'
  | 'retail'
  | 'resume'
  | 'stylelens'
  | 'spacex'
  | 'fraud'
  | 'maintenance'
  | 'segmentation'
  | 'sentiment'
  | 'abtest'
  | 'social'
  | 'finance';

export interface ProjectItem {
  id: string;
  slotNumber: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  artwork: ArtworkVariant;
  technologies: string[];
  githubRepoName?: string;
  githubUrl?: string;
  artifactName?: string;
  liveDemoUrl?: string;
  updatedDate?: string;
  highlights: string[];
  disclaimer?: string;
}

/**
 * Verified projects mapped directly to real public repositories on https://github.com/Sardar980
 * alongside planned AI application concepts clearly labeled as concepts (not deployed apps).
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'student-performance-prediction',
    slotNumber: '01',
    title: 'Student Performance Prediction',
    shortDescription:
      'Machine learning workflow exploring factors linked to academic performance and predicting student outcomes.',
    fullDescription:
      'A supervised machine learning repository analyzing academic and study-related indicators to predict student performance. The source bundle is archived inside the public GitHub repository for review.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: true,
    artwork: 'student',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Regression / Classification'],
    githubRepoName: 'student-performance-prediction',
    githubUrl: 'https://github.com/Sardar980/student-performance-prediction',
    artifactName: '01-student-performance-prediction.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Public repository published on GitHub under Sardar980',
      'Contains packaged source archive (01-student-performance-prediction.zip)',
      'Structured predictive modeling approach for educational datasets',
    ],
    disclaimer:
      'Note: The GitHub repository description currently contains placeholder text from another repo; the archive file itself is 01-student-performance-prediction.zip.',
  },
  {
    id: 'house-price-prediction',
    slotNumber: '02',
    title: 'House Price Prediction',
    shortDescription:
      'Predicts residential property prices from features such as location, size, and bedroom count using Python and Scikit-learn.',
    fullDescription:
      'Regression-based machine learning project focused on estimating house prices from structured real-estate attributes including location, floor area, number of bedrooms, and supporting property characteristics.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: true,
    artwork: 'house',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Regression'],
    githubRepoName: 'house-price-prediction',
    githubUrl: 'https://github.com/Sardar980/house-price-prediction',
    artifactName: '02-house-price-prediction.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Feature-driven property valuation workflow',
      'Regression modeling using Python and Scikit-learn',
      'Source archive published at Sardar980/house-price-prediction',
    ],
  },
  {
    id: 'customer-churn-prediction',
    slotNumber: '03',
    title: 'Customer Churn Prediction',
    shortDescription:
      'Predicts customer churn by analyzing behavioral signals and service usage patterns with Python and Scikit-learn.',
    fullDescription:
      'Classification project designed to identify customers at risk of churning from behavioral and usage metrics so teams can examine retention drivers before attrition occurs.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: true,
    artwork: 'churn',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Classification'],
    githubRepoName: 'customer-churn-prediction',
    githubUrl: 'https://github.com/Sardar980/customer-churn-prediction',
    artifactName: '03-customer-churn-prediction.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Customer behavior and usage-pattern analysis',
      'Binary classification pipeline for churn identification',
      'Source archive published at Sardar980/customer-churn-prediction',
    ],
  },
  {
    id: 'diabetes-risk-classification-demo',
    slotNumber: '04',
    title: 'Diabetes Risk Classification Demo',
    shortDescription:
      'Educational classification demo exploring diabetes risk prediction on synthetic data with Python and Scikit-learn.',
    fullDescription:
      'A machine learning classification demonstration built strictly on synthetic data to study preprocessing, model training, and risk classification workflows. Intended purely for learning and portfolio demonstration.',
    category: 'Machine Learning',
    status: 'ML Demo',
    featured: true,
    artwork: 'diabetes',
    technologies: ['Python', 'Scikit-learn', 'Classification', 'Synthetic Data'],
    githubRepoName: 'diabetes-risk-classification-demo',
    githubUrl: 'https://github.com/Sardar980/diabetes-risk-classification-demo',
    artifactName: '04-diabetes-risk-classification-demo.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Uses synthetic dataset for safe educational exploration',
      'Demonstrates classification modeling with Scikit-learn',
      'Archived cleanly in public GitHub repository',
    ],
    disclaimer:
      'Educational demo using synthetic data only — strictly not intended for medical diagnosis or clinical decision-making.',
  },
  {
    id: 'netflix-content-exploratory-analysis',
    slotNumber: '05',
    title: 'Netflix Content Exploratory Analysis',
    shortDescription:
      'Exploratory data analysis of Netflix-style catalog data using Python, Pandas, and Matplotlib to uncover visual trends.',
    fullDescription:
      'A data science EDA project examining content categories, release timelines, and catalog patterns to produce clear statistical summaries and visual insights with Matplotlib and Pandas.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: true,
    artwork: 'netflix',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'EDA'],
    githubRepoName: 'netflix-content-exploratory-analysis',
    githubUrl: 'https://github.com/Sardar980/netflix-content-exploratory-analysis',
    artifactName: '05-netflix-content-exploratory-analysis.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Structured exploratory analysis on entertainment catalog data',
      'Trend identification and visual storytelling with Matplotlib',
      'Source archive published on GitHub',
    ],
  },
  {
    id: 'retail-sales-forecasting',
    slotNumber: '06',
    title: 'Retail Sales Forecasting',
    shortDescription:
      'Analyzes retail sales history and compares forecasting models to project future sales trends using Python.',
    fullDescription:
      'Time-oriented analytics and machine learning project comparing forecasting approaches on historical retail sales records to examine seasonal dynamics and forward demand trends.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: true,
    artwork: 'retail',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Forecasting'],
    githubRepoName: 'retail-sales-forecasting',
    githubUrl: 'https://github.com/Sardar980/retail-sales-forecasting',
    artifactName: '06-retail-sales-forecasting.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Comparative evaluation across forecasting approaches',
      'Historical retail trend analysis and visualization',
      'Source archive available on GitHub',
    ],
  },
  {
    id: 'smart-cv-resume-analyzer',
    slotNumber: '07',
    title: 'Smart CV Resume Analyzer',
    shortDescription:
      'Planned AI/NLP tool concept for parsing resumes, matching key skills, and highlighting structured feedback for job seekers.',
    fullDescription:
      'An in-progress project concept focused on extracting text and structured attributes from candidate CVs, comparing skill coverage against role descriptions, and presenting concise improvement suggestions. No public repository or live deployment is published yet.',
    category: 'Concept',
    status: 'Concept / Planned',
    featured: true,
    artwork: 'resume',
    technologies: ['Python', 'NLP', 'Text Parsing', 'Concept Design'],
    highlights: [
      'Designed around structured resume text extraction and skill matching',
      'Clearly categorized as a concept until source code is published',
      'Future integration target for GitHub repository & interactive demo',
    ],
    disclaimer:
      'Project concept — not yet published to GitHub and no live deployment exists yet.',
  },
  {
    id: 'stylelens-virtual-try-on',
    slotNumber: '08',
    title: 'StyleLens — AI Virtual Try-On & Smart Wardrobe Stylist',
    shortDescription:
      'Vision and AI concept exploring smart wardrobe organization and virtual try-on outfit recommendations.',
    fullDescription:
      'A creative AI product concept envisioning a smart wardrobe assistant that pairs user-curated garments with outfit pairing guidance and virtual try-on workflows. Currently documented as a planned project concept.',
    category: 'Concept',
    status: 'Concept / Planned',
    featured: true,
    artwork: 'stylelens',
    technologies: ['AI Vision', 'Python', 'UX Concept', 'Smart Styling'],
    highlights: [
      'Explores outfit compatibility and wardrobe discovery',
      'Product concept preserved transparently without false deployment claims',
      'Planned for phased prototyping and repository release',
    ],
    disclaimer:
      'Project concept — not yet published to GitHub and no live deployment exists yet.',
  },
  {
    id: 'spacex-falcon-9-landing-prediction',
    slotNumber: '09',
    title: 'SpaceX Falcon 9 Landing Prediction',
    shortDescription:
      'Capstone machine learning project predicting SpaceX Falcon 9 first-stage booster landing outcomes.',
    fullDescription:
      'Completed as part of the IBM Data Science capstone track, this repository contains the improved capstone report PDF investigating launch characteristics and machine learning classifiers for first-stage landing prediction.',
    category: 'Capstone',
    status: 'Capstone Report',
    featured: true,
    artwork: 'spacex',
    technologies: ['Python', 'Machine Learning', 'Data Science', 'Capstone PDF'],
    githubRepoName: 'SpaceX-Falcon-9-Landing-Prediction',
    githubUrl: 'https://github.com/Sardar980/SpaceX-Falcon-9-Landing-Prediction',
    artifactName: 'Mobeen_Ul_Islam_SpaceX_Capstone_Improved.pdf',
    updatedDate: 'November 27, 2026',
    highlights: [
      'Includes full capstone report PDF (Mobeen_Ul_Islam_SpaceX_Capstone_Improved.pdf)',
      'Applies data collection, analysis, visualization, and classification',
      'Connected directly to the IBM Data Science learning journey',
    ],
  },
  {
    id: 'credit-card-fraud-detection',
    slotNumber: '10',
    title: 'Credit Card Fraud Detection',
    shortDescription:
      'Detects potentially fraudulent transactions using Random Forest, imbalanced data analysis, precision-recall evaluation, and threshold tuning.',
    fullDescription:
      'An advanced machine learning classification project addressing class imbalance in transaction data using Random Forest, precision-recall metrics, and decision threshold optimization.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: false,
    artwork: 'fraud',
    technologies: ['Python', 'Random Forest', 'Scikit-learn', 'Imbalanced Data'],
    githubRepoName: 'credit-card-fraud-detection',
    githubUrl: 'https://github.com/Sardar980/credit-card-fraud-detection',
    artifactName: '10-credit-card-fraud-detection.zip',
    updatedDate: 'December 20, 2026',
    highlights: [
      'Random Forest classification tailored to imbalanced classes',
      'Evaluated using precision-recall curves rather than accuracy alone',
      'Decision threshold optimization explored in source archive',
    ],
  },
  {
    id: 'predictive-maintenance-ml',
    slotNumber: '11',
    title: 'Predictive Maintenance ML',
    shortDescription:
      'End-to-end ML project predicting industrial equipment failures using sensor data, Random Forest, and feature importance.',
    fullDescription:
      'Machine learning workflow modeling industrial sensor telemetry to anticipate equipment failure events, complete with feature importance inspection and model evaluation.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: false,
    artwork: 'maintenance',
    technologies: ['Python', 'Random Forest', 'Feature Importance', 'Sensor Data'],
    githubRepoName: 'predictive-maintenance-ml',
    githubUrl: 'https://github.com/Sardar980/predictive-maintenance-ml',
    artifactName: '08-predictive-maintenance-ml.zip',
    updatedDate: 'December 18, 2026',
    highlights: [
      'Sensor-driven failure risk modeling',
      'Feature importance ranking for interpretability',
      'Public repository archive on GitHub',
    ],
  },
  {
    id: 'ecommerce-customer-segmentation',
    slotNumber: '12',
    title: 'E-Commerce Customer Segmentation',
    shortDescription:
      'Segments e-commerce customers using RFM analysis and K-Means clustering to surface actionable behavioral groups.',
    fullDescription:
      'Unsupervised data science project applying Recency-Frequency-Monetary (RFM) scoring paired with K-Means clustering to uncover distinct customer cohorts for marketing strategy.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: false,
    artwork: 'segmentation',
    technologies: ['Python', 'K-Means', 'RFM Analysis', 'Clustering'],
    githubRepoName: 'ecommerce-customer-segmentation',
    githubUrl: 'https://github.com/Sardar980/ecommerce-customer-segmentation',
    artifactName: '07-ecommerce-customer-segmentation.zip',
    updatedDate: 'December 18, 2026',
    highlights: [
      'RFM behavioral scoring combined with K-Means clustering',
      'Customer cohort profiling for marketing insights',
      'Public repository archive on GitHub',
    ],
  },
  {
    id: 'customer-review-sentiment-analysis',
    slotNumber: '13',
    title: 'Customer Review Sentiment Analysis',
    shortDescription:
      'NLP project classifying customer review sentiment as positive or negative using TF-IDF vectorization and Logistic Regression.',
    fullDescription:
      'Text analytics and natural language processing pipeline converting customer reviews into TF-IDF feature representations and classifying sentiment polarity using Logistic Regression.',
    category: 'AI & NLP',
    status: 'Completed Repo',
    featured: false,
    artwork: 'sentiment',
    technologies: ['Python', 'NLP', 'TF-IDF', 'Logistic Regression'],
    githubRepoName: 'customer-review-sentiment-analysis',
    githubUrl: 'https://github.com/Sardar980/customer-review-sentiment-analysis',
    artifactName: '09-customer-review-sentiment-analysis.zip',
    updatedDate: 'December 18, 2026',
    highlights: [
      'TF-IDF text vectorization pipeline',
      'Binary sentiment classification with Logistic Regression',
      'Public repository archive on GitHub',
    ],
  },
  {
    id: 'ab-testing-analysis',
    slotNumber: '14',
    title: 'A/B Testing Analysis',
    shortDescription:
      'Evaluates A/B experiments using conversion rates, relative lift, and chi-square statistical significance testing with Python.',
    fullDescription:
      'Data analytics and statistics project measuring experimental outcomes through conversion-rate comparisons, relative lift calculations, and chi-square hypothesis testing.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: false,
    artwork: 'abtest',
    technologies: ['Python', 'Statistics', 'Chi-Square Test', 'Hypothesis Testing'],
    githubRepoName: 'ab-testing-analysis',
    githubUrl: 'https://github.com/Sardar980/ab-testing-analysis',
    artifactName: '13-ab-testing-analysis.zip',
    updatedDate: 'December 20, 2026',
    highlights: [
      'Conversion rate and relative lift measurement',
      'Chi-square statistical significance evaluation',
      'Directly aligned with Advanced Statistics coursework',
    ],
  },
  {
    id: 'social-media-trend-analysis',
    slotNumber: '15',
    title: 'Social Media Trend Analysis',
    shortDescription:
      'Explores social engagement patterns, content performance, hashtag popularity, and posting-time trends in Python.',
    fullDescription:
      'Exploratory analytics project examining social media metrics across engagement, content format, hashtags, and timing using Python, Pandas, NumPy, and Matplotlib.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: false,
    artwork: 'social',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    githubRepoName: 'social-media-trend-analysis',
    githubUrl: 'https://github.com/Sardar980/social-media-trend-analysis',
    artifactName: '11-social-media-trend-analysis.zip',
    updatedDate: 'December 20, 2026',
    highlights: [
      'Engagement and posting-time trend analysis',
      'Hashtag and content-format visual exploration',
      'Public repository archive on GitHub',
    ],
  },
  {
    id: 'personal-finance-expense-analytics',
    slotNumber: '16',
    title: 'Personal Finance Expense Analytics',
    shortDescription:
      'Analyzes personal expenses, monthly cash flow, savings rates, spending categories, and budget variations in Python.',
    fullDescription:
      'Python-based analytics project summarizing personal cash flow, category spending breakdowns, savings rate patterns, and budget variance with clear visual reporting.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: false,
    artwork: 'finance',
    technologies: ['Python', 'Pandas', 'Data Visualization', 'Analytics'],
    githubRepoName: 'personal-finance-expense-analytics',
    githubUrl: 'https://github.com/Sardar980/personal-finance-expense-analytics',
    artifactName: '12-personal-finance-expense-analytics.zip',
    updatedDate: 'December 20, 2026',
    highlights: [
      'Cash flow, savings rate, and budget-variance analysis',
      'Visual report generation for spending categories',
      'Public repository archive on GitHub',
    ],
  },
];

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Machine Learning',
  'Data Analytics',
  'AI & NLP',
  'Capstone',
  'Concept',
];
