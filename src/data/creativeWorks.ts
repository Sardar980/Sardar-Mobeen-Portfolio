export type PosterCategory = 'All' | 'Brand Showcase' | 'Key Art' | 'Environments';

export interface CreativeWorkItem {
  id: string;
  title: string;
  project: string;
  category: Exclude<PosterCategory, 'All'>;
  imagePath: string;
  description: string;
  sourceRepoUrl: string;
  fit?: 'cover' | 'contain';
}

/**
 * Diverse multi-project visual showcase featuring genuine logos, banners,
 * illustrations, and original game posters across Mobeen Digital Solutions.
 */
export const CREATIVE_WORKS: CreativeWorkItem[] = [
  // Multi-project brand & product showcase
  {
    id: 'pak-wattan-campus-banner',
    title: 'Pak Wattan School & College Banner',
    project: 'Pak Wattan ERP / LMS',
    category: 'Brand Showcase',
    imagePath: 'assets/brands/pak-wattan-banner.jpeg',
    description: 'Official institutional campus banner integrated into the live School ERP & LMS portal.',
    sourceRepoUrl: 'https://pak-wattan-school-management-system.vercel.app',
  },
  {
    id: 'mobeen-drive-emblem',
    title: 'Mobeen Drive Metallic Shield Emblem',
    project: 'Mobeen Drive: Open World',
    category: 'Brand Showcase',
    imagePath: 'assets/brands/mobeen-drive-logo.jpg',
    description: 'Official carbon-fiber & gold winged emblem displayed inside the 3D racing intro and garage.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-drive-open-world',
    fit: 'contain',
  },
  {
    id: 'pocket-arcade-emblem',
    title: 'Pocket Arcade Handheld App Icon',
    project: 'Mobeen Pocket Arcade',
    category: 'Brand Showcase',
    imagePath: 'assets/brands/mobeen-pocket-arcade-icon.jpg',
    description: 'Official neon retro handheld console icon shipped with the offline-first arcade PWA.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-pocket-arcade',
    fit: 'contain',
  },
  {
    id: 'clientora-crm-illustration',
    title: 'Clientora CRM Workspace Illustration',
    project: 'Clientora',
    category: 'Brand Showcase',
    imagePath: 'assets/brands/clientora-hero.svg',
    description: 'Original landing-page CRM vector artwork depicting client metrics and follow-up pipeline.',
    sourceRepoUrl: 'https://github.com/Sardar980/clientora',
    fit: 'contain',
  },
  {
    id: 'weatherwise360-emblem',
    title: 'WeatherWise 360 Official Brand Mark',
    project: 'WeatherWise 360',
    category: 'Brand Showcase',
    imagePath: 'assets/brands/weatherwise360-logo.svg',
    description: 'Official WeatherWise 360 brand emblem shipped across web and Capacitor Android builds.',
    sourceRepoUrl: 'https://github.com/Sardar980/weatherwise360',
    fit: 'contain',
  },

  // Selected Mobeen Strike AR key art & environments
  {
    id: 'strike-ar-hero-v7',
    title: 'Tactical Operator Key Art',
    project: 'Mobeen Strike AR',
    category: 'Key Art',
    imagePath: 'assets/posters/v7_startup_soldier_bg.jpg',
    description: 'Primary startup hero key art created for Mobeen Strike AR v7/v8.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-command-lobby',
    title: 'Command Lobby Backdrop',
    project: 'Mobeen Strike AR',
    category: 'Key Art',
    imagePath: 'assets/posters/v8_lobby_command_bg.jpg',
    description: 'Main menu command room visual used in v8.x Android and web builds.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-campaign-igi',
    title: 'Campaign Operations Poster',
    project: 'Mobeen Strike AR',
    category: 'Key Art',
    imagePath: 'assets/posters/v8_campaign_igi_bg.jpg',
    description: 'Tactical campaign visual banner for mission selection.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-kaghan',
    title: 'Kaghan Valley Map Concept',
    project: 'Mobeen Strike AR',
    category: 'Environments',
    imagePath: 'assets/posters/map_kaghan_valley.jpg',
    description: 'Northern Pakistan mountain environment artwork inspired by Kaghan Valley.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-karakoram',
    title: 'Karakoram GB Map Concept',
    project: 'Mobeen Strike AR',
    category: 'Environments',
    imagePath: 'assets/posters/map_karakoram_gb.jpg',
    description: 'High-altitude Gilgit-Baltistan terrain map preview artwork.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
];

export const POSTER_CATEGORIES: PosterCategory[] = [
  'All',
  'Brand Showcase',
  'Key Art',
  'Environments',
];
