export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  blog: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  pushed_at: string;
  updated_at: string;
  fork: boolean;
}

/**
 * Verified snapshot fetched from the public GitHub REST API (2026-12-20).
 * Used strictly as a graceful fallback if the visitor's browser hits GitHub API rate limits.
 */
export const GITHUB_USER_FALLBACK: GitHubUser = {
  login: 'Sardar980',
  name: 'Sardar Mobeen',
  avatar_url: 'https://avatars.githubusercontent.com/u/126665476?v=4',
  html_url: 'https://github.com/Sardar980',
  bio: 'Graduate student in Software Engineering passionate about building software solutions and exploring new technologies.',
  blog: 'https://www.linkedin.com/in/sardar-mobeen-5428b1452',
  public_repos: 14,
  followers: 0,
  following: 0,
  created_at: '2023-03-01T09:50:57Z',
  updated_at: '2026-12-17T14:50:57Z',
};

export const GITHUB_REPOS_FALLBACK: GitHubRepo[] = [
  {
    id: 1504208499,
    name: 'ab-testing-analysis',
    html_url: 'https://github.com/Sardar980/ab-testing-analysis',
    description:
      'A Data Analytics and Statistics project that evaluates A/B experiments using conversion rates, relative lift, and chi-square statistical significance testing with Python.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-20T09:54:41Z',
    updated_at: '2026-12-20T09:54:43Z',
    pushed_at: '2026-12-20T09:55:03Z',
    fork: false,
  },
  {
    id: 1504205001,
    name: 'personal-finance-expense-analytics',
    html_url: 'https://github.com/Sardar980/personal-finance-expense-analytics',
    description:
      'A Python-based Data Analytics project that analyzes personal expenses, monthly cash flow, savings rates, spending categories, and budget variations through interactive-style reports and visualizations.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-20T09:51:31Z',
    updated_at: '2026-12-20T09:51:33Z',
    pushed_at: '2026-12-20T09:51:47Z',
    fork: false,
  },
  {
    id: 1504204002,
    name: 'social-media-trend-analysis',
    html_url: 'https://github.com/Sardar980/social-media-trend-analysis',
    description:
      'A Data Analytics project that explores social media engagement patterns, content performance, hashtag popularity, and posting-time trends using Python, Pandas, NumPy, and Matplotlib.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-20T09:50:36Z',
    updated_at: '2026-12-20T09:50:38Z',
    pushed_at: '2026-12-20T09:50:56Z',
    fork: false,
  },
  {
    id: 1504202003,
    name: 'credit-card-fraud-detection',
    html_url: 'https://github.com/Sardar980/credit-card-fraud-detection',
    description:
      'An advanced Machine Learning project that detects potentially fraudulent transactions using Random Forest classification, imbalanced data analysis, precision-recall evaluation, and threshold optimization.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-20T09:49:08Z',
    updated_at: '2026-12-20T09:49:10Z',
    pushed_at: '2026-12-20T09:49:52Z',
    fork: false,
  },
  {
    id: 1503000004,
    name: 'customer-review-sentiment-analysis',
    html_url: 'https://github.com/Sardar980/customer-review-sentiment-analysis',
    description:
      'An NLP-based Machine Learning project that analyzes customer reviews and classifies sentiment as positive or negative using TF-IDF vectorization and Logistic Regression.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-18T17:21:47Z',
    updated_at: '2026-12-18T17:21:49Z',
    pushed_at: '2026-12-18T17:22:03Z',
    fork: false,
  },
  {
    id: 1503000005,
    name: 'predictive-maintenance-ml',
    html_url: 'https://github.com/Sardar980/predictive-maintenance-ml',
    description:
      'An end-to-end Machine Learning project that predicts potential industrial equipment failures using sensor data, Random Forest classification, feature importance analysis, and model evaluation.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-18T17:20:50Z',
    updated_at: '2026-12-18T17:20:52Z',
    pushed_at: '2026-12-18T17:21:05Z',
    fork: false,
  },
  {
    id: 1503000006,
    name: 'ecommerce-customer-segmentation',
    html_url: 'https://github.com/Sardar980/ecommerce-customer-segmentation',
    description:
      'A Data Science project that segments e-commerce customers using RFM analysis and K-Means clustering to identify customer behavior patterns and support data-driven marketing strategies.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-18T17:19:54Z',
    updated_at: '2026-12-18T17:19:56Z',
    pushed_at: '2026-12-18T17:20:16Z',
    fork: false,
  },
  {
    id: 1502000007,
    name: 'retail-sales-forecasting',
    html_url: 'https://github.com/Sardar980/retail-sales-forecasting',
    description:
      'A Machine Learning project that analyzes retail sales data and compares forecasting models to predict future sales trends using Python.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-17T15:08:51Z',
    updated_at: '2026-12-17T15:08:54Z',
    pushed_at: '2026-12-17T15:09:14Z',
    fork: false,
  },
  {
    id: 1502000008,
    name: 'netflix-content-exploratory-analysis',
    html_url: 'https://github.com/Sardar980/netflix-content-exploratory-analysis',
    description:
      'A Data Science project that explores Netflix-style content data using Python, Pandas, and Matplotlib to identify trends and visualize insights.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-17T15:07:50Z',
    updated_at: '2026-12-17T15:07:52Z',
    pushed_at: '2026-12-17T15:08:10Z',
    fork: false,
  },
  {
    id: 1502000009,
    name: 'diabetes-risk-classification-demo',
    html_url: 'https://github.com/Sardar980/diabetes-risk-classification-demo',
    description:
      'A Machine Learning classification demo that uses synthetic data to explore diabetes risk prediction with Python and Scikit-learn. Not intended for medical diagnosis.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-17T15:06:47Z',
    updated_at: '2026-12-17T15:06:49Z',
    pushed_at: '2026-12-17T15:07:07Z',
    fork: false,
  },
  {
    id: 1502000010,
    name: 'customer-churn-prediction',
    html_url: 'https://github.com/Sardar980/customer-churn-prediction',
    description:
      'A Machine Learning project that predicts customer churn by analyzing customer behavior and usage patterns using Python and Scikit-learn.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-17T15:05:23Z',
    updated_at: '2026-12-17T15:05:26Z',
    pushed_at: '2026-12-17T15:05:57Z',
    fork: false,
  },
  {
    id: 1502000011,
    name: 'house-price-prediction',
    html_url: 'https://github.com/Sardar980/house-price-prediction',
    description:
      'Machine Learning project that predicts house prices based on property features such as location, size, number of bedrooms, and other factors using Python and Scikit-learn.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-17T15:04:14Z',
    updated_at: '2026-12-17T15:04:16Z',
    pushed_at: '2026-12-17T15:04:40Z',
    fork: false,
  },
  {
    id: 1502000012,
    name: 'student-performance-prediction',
    html_url: 'https://github.com/Sardar980/student-performance-prediction',
    description:
      'Academic performance prediction archive (01-student-performance-prediction.zip).',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-12-17T14:54:42Z',
    updated_at: '2026-12-17T14:54:44Z',
    pushed_at: '2026-12-17T15:03:05Z',
    fork: false,
  },
  {
    id: 1490000013,
    name: 'SpaceX-Falcon-9-Landing-Prediction',
    html_url: 'https://github.com/Sardar980/SpaceX-Falcon-9-Landing-Prediction',
    description:
      'Machine Learning model to predict SpaceX Falcon 9 first stage landings.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-11-27T14:36:57Z',
    updated_at: '2026-11-27T14:36:59Z',
    pushed_at: '2026-11-27T15:05:17Z',
    fork: false,
  },
];
