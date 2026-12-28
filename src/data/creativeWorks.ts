export type PosterCategory = 'All' | 'Key Art' | 'Tactical & Armory' | 'Environments';

export interface CreativeWorkItem {
  id: string;
  title: string;
  project: string;
  category: Exclude<PosterCategory, 'All'>;
  imagePath: string;
  description: string;
  sourceRepoUrl: string;
}

/**
 * Genuine original game posters and environment showcase artwork sourced
 * directly from https://github.com/Sardar980/mobeen-strike-ar.
 */
export const CREATIVE_WORKS: CreativeWorkItem[] = [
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
    description: 'Main menu command room visual used in the v8.x Android and web builds.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-campaign-igi',
    title: 'Campaign Operations Poster',
    project: 'Mobeen Strike AR',
    category: 'Key Art',
    imagePath: 'assets/posters/v8_campaign_igi_bg.jpg',
    description: 'Tactical infiltration campaign visual banner for mission selection.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-startup',
    title: 'Original Launch Poster',
    project: 'Mobeen Strike AR',
    category: 'Key Art',
    imagePath: 'assets/posters/startup_hero_bg.jpg',
    description: 'Foundational launch screen banner featured across early signed releases.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-tdm-showroom',
    title: 'TDM Arena Showroom',
    project: 'Mobeen Strike AR',
    category: 'Tactical & Armory',
    imagePath: 'assets/posters/v8_tdm_showroom_bg.jpg',
    description: 'Team Deathmatch mode showroom backdrop for multiplayer loadouts.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-armory',
    title: 'Armory Showcase Backdrop',
    project: 'Mobeen Strike AR',
    category: 'Tactical & Armory',
    imagePath: 'assets/posters/armory_showcase_bg.jpg',
    description: 'Weapons & gear inspection studio backdrop from the in-game armory.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
  {
    id: 'strike-ar-omega',
    title: 'Mission Omega Boss Artwork',
    project: 'Mobeen Strike AR',
    category: 'Tactical & Armory',
    imagePath: 'assets/posters/mission_omega_boss.jpg',
    description: 'Endgame boss encounter key art for Mission Omega.',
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
  {
    id: 'strike-ar-swat',
    title: 'Swat Valley Map Concept',
    project: 'Mobeen Strike AR',
    category: 'Environments',
    imagePath: 'assets/posters/map_swat_valley.jpg',
    description: 'Alpine valley tactical zone illustration inspired by Swat.',
    sourceRepoUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
  },
];

export const POSTER_CATEGORIES: PosterCategory[] = [
  'All',
  'Key Art',
  'Tactical & Armory',
  'Environments',
];
