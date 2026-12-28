export interface ArticleItem {
  id: string;
  title: string;
  type: 'Capstone Report' | 'Release Engineering' | 'Technical Documentation' | 'Architecture Guide';
  date: string;
  sourceLabel: string;
  summary: string;
  url: string;
  repoUrl: string;
  tags: string[];
}

/**
 * Genuine repository technical documentation, release reports, and capstone write-ups.
 * Explicitly labeled as repository documentation / reports rather than externally published journals.
 */
export const ARTICLES: ArticleItem[] = [
  {
    id: 'spacex-capstone-report',
    title: 'SpaceX Falcon 9 First-Stage Landing Prediction — Capstone Report',
    type: 'Capstone Report',
    date: 'November 2026',
    sourceLabel: 'GitHub Repository PDF',
    summary:
      'Complete IBM Data Science capstone report covering launch data exploration, feature visualization, and supervised classification models for predicting Falcon 9 booster landings.',
    url: 'https://github.com/Sardar980/SpaceX-Falcon-9-Landing-Prediction',
    repoUrl: 'https://github.com/Sardar980/SpaceX-Falcon-9-Landing-Prediction',
    tags: ['Data Science', 'Machine Learning', 'PDF Report'],
  },
  {
    id: 'mobeen-drive-release-report',
    title: 'Mobeen Drive: Open World — Production Release & Android Optimization',
    type: 'Release Engineering',
    date: 'December 2026',
    sourceLabel: 'Repository Documentation',
    summary:
      'Technical documentation detailing 4-wheel cannon-es suspension physics, 16-biome chunk streaming, WebSocket multiplayer synchronization, and hardware tiers for Android 12–16 devices.',
    url: 'https://github.com/Sardar980/mobeen-drive-open-world/blob/main/docs/FINAL_PRODUCTION_RELEASE_REPORT.md',
    repoUrl: 'https://github.com/Sardar980/mobeen-drive-open-world',
    tags: ['Three.js', 'Physics', 'Android Capacitor'],
  },
  {
    id: 'orbitverse-3d-guide',
    title: 'OrbitVerse 3D — Custom GLSL Shaders & Relativistic Black Hole Observatory',
    type: 'Architecture Guide',
    date: 'December 2026',
    sourceLabel: 'Repository README',
    summary:
      'Breakdown of the interactive 3D Solar System, 46,000-star Milky Way generator, volumetric nebula spectral bands, and Doppler-beamed Kerr black hole simulation built in React Three Fiber.',
    url: 'https://github.com/Sardar980/orbitverse-3d/blob/main/README.md',
    repoUrl: 'https://github.com/Sardar980/orbitverse-3d',
    tags: ['GLSL', 'WebGL', 'TypeScript'],
  },
  {
    id: 'strike-ar-release-notes',
    title: 'Mobeen Strike AR v8.1.3 — Critical Realism, Assets & Signed APK Recovery',
    type: 'Release Engineering',
    date: 'December 2026',
    sourceLabel: 'GitHub Release & Docs',
    summary:
      'Release breakdown covering ARCore & CameraX integration, isolated Supabase backend setup, 425 bundled assets, SHA-256 verification, and seamless in-place signed APK upgrade chain.',
    url: 'https://github.com/Sardar980/mobeen-strike-ar/blob/main/README.md',
    repoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
    tags: ['Android', 'ARCore', 'Release Signing'],
  },
  {
    id: 'weatherwise360-docs',
    title: 'WeatherWise 360 — Global Weather Intelligence Architecture',
    type: 'Technical Documentation',
    date: 'December 2026',
    sourceLabel: 'Repository README',
    summary:
      'Overview of live weather monitoring, GPS lookup, interactive maps, air quality & UV dashboards, extended forecasts, and Next.js + Capacitor cross-platform packaging.',
    url: 'https://github.com/Sardar980/weatherwise360/blob/main/README.md',
    repoUrl: 'https://github.com/Sardar980/weatherwise360',
    tags: ['Next.js', 'Weather API', 'Capacitor'],
  },
  {
    id: 'mobeen-daily-pro-docs',
    title: 'Mobeen Daily Pro — Timezone-Strict Habit Streaks & Offline-First PWA',
    type: 'Technical Documentation',
    date: 'December 2026',
    sourceLabel: 'Repository README',
    summary:
      'Design notes covering Asia/Karachi strict streak computation, Pomodoro focus timer with Web Audio cues, Recharts analytics, and zero-backend LocalStorage persistence.',
    url: 'https://github.com/Sardar980/mobeen-daily-pro/blob/main/README.md',
    repoUrl: 'https://github.com/Sardar980/mobeen-daily-pro',
    tags: ['React', 'PWA', 'Recharts'],
  },
];
