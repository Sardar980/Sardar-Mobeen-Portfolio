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

export const GITHUB_USER_FALLBACK: GitHubUser = {
  login: 'Sardar980',
  name: 'Sardar Mobeen',
  avatar_url: 'https://avatars.githubusercontent.com/u/126665476?v=4',
  html_url: 'https://github.com/Sardar980',
  bio: 'Graduate student in Software Engineering passionate about building software solutions and exploring new technologies.',
  blog: 'https://www.linkedin.com/in/sardar-mobeen-5428b1452',
  public_repos: 31,
  followers: 0,
  following: 0,
  created_at: '2023-03-01T09:50:57Z',
  updated_at: '2026-12-31T08:42:36Z',
};

export const GITHUB_REPOS_FALLBACK: GitHubRepo[] = [
  {
    "id": 1519991210,
    "name": "noor-e-tilawat",
    "html_url": "https://github.com/Sardar980/noor-e-tilawat",
    "description": "نورِ تلاوت | NOOR-E-TILAWAT — Complete Islamic Holy Quran (604-page 15-Line Madinah Mushaf), Rooh-e-Quran 25 Qaris, 7 Manzils, Adhan, Prayer Times, Qibla & Supabase Sync (Web + Android 12–16).",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-31T06:40:00Z",
    "pushed_at": "2026-12-31T08:42:36Z",
    "updated_at": "2026-12-31T08:42:36Z",
    "fork": false
  },
  {
    "id": 1515211433,
    "name": "mobeen-clientflow",
    "html_url": "https://github.com/Sardar980/mobeen-clientflow",
    "description": null,
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-28T14:00:48Z",
    "pushed_at": "2026-12-28T15:33:12Z",
    "updated_at": "2026-12-28T15:33:16Z",
    "fork": false
  },
  {
    "id": 1513492539,
    "name": "mobeen-drive-open-world",
    "html_url": "https://github.com/Sardar980/mobeen-drive-open-world",
    "description": "MOBEEN DRIVE: OPEN WORLD \u2014 Realistic 3D Open-World Driving & Racing Game by Sardar Mobeen \u2022 Mobeen Digital Solutions",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-27T08:10:29Z",
    "pushed_at": "2026-12-27T18:56:33Z",
    "updated_at": "2026-12-27T08:48:24Z",
    "fork": false
  },
  {
    "id": 1514097880,
    "name": "mobeen-daily-pro",
    "html_url": "https://github.com/Sardar980/mobeen-daily-pro",
    "description": "Premium personal productivity, habit tracking, daily streaks, goals and focus management platform built by Mobeen Digital Solutions.",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-27T18:06:50Z",
    "pushed_at": "2026-12-27T18:14:27Z",
    "updated_at": "2026-12-27T18:07:43Z",
    "fork": false
  },
  {
    "id": 1513456496,
    "name": "mobeen-pocket-arcade",
    "html_url": "https://github.com/Sardar980/mobeen-pocket-arcade",
    "description": "MOBEEN POCKET ARCADE \u2014 Ultimate Retro Gaming Hub with 8 playable arcade games, missions, progression, cosmetics store, and offline PWA. Created by Sardar Mobeen \u2022 Mobeen Digital Solutions.",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-27T07:25:21Z",
    "pushed_at": "2026-12-27T09:05:14Z",
    "updated_at": "2026-12-27T07:27:17Z",
    "fork": false
  },
  {
    "id": 1512852993,
    "name": "orbitverse-3d",
    "html_url": "https://github.com/Sardar980/orbitverse-3d",
    "description": "ORBITVERSE 3D \u2014 Explore the Universe | Interactive 3D Space Exploration Platform created by Sardar Mobeen \u2022 Mobeen Digital Solutions",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-26T17:56:11Z",
    "pushed_at": "2026-12-26T17:56:57Z",
    "updated_at": "2026-12-26T18:11:38Z",
    "fork": false
  },
  {
    "id": 1507458610,
    "name": "weatherwise360",
    "html_url": "https://github.com/Sardar980/weatherwise360",
    "description": "WeatherWise 360 \u2013 A Global Weather Intelligence Platform featuring live weather updates, interactive maps, forecasts, air quality monitoring, AI weather insights, travel planning and personalized dashboards. Developed by Mobeen Ul Islam.",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-22T16:57:57Z",
    "pushed_at": "2026-12-26T13:39:43Z",
    "updated_at": "2026-12-22T16:58:30Z",
    "fork": false
  },
  {
    "id": 1510430285,
    "name": "mobeen-strike-ar",
    "html_url": "https://github.com/Sardar980/mobeen-strike-ar",
    "description": "Mobeen Strike AR \u2014 Advanced Multiplayer Augmented Reality Android Game (Native CameraX, ARCore, LAN Wi-Fi, HTML5/TypeScript, Supabase) \u2014 Created & Developed by Sardar Mobeen",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-24T17:28:15Z",
    "pushed_at": "2026-12-26T10:58:29Z",
    "updated_at": "2026-12-24T17:32:29Z",
    "fork": false
  },
  {
    "id": 1511681381,
    "name": "snapqr",
    "html_url": "https://github.com/Sardar980/snapqr",
    "description": "SnapQR \u2013 Smart QR Code Studio built with React, TypeScript, and Vite",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-25T18:22:13Z",
    "pushed_at": "2026-12-25T18:22:43Z",
    "updated_at": "2026-12-25T18:28:38Z",
    "fork": false
  },
  {
    "id": 1510378816,
    "name": "mobeenverse",
    "html_url": "https://github.com/Sardar980/mobeenverse",
    "description": "MobeenVerse \u2013 Create, Play & Explore | Futuristic MemeCraft Creative Studio & 5-Game Gaming Arcade by Sardar Mobeen",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-24T16:40:32Z",
    "pushed_at": "2026-12-24T16:40:59Z",
    "updated_at": "2026-12-24T16:45:14Z",
    "fork": false
  },
  {
    "id": 1508525353,
    "name": "weatherwise360-design-reference",
    "html_url": "https://github.com/Sardar980/weatherwise360-design-reference",
    "description": null,
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-23T10:57:59Z",
    "pushed_at": "2026-12-23T10:58:29Z",
    "updated_at": "2026-12-23T10:58:01Z",
    "fork": false
  },
  {
    "id": 1506978788,
    "name": "launchpad-interactive-projects",
    "html_url": "https://github.com/Sardar980/launchpad-interactive-projects",
    "description": "A collection of three fully interactive web applications featuring an analytics dashboard, e-commerce store, and task management system, built with HTML, CSS, and JavaScript.",
    "language": "JavaScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-22T10:47:25Z",
    "pushed_at": "2026-12-22T15:57:06Z",
    "updated_at": "2026-12-22T16:02:14Z",
    "fork": false
  },
  {
    "id": 1506783601,
    "name": "clientora",
    "html_url": "https://github.com/Sardar980/clientora",
    "description": "Smart Client & Business Manager",
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-22T08:02:33Z",
    "pushed_at": "2026-12-22T08:36:54Z",
    "updated_at": "2026-12-22T08:55:01Z",
    "fork": false
  },
  {
    "id": 1506053475,
    "name": "air-quality-analysis-prediction",
    "html_url": "https://github.com/Sardar980/air-quality-analysis-prediction",
    "description": "Air quality analytics and PM2.5 prediction using Random Forest regression and environmental indicators.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-21T18:37:27Z",
    "pushed_at": "2026-12-21T18:37:41Z",
    "updated_at": "2026-12-22T09:03:28Z",
    "fork": false
  },
  {
    "id": 1506052430,
    "name": "customer-segmentation-rfm",
    "html_url": "https://github.com/Sardar980/customer-segmentation-rfm",
    "description": "Customer segmentation using RFM analysis, K-Means clustering and silhouette score evaluation.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-21T18:36:30Z",
    "pushed_at": "2026-12-21T18:36:52Z",
    "updated_at": "2026-12-22T09:04:32Z",
    "fork": false
  },
  {
    "id": 1506051275,
    "name": "employee-attrition-prediction",
    "html_url": "https://github.com/Sardar980/employee-attrition-prediction",
    "description": "Machine learning-based employee attrition analysis using satisfaction, salary, overtime and tenure features.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-21T18:35:27Z",
    "pushed_at": "2026-12-21T18:35:48Z",
    "updated_at": "2026-12-21T18:35:29Z",
    "fork": false
  },
  {
    "id": 1504368297,
    "name": "Sardar-Mobeen-Portfolio",
    "html_url": "https://github.com/Sardar980/Sardar-Mobeen-Portfolio",
    "description": null,
    "language": "TypeScript",
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-20T12:58:39Z",
    "pushed_at": "2026-12-20T16:05:31Z",
    "updated_at": "2026-12-22T08:56:34Z",
    "fork": false
  },
  {
    "id": 1504208499,
    "name": "ab-testing-analysis",
    "html_url": "https://github.com/Sardar980/ab-testing-analysis",
    "description": "A Data Analytics and Statistics project that evaluates A/B experiments using conversion rates, relative lift, and chi-square statistical significance testing with Python.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-20T09:54:41Z",
    "pushed_at": "2026-12-20T09:55:03Z",
    "updated_at": "2026-12-20T09:54:43Z",
    "fork": false
  },
  {
    "id": 1504205945,
    "name": "personal-finance-expense-analytics",
    "html_url": "https://github.com/Sardar980/personal-finance-expense-analytics",
    "description": "A Python-based Data Analytics project that analyzes personal expenses, monthly cash flow, savings rates, spending categories, and budget variations through interactive-style reports and visualizations.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-20T09:51:31Z",
    "pushed_at": "2026-12-20T09:51:47Z",
    "updated_at": "2026-12-20T09:51:33Z",
    "fork": false
  },
  {
    "id": 1504205145,
    "name": "social-media-trend-analysis",
    "html_url": "https://github.com/Sardar980/social-media-trend-analysis",
    "description": "A Data Analytics project that explores social media engagement patterns, content performance, hashtag popularity, and posting-time trends using Python, Pandas, NumPy, and Matplotlib.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-20T09:50:36Z",
    "pushed_at": "2026-12-20T09:50:56Z",
    "updated_at": "2026-12-20T09:50:38Z",
    "fork": false
  },
  {
    "id": 1504203892,
    "name": "credit-card-fraud-detection",
    "html_url": "https://github.com/Sardar980/credit-card-fraud-detection",
    "description": "An advanced Machine Learning project that detects potentially fraudulent transactions using Random Forest classification, imbalanced data analysis, precision-recall evaluation, and threshold optimization.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-20T09:49:08Z",
    "pushed_at": "2026-12-20T09:49:52Z",
    "updated_at": "2026-12-20T09:49:10Z",
    "fork": false
  },
  {
    "id": 1502344204,
    "name": "customer-review-sentiment-analysis",
    "html_url": "https://github.com/Sardar980/customer-review-sentiment-analysis",
    "description": "An NLP-based Machine Learning project that analyzes customer reviews and classifies sentiment as positive or negative using TF-IDF vectorization and Logistic Regression.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-18T17:21:47Z",
    "pushed_at": "2026-12-18T17:22:03Z",
    "updated_at": "2026-12-18T17:21:49Z",
    "fork": false
  },
  {
    "id": 1502343240,
    "name": "predictive-maintenance-ml",
    "html_url": "https://github.com/Sardar980/predictive-maintenance-ml",
    "description": "An end-to-end Machine Learning project that predicts potential industrial equipment failures using sensor data, Random Forest classification, feature importance analysis, and model evaluation.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-18T17:20:50Z",
    "pushed_at": "2026-12-18T17:21:05Z",
    "updated_at": "2026-12-18T17:20:52Z",
    "fork": false
  },
  {
    "id": 1502342282,
    "name": "ecommerce-customer-segmentation",
    "html_url": "https://github.com/Sardar980/ecommerce-customer-segmentation",
    "description": "A Data Science project that segments e-commerce customers using RFM analysis and K-Means clustering to identify customer behavior patterns and support data-driven marketing strategies.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-18T17:19:54Z",
    "pushed_at": "2026-12-18T17:20:16Z",
    "updated_at": "2026-12-18T17:19:56Z",
    "fork": false
  },
  {
    "id": 1500833378,
    "name": "retail-sales-forecasting",
    "html_url": "https://github.com/Sardar980/retail-sales-forecasting",
    "description": "A Machine Learning project that analyzes retail sales data and compares forecasting models to predict future sales trends using Python.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-17T15:08:51Z",
    "pushed_at": "2026-12-17T15:09:14Z",
    "updated_at": "2026-12-17T15:08:54Z",
    "fork": false
  },
  {
    "id": 1500832063,
    "name": "netflix-content-exploratory-analysis",
    "html_url": "https://github.com/Sardar980/netflix-content-exploratory-analysis",
    "description": "A Data Science project that explores Netflix-style content data using Python, Pandas, and Matplotlib to identify trends and visualize insights.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-17T15:07:50Z",
    "pushed_at": "2026-12-17T15:08:10Z",
    "updated_at": "2026-12-17T15:07:52Z",
    "fork": false
  },
  {
    "id": 1500830748,
    "name": "diabetes-risk-classification-demo",
    "html_url": "https://github.com/Sardar980/diabetes-risk-classification-demo",
    "description": "A Machine Learning classification demo that uses synthetic data to explore diabetes risk prediction with Python and Scikit-learn. Not intended for medical diagnosis.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-17T15:06:47Z",
    "pushed_at": "2026-12-17T15:07:07Z",
    "updated_at": "2026-12-17T15:06:49Z",
    "fork": false
  },
  {
    "id": 1500829052,
    "name": "customer-churn-prediction",
    "html_url": "https://github.com/Sardar980/customer-churn-prediction",
    "description": "A Machine Learning project that predicts customer churn by analyzing customer behavior and usage patterns using Python and Scikit-learn.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-17T15:05:23Z",
    "pushed_at": "2026-12-17T15:05:57Z",
    "updated_at": "2026-12-17T15:05:26Z",
    "fork": false
  },
  {
    "id": 1500827736,
    "name": "house-price-prediction",
    "html_url": "https://github.com/Sardar980/house-price-prediction",
    "description": "Machine Learning project that predicts house prices based on property features such as location, size, number of bedrooms, and other factors using Python and Scikit-learn.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-17T15:04:14Z",
    "pushed_at": "2026-12-17T15:04:40Z",
    "updated_at": "2026-12-17T15:04:16Z",
    "fork": false
  },
  {
    "id": 1500815698,
    "name": "student-performance-prediction",
    "html_url": "https://github.com/Sardar980/student-performance-prediction",
    "description": "Machine Learning model to predict SpaceX Falcon 9 first stage landings.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-12-17T14:54:42Z",
    "pushed_at": "2026-12-17T15:03:05Z",
    "updated_at": "2026-12-17T14:54:44Z",
    "fork": false
  },
  {
    "id": 1474543875,
    "name": "SpaceX-Falcon-9-Landing-Prediction",
    "html_url": "https://github.com/Sardar980/SpaceX-Falcon-9-Landing-Prediction",
    "description": "Machine Learning model to predict SpaceX Falcon 9 first stage landings.",
    "language": null,
    "stargazers_count": 0,
    "forks_count": 0,
    "created_at": "2026-11-27T14:36:57Z",
    "pushed_at": "2026-11-27T15:05:17Z",
    "updated_at": "2026-11-27T14:36:59Z",
    "fork": false
  }
];
