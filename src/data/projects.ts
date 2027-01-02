export type ProjectCategory =
  | 'Full-Stack & SaaS'
  | '3D & Games'
  | 'Web Apps & Tools'
  | 'Machine Learning'
  | 'Data Analytics'
  | 'AI & NLP'
  | 'Capstone'
  | 'Concept';

export type ProjectStatus =
  | 'Live Web App'
  | 'Live + Android APK'
  | 'Completed Repo'
  | 'Capstone Report'
  | 'ML Demo'
  | 'Concept / Planned';

export type ArtworkVariant =
  | 'lms'
  | 'clientflow'
  | 'drive'
  | 'strikear'
  | 'war'
  | 'dailypro'
  | 'arcade'
  | 'orbitverse'
  | 'weather'
  | 'snapqr'
  | 'mobeenverse'
  | 'launchpad'
  | 'clientora'
  | 'airquality'
  | 'attrition'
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
  | 'finance'
  | 'wrestling'
  | 'lostworld'
  | 'careerpilot'
  | 'nooretilawat'
  | 'mireva'
  | 'zunivo'
  | 'buildora'
  | 'velora'
  | 'mobeenstudio';

import type { CoverMode } from '../components/ProjectArtwork';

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
  coverImage?: string;
  coverMode?: CoverMode;
  brandIcon?: string;
  brandAccent?: string;
  coverTagline?: string;
  technologies: string[];
  githubRepoName?: string;
  githubUrl?: string;
  artifactName?: string;
  liveDemoUrl?: string;
  releaseUrl?: string;
  androidApkUrl?: string;
  androidApkPreviewUrl?: string;
  androidApkLabel?: string;
  version?: string;
  packageName?: string;
  apkSize?: string;
  apkSha256?: string;
  apkBuildType?: 'Signed Release APK' | 'Debug APK' | 'Public APK';
  apkReleaseDate?: string;
  liveVerifiedDate?: string;
  galleryImages?: Array<{ src: string; caption: string }>;
  updatedDate?: string;
  highlights: string[];
  disclaimer?: string;
}

export const PROJECTS: ProjectItem[] = [
  // === FLAGSHIP LIVE APPLICATIONS ===
  {
    id: 'mobeen-studio',
    slotNumber: '42',
    title: 'MOBEEN STUDIO — Online Graphic Design Studio',
    shortDescription:
      'Premium dark-themed online graphic design workspace ("Create. Design. Inspire.") featuring a custom HTML5 Canvas 2D editor, 16 editable templates across 8 social & marketing categories, reusable Brand Kit, 60-step undo/redo, layer management, IndexedDB local persistence, and high-resolution 1x/2x/3x PNG & JPG export.',
    fullDescription:
      'MOBEEN STUDIO — "Create. Design. Inspire." — is a complete browser-based graphic design studio Designed & Developed by Sardar Mobeen • Mobeen Digital Solutions. Built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React, and a deterministic high-resolution HTML5 Canvas 2D rendering engine. Creators can launch calibrated presets or custom canvas sizes, customize 16 editable multi-layer templates across 8 categories (Instagram Posts, Instagram Stories, Facebook Posts, YouTube Thumbnails, WhatsApp Statuses, Business Ads, Event Posters, and Educational Announcements), edit 14 Google Fonts with inline double-click typography controls, insert vector shapes and uploaded images, manipulate elements with 8-point resize handles, smooth rotation, and smart center/edge snap guides, organize layers, store reusable brand colors, logos, and font preferences in the Brand Kit, persist designs locally via IndexedDB + localStorage across browser refreshes, and export crisp 1x/2x/3x PNG and JPG files with live output verification.',
    category: 'Web Apps & Tools',
    status: 'Live Web App',
    featured: true,
    artwork: 'mobeenstudio',
    coverImage: 'assets/mobeen-studio/mobeen-studio-editor.png',
    coverMode: 'photo',
    brandIcon: 'assets/brands/mobeen-studio-icon.svg',
    brandAccent: '#f59e0b',
    coverTagline: 'Create. Design. Inspire. · Canvas Editor, 16 Templates & HD Export',
    technologies: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS v4', 'HTML5 Canvas 2D', 'IndexedDB'],
    githubRepoName: 'mobeen-studio',
    githubUrl: 'https://github.com/Sardar980/mobeen-studio',
    liveDemoUrl: 'https://mobeen-studio.vercel.app',
    version: 'v1.0.0',
    liveVerifiedDate: 'January 2, 2027',
    galleryImages: [
      {
        src: 'assets/mobeen-studio/mobeen-studio-editor.png',
        caption: 'MOBEEN STUDIO Interactive Canvas Editor with Layers Panel, Selection Handles & Typography Inspector',
      },
      {
        src: 'assets/mobeen-studio/mobeen-studio-dashboard.png',
        caption: 'Dark Obsidian Studio Dashboard with Quick Format Presets, Recent Designs & Workspace Metrics',
      },
      {
        src: 'assets/mobeen-studio/mobeen-studio-templates.png',
        caption: '16 Handcrafted Editable Templates Across 8 Social Media, Poster & Business Categories',
      },
      {
        src: 'assets/mobeen-studio/mobeen-studio-brandkit.png',
        caption: 'Reusable Brand Kit for Brand Colors, Uploaded Logos & Typography Preferences',
      },
    ],
    updatedDate: 'January 2, 2027',
    highlights: [
      'Designed & Developed by Sardar Mobeen • Mobeen Digital Solutions — Live on Vercel at mobeen-studio.vercel.app with zero TypeScript errors, zero Oxlint warnings, and end-to-end Playwright browser QA passing across desktop and mobile viewports',
      'Custom DPR-aware HTML5 Canvas 2D rendering engine with 14 Google Fonts, 9 vector shapes, image uploads, 8-point resizing, smooth rotation, smart alignment snap guides, inline text editing, full layer stack management, and 60-step Undo/Redo',
      '16 studio-grade editable templates covering Instagram Posts, Instagram Stories, Facebook Posts, YouTube Thumbnails, WhatsApp Statuses, Business Ads, Event Posters, and Educational Announcements',
      'Reusable Brand Kit (colors, logos, typography), IndexedDB + localStorage persistent workspace surviving browser refreshes, and verified high-resolution 1x/2x/3x PNG & JPG exports',
    ],
  },
  {
    id: 'velora',
    slotNumber: '41',
    title: 'VELORA — Ultimate Multi-Category Multi-Vendor Marketplace',
    shortDescription:
      'Production-ready Pakistani-rooted, international-ready multi-vendor marketplace ("Everything You Love. One Marketplace.") uniting 6 departments & 45 dynamic subcategories, Amazon Creators API v3 / Daraz / Alibaba B2B Sourcing Hubs, Universal Search, Smart Shopping Assistant, Group Buying, Trust Center, Communities, Rewards, isolated buyer/seller accounts, and a Super Admin Control Center.',
    fullDescription:
      'VELORA — "Everything You Love. One Marketplace." — is a complete multi-vendor e-commerce ecosystem Created by Sardar Mobeen • Mobeen Digital Solutions. Engineered with React 19, TypeScript, Vite 6, Tailwind CSS v4, Light/Dark & EN/UR themes, custom studio visuals, live Vercel Serverless Functions (/api/health, /api/email/send, /api/integrations/{amazon,daraz,alibaba}, /api/payments/verify), and a 4-migration Supabase PostgreSQL 17 architecture (44 normalized RLS-protected tables, private security helpers, atomic multi-vendor checkout RPC, and 6 Deno Edge Functions). Features a real server-side Gmail OAuth 2.0 / SMTP transactional email engine with 12 responsive VELORA HTML templates, deduplication & rate limiting; official Amazon Creators API v3 (OAuth 2.0 / LwA — PA-API 5.0 retired), SP-API, Daraz Open Platform HMAC-SHA256, and Alibaba Open Platform B2B adapters; approval-gated COD, JazzCash, Easypaisa & Stripe server-side verifiers; isolated per-user accounts/carts/addresses; Universal Search, Smart Shopping Assistant, Group Buying, Trust Center, Communities, VELORA Rewards, and Super Admin live readiness & audit governance.',
    category: 'Full-Stack & SaaS',
    status: 'Live Web App',
    featured: true,
    artwork: 'velora',
    coverImage: 'assets/brands/velora-icon.jpg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/velora-icon.jpg',
    brandAccent: '#0f6b4e',
    coverTagline: 'Everything You Love. One Marketplace. · Multi-Vendor + Global Bridges',
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vercel API', 'Supabase RLS', 'Gmail / Amazon v3'],
    githubRepoName: 'velora',
    githubUrl: 'https://github.com/Sardar980/velora',
    liveDemoUrl: 'https://velora-beige-mu.vercel.app',
    version: 'v2.1.0',
    liveVerifiedDate: 'January 2, 2027',
    galleryImages: [
      {
        src: 'assets/velora/velora-hero.jpg',
        caption: 'VELORA Warm Ivory, Charcoal & Emerald Editorial Hero Collection',
      },
      {
        src: 'assets/velora/velora-fashion.jpg',
        caption: 'Pakistani Heritage Raw Silk, Peshawari Footwear & Horology Collection',
      },
      {
        src: 'assets/velora/velora-grocery.jpg',
        caption: 'Fresh Pakistani Food & Grocery with Perishable, Expiry & Metro Slot Rules',
      },
      {
        src: 'assets/velora/velora-wholesale.jpg',
        caption: 'B2B Export Wholesale & Alibaba Sourcing Hub with Landed Cost Estimator',
      },
    ],
    updatedDate: 'January 2, 2027',
    highlights: [
      'Created by Sardar Mobeen • Mobeen Digital Solutions — Live on Vercel (v2.1.0) with 29/29 Vitest security, engine & live-integration tests, 0 TypeScript/Oxlint issues, clean secret & PA-API scan, and verified zero-overflow 390px mobile + two-account isolation live browser QA',
      'Live Vercel Serverless APIs (/api/health, /api/email/send, /api/integrations/{amazon,daraz,alibaba}, /api/payments/verify) with Gmail OAuth 2.0 / SMTP engine (12 branded HTML templates, dedup, rate limiting & retries) plus Super Admin live readiness & email test probe',
      'Official Amazon Creators API v3 (OAuth 2.0 / LwA — deprecated PA-API 5.0 never used), SP-API, Daraz Open Platform (HMAC-SHA256), and Alibaba Open Platform B2B adapters alongside approval-gated COD, JazzCash, Easypaisa & Stripe server-side payment verifiers',
      'Complete Buyer/Seller Ecosystem & 12 Differentiators: isolated per-user carts/addresses/orders, expiring password recovery, atomic multi-vendor checkout, Seller Portal with CSV import & Payout Ledger, Smart Shopping Assistant, Group Buying, Trust Center, Communities, Rewards, and 44-table Supabase RLS architecture',
    ],
    disclaimer:
      'Complete Supabase PostgreSQL migrations (44 RLS-protected tables across 4 additive migrations, atomic checkout RPC, and 6 Edge Functions) and live Vercel Serverless API endpoints are deployed and verified; Local Sandbox Mode stays safely active while free-tier Supabase project slots remain reserved for ZUNIVO and MIRÉVA AI, and live Gmail delivery, Amazon/Daraz/Alibaba API calls, and online payment charges remain honestly credential- and approval-gated until official secrets are added in Vercel.',
  },
  {
    id: 'buildora',
    slotNumber: '40',
    title: 'BUILDORA — Professional No-Code Website Builder SaaS',
    shortDescription:
      'Production-grade no-code website builder SaaS ("CREATE WITHOUT LIMITS.") uniting a visual drag-and-drop editor with 15 modular components, live design tokens, safe CSS validation, multi-page SEO & custom 404 routing, asset management, version history & restore, live form capture, RBAC team collaboration, and an Admin Control Center.',
    fullDescription:
      'BUILDORA — "CREATE WITHOUT LIMITS." — is a complete professional no-code website creation platform Created by Sardar Mobeen • Mobeen Digital Solutions. Engineered with React 19, TypeScript, Vite 8, React Router v7, a bespoke Light/Dark Architectural Swiss Studio Vanilla CSS design system, and a complete Supabase backend architecture (12 normalized PostgreSQL 17 tables, strict Row Level Security policies with private helper functions, upsert-safe Storage bucket policies, Realtime publications, and 4 Deno Edge Functions). Supports drag-and-drop editing, layers hierarchy, undo/redo, autosave, Desktop/Tablet/Mobile responsive preview, live published routes (/site/:slug), contact form submission inbox, and free-first platform administration.',
    category: 'Full-Stack & SaaS',
    status: 'Live Web App',
    featured: true,
    artwork: 'buildora',
    coverImage: 'assets/brands/buildora-icon.jpg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/buildora-icon.jpg',
    brandAccent: '#2dd4bf',
    coverTagline: 'CREATE WITHOUT LIMITS. · Visual Website Builder SaaS',
    technologies: ['React 19', 'TypeScript', 'Vite 8', 'Supabase RLS', 'Drag & Drop Editor', 'Design Tokens'],
    githubRepoName: 'buildora',
    githubUrl: 'https://github.com/Sardar980/buildora',
    liveDemoUrl: 'https://buildora-gold-seven.vercel.app',
    version: 'v1.0.0',
    liveVerifiedDate: 'January 1, 2027',
    galleryImages: [
      {
        src: 'assets/buildora/buildora-landing.png',
        caption: 'BUILDORA Editorial Studio Landing Page & Template Architecture (1366×860)',
      },
      {
        src: 'assets/buildora/buildora-editor.png',
        caption: '3-Pane Visual Drag-and-Drop Website Editor with Palette, Live Canvas & Property Inspector',
      },
      {
        src: 'assets/buildora/buildora-projects.png',
        caption: 'Multi-Project Workspace Dashboard with Search, Status Filters, Versioning & Publish Controls',
      },
      {
        src: 'assets/buildora/buildora-published.png',
        caption: 'Live Published Website Route with Interactive Contact Form Capture & Pricing Sections',
      },
      {
        src: 'assets/buildora/buildora-admin.png',
        caption: 'RBAC Admin Control Center with Storage Monitoring, Activity Audit Logs & Free-First Quotas',
      },
      {
        src: 'assets/buildora/buildora-mobile.png',
        caption: 'Verified Zero-Overflow Mobile Responsive Workspace (390×844)',
      },
    ],
    updatedDate: 'January 1, 2027',
    highlights: [
      'Created by Sardar Mobeen • Mobeen Digital Solutions — Live on Vercel with 4/4 Vitest unit suites and 20/20 Playwright end-to-end QA checks passing with zero console errors',
      'Visual Drag-and-Drop Editor with 15 component types (Header, Hero, Cards, Pricing, Testimonials, Gallery, Sidebar, Forms, Video, Footer, etc.), Layers hierarchy, Undo/Redo, Autosave, and Desktop/Tablet/Mobile responsive preview',
      'Global Design System with curated color palettes, typography controls, Light/Dark editor themes, and a Safe Custom CSS Validator that blocks @import, javascript:, and expression() injection while scoping styles cleanly',
      'Full Supabase SQL migrations (12 normalized tables, strict RLS, Storage upsert policies, 4 Deno Edge Functions), Asset Manager with in-place replacement, Form Submissions Inbox, RBAC Team Invitations, and Admin Control Center',
    ],
    disclaimer:
      'Complete Supabase SQL migrations, RLS policies, Storage policies, and 4 Edge Functions are included and ready for instant cloud attachment via VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY; the live demo runs seamlessly in persistent Local Sandbox Mode while free-tier Supabase slots are reserved for ZUNIVO and MIRÉVA AI.',
  },
  {
    id: 'zunivo',
    slotNumber: '39',
    title: 'ZUNIVO — Global Social Communication Super App',
    shortDescription:
      'Premium WhatsApp-grade global communication super app uniting E2EE own-device key sync, View Once disappearing media, E2EE gallery & waveform voice studio, 96h Delete for Everyone, native Android MediaProjection WebRTC screen sharing, 10-module Innovation Studio, AMOLED themes & Signed Android APK v4.1.0.',
    fullDescription:
      'ZUNIVO (v4.1.0) — "One World. Every Connection." — is a production-grade global communication and social networking super app Designed & Developed by Sardar Mobeen • Mobeen Digital Solutions. Engineered with React 19, TypeScript, Vite 6, Adaptive Multi-Device CSS with true AMOLED OLED black mode & 3-tier font scaling (verified across 320×568 through 1366×900), Supabase (PostgreSQL 17 with 33 sequential hardened migrations, strict RLS, Realtime, private Storage, and Edge Functions), Multi-Device E2EE v2.2 with automatic active own-device ECDH key sync (`device_key_sync_packets`), Android Keystore + IndexedDB Keyring recovery & zero-knowledge encrypted backups, WhatsApp-grade messaging (emoji-only IME composer with jumbo bubbles, server-enforced 96-hour / 4-day Delete for Everyone + unlimited Delete for Me, multi-image/video E2EE gallery sharing with optimization/captions/progress/cancel/retry & full-screen Lightbox, atomic server-enforced View Once disappearing photos/videos/voice with 60s ephemeral signed URLs, and tap/hold E2EE Voice Studio with live waveforms, preview & 1x/1.5x/2x speed), real native Android MediaProjection → VirtualDisplay → ImageReader → WebRTC MediaStreamTrack screen sharing, Exclusive 10-Module Innovation Studio, zero-flicker optimistic messaging, WebRTC Direct/Group Calling, Broadcast Channels, Meeting Rooms, Custom Gradient Wallpaper & Sound Studios, Google OAuth + verified Resend SMTP Email Auth + TextBee SMS OTP (195+ countries), Compiled Firebase FCM HTTP v1 push, and Signature 3D Creator Branding for Web & Android 10–16 (API 29–36).',
    category: 'Full-Stack & SaaS',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'zunivo',
    coverImage: 'assets/brands/zunivo-icon.png',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/zunivo-icon.png',
    brandAccent: '#60a5fa',
    coverTagline: 'One World. Every Connection. · E2EE Media, View Once, Voice Studio & Native Screen Share',
    technologies: ['React 19', 'TypeScript', 'Multi-Device E2EE v2', 'View Once & Voice Studio', 'Native MediaProjection WebRTC', 'Supabase RLS', 'FCM HTTP v1', 'Capacitor Android'],
    githubRepoName: 'zunivo',
    githubUrl: 'https://github.com/Sardar980/zunivo',
    liveDemoUrl: 'https://zunivo-lake.vercel.app',
    releaseUrl: 'https://github.com/Sardar980/zunivo/releases/tag/v4.1.0',
    androidApkUrl:
      'https://drive.usercontent.google.com/download?id=1VxjL5RRkp_efMR9hnlme_NcYXxGoDxOK&export=download&confirm=t',
    androidApkPreviewUrl:
      'https://drive.google.com/file/d/1VxjL5RRkp_efMR9hnlme_NcYXxGoDxOK/view?usp=sharing',
    androidApkLabel: 'Download Signed APK v4.1.0 (30.70 MB / 29.28 MiB)',
    version: 'v4.1.0',
    packageName: 'com.mobeendigitalsolutions.zunivo',
    apkSize: '30.70 MB / 29.28 MiB (30,697,339 bytes)',
    apkSha256: 'd28132d02fd616c5924ebb3502e2015116941186f46d6ea29d5e2d7df52d5f6b',
    apkBuildType: 'Signed Release APK',
    apkReleaseDate: 'January 2, 2027',
    liveVerifiedDate: 'January 2, 2027',
    galleryImages: [
      {
        src: 'assets/zunivo/feature-graphic.jpg',
        caption: 'ZUNIVO Brushed Titanium Global Brand Identity & Feature Artwork',
      },
      {
        src: 'assets/zunivo/v40-desktop-home-amoled.png',
        caption: 'ZUNIVO v4.1.0 True AMOLED OLED Dashboard with Innovation Studio, WebRTC Calls & E2EE Discovery (1366×900)',
      },
      {
        src: 'assets/zunivo/v40-wallpaper-studio-amoled.png',
        caption: 'ZUNIVO v4.1.0 Wallpaper & Themes Studio — AMOLED Mode, Text Scaling, Accent Colors & Custom Gradient Creator',
      },
      {
        src: 'assets/zunivo/v40-mobile-drawer.png',
        caption: 'ZUNIVO v4.1.0 Categorized Mobile Navigation Drawer with Innovation Studio & Privacy Control Room (390×844)',
      },
      {
        src: 'assets/zunivo/v31-desktop-footer.png',
        caption: 'ZUNIVO Signature 3D Metallic Creator Branding Footer — Sardar Mobeen • Mobeen Digital Solutions',
      },
      {
        src: 'assets/zunivo/notifications-mobile.png',
        caption: '12-Control WhatsApp-Style Notification Settings, Quiet Hours & System Controls (390×844)',
      },
    ],
    updatedDate: 'January 2, 2027',
    highlights: [
      'Designed & Developed by Sardar Mobeen • Mobeen Digital Solutions — Live HTTP 200 Vercel deployment & FCM-Enabled Signed Release APK v4.1.0 (30.70 MB / 29.28 MiB, versionCode 12, apksigner v2 & byte-for-byte SHA-256 verified) for Android 10–16',
      'WhatsApp-Grade Messaging & E2EE Media Suite (v4.1.0, Migrations 032–033): automatic own-device ECDH key sync across active Desktop & Android devices, Android IME emoji-only jumbo bubbles, server-enforced 96-hour (4-day) Delete for Everyone, multi-file E2EE gallery sharing with Lightbox, atomic server-enforced View Once (photos, videos, voice) & waveform Voice Studio (1x/1.5x/2x)',
      'Real Native Android MediaProjection → WebRTC Screen Sharing & 10-Module Innovation Studio: native VirtualDisplay/ImageReader WebRTC track bridge with voice-to-screen renegotiation + Live Language Bridge, Opt-In AI Memory, Collaboration Canvas, Time Capsule 2.0, Consent-Enforced Meeting Intelligence, Digital ID Card, Events, Life Timeline, Share Hub & Privacy Control Room',
      'Verified Production Engineering: 72/72 Vitest tests (11/11 files), 11/11 live rolled-back Supabase RLS & RPC assertions (0 security advisor errors), real-secret scan clean & Playwright mobile/desktop + live Vercel QA passed',
    ],
    disclaimer:
      'Live SMS OTP via TextBee (verified on Pakistan +92; international SMS depends on carrier SIM routing), Resend SMTP email auth, Google OAuth, Multi-Device E2EE v2 + own-device ECDH sync, E2EE media/View Once RPCs, WebRTC screen-share track loopback, and compiled Firebase FCM (Android google-services.json + backend FCM HTTP v1) are configured and verified. Physical Android hardware QA (on-device IME keyboard, gallery picker, hardware mic, MediaProjection outside-app capture, APK install/upgrade, two-device live calling, QR camera linking, and background FCM push delivery) requires physical Android 10–16 hardware; large 50–100 user meetings require self-hosted LiveKit SFU + Coturn TURN.',
  },
  {
    id: 'mireva-ai',
    slotNumber: '38',
    title: 'MIRÉVA AI — The Personal Fashion Universe',
    shortDescription:
      'Luxury full-stack AI fashion ecosystem featuring Virtual Try-On with complete-outfit validation, Pakistani Unstitched Fabric Tailoring Studio, Private Digital Wardrobe, Bilingual Urdu/English RTL AI Assistant, Fashion Journal, Marketplace, and Signed Android APK.',
    fullDescription:
      'MIRÉVA AI (v1.0.0) — Your Personal Fashion Universe — is a production luxury AI fashion technology platform Created by Sardar Mobeen • Mobeen Digital Solutions. Built with React 19, TypeScript, Tailwind CSS, Supabase (Auth, 22 RLS-protected PostgreSQL tables, 4 private signed-URL Storage buckets, Edge Functions), Capacitor 6 Android, and Vercel, it delivers a Virtual Try-On Studio with complete garment manifest validation and facial identity guardrails, a 10-slot Pakistani Unstitched Fabric Tailoring Studio, a 9-section Private Digital Wardrobe, Personal Body & Size Profile (metric/imperial), AI Personal Stylist, Beauty & Personal Look Studio, 11-set Luxury Photoshoot Studio, English/Urdu/Roman Urdu Prompt Studio, Bilingual AI Assistant, Curated 20-category Fashion Catalogue, Live RSS Editorial Journal, Marketplace with Pakistani/international payment adapters, Subscriptions, and a Role-Based Admin Control Center.',
    category: 'Full-Stack & SaaS',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'mireva',
    coverImage: 'assets/brands/mireva-ai-icon.png',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/mireva-ai-icon.png',
    brandAccent: '#d4ae60',
    coverTagline: 'Your Personal Fashion Universe · AI Try-On & Tailoring',
    technologies: ['React', 'TypeScript', 'Supabase RLS', 'Capacitor Android', 'Urdu RTL', 'Vercel'],
    githubRepoName: 'mireva-ai',
    githubUrl: 'https://github.com/Sardar980/mireva-ai',
    liveDemoUrl: 'https://mireva-ai.vercel.app',
    releaseUrl: 'https://github.com/Sardar980/mireva-ai/releases/tag/v1.0.0',
    androidApkUrl:
      'https://drive.usercontent.google.com/download?id=1hvj_6w-ButE69D5zoZqjp0bqSgN4d2zq&export=download&confirm=t',
    androidApkPreviewUrl:
      'https://drive.google.com/file/d/1hvj_6w-ButE69D5zoZqjp0bqSgN4d2zq/view?usp=sharing',
    androidApkLabel: 'Download Signed APK v1.0.0 (12.35 MiB)',
    version: 'v1.0.0',
    packageName: 'com.sardarmobeen.mirevaai',
    apkSize: '12.35 MiB (12,949,857 bytes)',
    apkSha256: '1dfd54f0dd94dff1b989402e49463a8d064c8e5af4ff4158ddd788b832085080',
    apkBuildType: 'Signed Release APK',
    apkReleaseDate: 'December 31, 2026',
    galleryImages: [
      {
        src: 'assets/mireva-ai/hero-atelier.webp',
        caption: 'MIRÉVA AI Luxury Obsidian & Champagne Gold Editorial Atelier',
      },
      {
        src: 'assets/mireva-ai/fabric-studio.webp',
        caption: 'Pakistani Unstitched Fabric to Stitched Outfit Tailoring Studio (10 Slots)',
      },
      {
        src: 'assets/mireva-ai/bridal-couture.webp',
        caption: 'Curated 20-Category Couture Catalogue & Virtual Try-On Manifest Engine',
      },
      {
        src: 'assets/mireva-ai/haveli-photoshoot.webp',
        caption: 'Luxury Photoshoot Studio — Traditional Pakistani Haveli & 11 Editorial Sets',
      },
    ],
    updatedDate: 'December 31, 2026',
    highlights: [
      'Created by Sardar Mobeen • Mobeen Digital Solutions — Live HTTP 200 deployment on Vercel & Signed Android Release APK v1.0.0 (12.35 MiB, SHA-256 & v2 apksigner verified)',
      'Virtual Try-On Studio with Complete Multi-Piece Outfit Manifest Validation, honest photo quality checks, and facial identity guardrails',
      'Pakistani Unstitched Fabric Tailoring Studio supporting 10 fabric/border/neckline photo slots across Women, Men & Children silhouettes',
      '22 isolated Supabase PostgreSQL tables protected by Row Level Security, 4 private signed-URL storage buckets, GDPR JSON export & account deletion Edge Function',
      'Complete English (LTR) & Urdu (RTL, Noto Nastaliq Urdu) localization across all workflows plus offline-ready PWA shell',
    ],
    disclaimer:
      'Live AI image synthesis, conversational AI replies, and payment gateway charges require server-side API credentials (GEMINI_API_KEY / OPENAI_API_KEY / FAL_KEY / REPLICATE_API_TOKEN and merchant payment keys); MIRÉVA AI never fabricates AI outputs or fake payment completions.',
  },
  {
    id: 'noor-e-tilawat',
    slotNumber: '37',
    title: 'Noor-e-Tilawat | نورِ تلاوت',
    shortDescription:
      'Complete premium Islamic Holy Quran & Prayer application featuring a verified 604-page 15-Line Madinah Mushaf, 7 Manzils, 25 verified Qaris (Makkah, Madinah, Pakistani & International), Urdu Tafseer, Adhan, Qibla, Hijri Calendar, and Supabase cloud sync.',
    fullDescription:
      'نورِ تلاوت | NOOR-E-TILAWAT (v1.2.1) is a full production Web & Android (12–16) Islamic application crafted by Sardar Mobeen / Mobeen Digital Solutions. It integrates the verified King Fahd Complex (KFGQPC) 15-line Madinah Mushaf (604 pages, 114 Surahs, 30 Paras, 7 Manzils, 6,236 Ayahs) offline, 4 authentic Urdu & English translations, Urdu Tafsir Ibn Kathir & Bayan ul Quran, Rooh-e-Quran categorized recitations (25 Qaris + 2 Urdu translation audio readers), Ajmal-ut-Tilawat special Surahs, an expandable full-screen audio player, location-aware Adhan & prayer timetables (Hanafi & Shafi’i Asr + optional community preferences), Qibla compass, Hijri & Ramadan calendar, Digital Tasbeeh, Asma-ul-Husna, Masnoon Duas, Zakat calculator, and optional Email/Password Supabase RLS cloud sync alongside local-first Guest Mode.',
    category: 'Full-Stack & SaaS',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'nooretilawat',
    coverImage: 'assets/brands/noor-e-tilawat-icon.png',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/noor-e-tilawat-icon.png',
    brandAccent: '#e2c273',
    coverTagline: '15-Line Madinah Mushaf • Audio • Prayer',
    technologies: ['React', 'TypeScript', 'Capacitor', 'Supabase', 'Android 12–16', 'Vercel'],
    githubRepoName: 'noor-e-tilawat',
    githubUrl: 'https://github.com/Sardar980/noor-e-tilawat',
    liveDemoUrl: 'https://noor-e-tilawat.vercel.app',
    releaseUrl: 'https://github.com/Sardar980/noor-e-tilawat/releases/tag/v1.2.1',
    androidApkUrl:
      'https://drive.usercontent.google.com/download?id=13suDEHTFPlSTR0SnypzrVY_OfvUdVKvz&export=download&confirm=t',
    androidApkPreviewUrl:
      'https://drive.google.com/file/d/13suDEHTFPlSTR0SnypzrVY_OfvUdVKvz/view?usp=sharing',
    androidApkLabel: 'Download Signed APK v1.2.1 (95.76 MiB)',
    version: 'v1.2.1',
    packageName: 'com.sardarmobeen.nooretilawat',
    apkSize: '95.76 MiB (100,409,074 bytes)',
    apkSha256: '9ad3014f89511c5d4a1c9f8a730b3479a7cf54bc4150b352fdad77b45f9b10e6',
    apkBuildType: 'Signed Release APK',
    apkReleaseDate: 'December 31, 2026',
    galleryImages: [
      {
        src: 'assets/noor-e-tilawat/mushaf-15line.webp',
        caption: 'Authentic 604-Page 15-Line Madinah Mushaf (Surah Yaseen, Page 440)',
      },
      {
        src: 'assets/noor-e-tilawat/rooh-e-quran.webp',
        caption: 'Rooh-e-Quran — Makkah, Madinah, Pakistani & International Qaris',
      },
      {
        src: 'assets/noor-e-tilawat/ajmal-tilawat.webp',
        caption: 'Ajmal-ut-Tilawat — Special Heart-Touching Surah Recitations',
      },
      {
        src: 'assets/noor-e-tilawat/splash-portrait.webp',
        caption: 'v1.2.1 Native Android 12–16 Splash Screen & 3D Gold Quran Branding',
      },
    ],
    updatedDate: 'December 31, 2026',
    highlights: [
      'Authentic offline 604-page KFGQPC 15-Line Madinah Mushaf (114 Surahs, 30 Paras, 7 Manzils, 6,236 Ayahs) with 3 reading modes (Arabic, Urdu, Urdu + Tafseer)',
      'Rooh-e-Quran & Ajmal-ut-Tilawat libraries featuring 25 verified Qaris (Makkah, Madinah, Pakistani & International) + expandable full-screen audio player',
      'Location-aware Prayer Times (Hanafi/Shafi’i Asr), bundled offline Makkah/Madinah/Aqsa/Alafasy Adhans, Qibla Compass, Hijri Calendar, Tasbeeh & Zakat calculator',
      'Signed Android 12–16 Release APK v1.2.1 (com.sardarmobeen.nooretilawat, 95.76 MiB, SHA-256 verified) with 3D gold Quran adaptive icon & native splash screen',
      'Local-first Guest Mode plus optional Email/Password Supabase PostgreSQL cloud sync protected by Row Level Security',
    ],
  },
  {
    id: 'pak-wattan-lms',
    slotNumber: '01',
    title: 'Pak Wattan School Management System',
    shortDescription:
      'Production School ERP & LMS web application serving academic administration, student portals, and institutional workflows.',
    fullDescription:
      'Full-featured School ERP and Learning Management System deployed on Vercel for Pak Wattan School & College of Sciences. Source repository is private / not listed publicly under Sardar980.',
    category: 'Full-Stack & SaaS',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'lms',
    coverImage: 'assets/brands/pak-wattan-banner.jpeg',
    coverMode: 'photo',
    brandIcon: 'assets/brands/pak-wattan-logo.jpeg',
    brandAccent: '#22c55e',
    coverTagline: 'School ERP & LMS',
    technologies: ['Web App', 'ERP / LMS', 'Vercel', 'Production'],
    liveDemoUrl: 'https://pak-wattan-school-management-system.vercel.app',
    androidApkUrl: 'https://pak-wattan-school-management-system.vercel.app/downloads/Pak-Wattan-School-ERP.apk',
    androidApkLabel: 'Download Pak Wattan ERP APK (0.74 MiB)',
    apkSize: '0.74 MiB (780,388 bytes)',
    apkBuildType: 'Public APK',
    updatedDate: 'December 31, 2026',
    highlights: [
      'Verified HTTP 200 production deployment on Vercel',
      'Public Android APK download verified (780,388 bytes; Android package MIME type)',
      'Designed for school ERP administration and student LMS workflows',
      'Private institutional source code (no public GitHub link exposed)',
    ],
  },
  {
    id: 'mobeen-clientflow',
    slotNumber: '02',
    title: 'Mobeen ClientFlow',
    shortDescription:
      'Modern TypeScript client workflow & project management web application built with React, Vite, and deployed live on Vercel.',
    fullDescription:
      'A sleek web application built with React, TypeScript, and Vite for streamlining client relationships, workflow tracking, and operational visibility under Mobeen Digital Solutions.',
    category: 'Full-Stack & SaaS',
    status: 'Live Web App',
    featured: true,
    artwork: 'clientflow',
    coverImage: 'assets/brands/clientflow-logo.svg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/clientflow-logo.svg',
    brandAccent: '#38bdf8',
    coverTagline: 'Client Workflow Studio',
    technologies: ['React', 'TypeScript', 'Vite', 'Vercel'],
    githubRepoName: 'mobeen-clientflow',
    githubUrl: 'https://github.com/Sardar980/mobeen-clientflow',
    liveDemoUrl: 'https://mobeen-clientflow.vercel.app',
    updatedDate: 'December 28, 2026',
    highlights: [
      'Verified HTTP 200 live deployment on Vercel',
      'Clean React + TypeScript + Vite architecture',
      'Public repository available under Sardar980/mobeen-clientflow',
    ],
  },
  {
    id: 'mobeen-strike-ar',
    slotNumber: '03',
    title: 'Mobeen Strike AR',
    shortDescription:
      'Tactical 3D FPS & Multiplayer Augmented Reality Android Game built with ARCore, CameraX, TypeScript, and Supabase.',
    fullDescription:
      'Flagship tactical multiplayer AR & 3D shooter with a live web portal and an isolated Supabase backend.',
    category: '3D & Games',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'strikear',
    coverImage: 'assets/posters/v7_startup_soldier_bg.jpg',
    coverMode: 'photo',
    brandIcon: 'assets/brands/strike-ar-icon.svg',
    brandAccent: '#facc15',
    coverTagline: 'Tactical 3D & AR Game',
    technologies: ['TypeScript', 'ARCore', 'CameraX', 'Supabase'],
    githubRepoName: 'mobeen-strike-ar',
    githubUrl: 'https://github.com/Sardar980/mobeen-strike-ar',
    releaseUrl: 'https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.1.3',
    androidApkLabel: 'Download Mobeen Strike AR APK (v8.1.3 · 253.31 MiB)',
    androidApkUrl: 'https://drive.google.com/file/d/1tJQxNMMzMy2ZjEqvtSGAepQQDHxKkuwR/view?usp=sharing',
    version: 'v8.1.3',
    packageName: 'com.sardarmobeen.mobeenstrikear',
    apkSize: '253.31 MiB (265,615,605 bytes)',
    apkSha256: 'ce477da240dee9da9f1d38473ca8c60361ba5ada0ac7e8b677c61b49b59ba569',
    apkBuildType: 'Signed Release APK',
    apkReleaseDate: 'December 26, 2026',
    liveDemoUrl: 'https://mobeen-strike-ar.vercel.app',
    updatedDate: 'December 26, 2026',
    highlights: [
      'Verified live web portal at mobeen-strike-ar.vercel.app',
      'Dedicated Supabase backend and original tactical posters & maps',
    ],
  },
  {
    id: 'mobeen-war',
    slotNumber: '04',
    title: 'Mobeen War',
    shortDescription:
      'Multiplayer tactical FPS game with a dedicated identity and live web deployment.',
    fullDescription:
      'Mobeen War is an independently branded tactical multiplayer shooter. Its live web application is deployed at mobeen-war.vercel.app and its public source repository is available under Sardar980.',
    category: '3D & Games',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'war',
    coverImage: 'assets/brands/mobeen-war-logo.svg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/mobeen-war-logo.svg',
    brandAccent: '#a3a86a',
    coverTagline: 'TACTICAL MULTIPLAYER FPS',
    technologies: ['Web App', 'Multiplayer FPS', 'Vercel'],
    githubRepoName: 'mobeen-war',
    githubUrl: 'https://github.com/Sardar980/mobeen-war',
    androidApkLabel: 'Download Mobeen War 10.2.1 APK',
    androidApkUrl: 'https://drive.google.com/file/d/1ZgvjPMyy4zOjjxvWDmmzMwVrIKampAig/view?usp=sharing',
    version: 'v10.2.1',
    apkBuildType: 'Public APK',
    apkReleaseDate: 'December 28, 2026',
    liveDemoUrl: 'https://mobeen-war.vercel.app',
    updatedDate: 'December 28, 2026',
    highlights: [
      'Live web deployment at mobeen-war.vercel.app',
      'Dedicated Mobeen War project and repository',
      'Latest live version recorded as v10.3.0',
    ],
  },
  {
    id: 'mobeen-drive-open-world',
    slotNumber: '05',
    title: 'Mobeen Drive: Open World',
    shortDescription:
      'Realistic 3D open-world driving & racing game featuring cannon-es physics, 16 biomes, 16 vehicles, and online multiplayer.',
    fullDescription:
      'An ambitious 3D open-world driving simulator built with TypeScript, Vite, cannon-es 4-wheel suspension physics, Draco-decoded GLB vehicles, 120 career missions, a 3D garage, WebSocket multiplayer backend, and Android 12–16 Capacitor build.',
    category: '3D & Games',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'drive',
    coverImage: 'assets/brands/mobeen-drive-logo.jpg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/mobeen-drive-logo.jpg',
    brandAccent: '#eab308',
    coverTagline: '3D Open-World Racing',
    technologies: ['TypeScript', 'Three.js', 'cannon-es', 'WebSockets', 'Capacitor'],
    githubRepoName: 'mobeen-drive-open-world',
    githubUrl: 'https://github.com/Sardar980/mobeen-drive-open-world',
    releaseUrl: 'https://github.com/Sardar980/mobeen-drive-open-world/releases/tag/v1.3.0',
    androidApkLabel: 'Download Mobeen Drive APK (v1.3.0 · 938.02 MiB)',
    androidApkUrl: 'https://drive.google.com/file/d/1CwFVl2LQJumJNTB7HqzIkLZ-NST8sNnk/view?usp=sharing',
    version: 'v1.3.0',
    packageName: 'com.mobeendigitalsolutions.mobeendrive',
    apkSize: '938.02 MiB (983,582,379 bytes)',
    apkSha256: 'b17e0d018a6dbced7df264596d6860fe1e31bd931f1a1152180140649cc5a5e8',
    apkBuildType: 'Signed Release APK',
    apkReleaseDate: 'December 27, 2026',
    liveDemoUrl: 'https://mobeen-drive-open-world.vercel.app',
    updatedDate: 'December 27, 2026',
    highlights: [
      '16-biome streamed open world (16 km²) with dynamic weather & time',
      '16 distinct vehicles, 7-category tuning, and 120 playable career missions',
      'Verified live HTTP 200 deployment on Vercel',
    ],
  },
  {
    id: 'orbitverse-3d',
    slotNumber: '06',
    title: 'OrbitVerse 3D',
    shortDescription:
      'Interactive 3D space exploration observatory with Solar System, 46,000-star Milky Way, nebula shaders, and Kerr black hole.',
    fullDescription:
      'Real-time 3D astronomy platform built with React, TypeScript, Three.js / React Three Fiber, and custom GLSL shaders featuring Hubble/JWST/Chandra nebula bands, Doppler-beamed black hole physics presets, and guided Cosmic Tour autopilot.',
    category: '3D & Games',
    status: 'Live Web App',
    featured: true,
    artwork: 'orbitverse',
    coverImage: 'assets/brands/orbitverse-icon.svg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/orbitverse-icon.svg',
    brandAccent: '#e5a94c',
    coverTagline: '3D Space Observatory',
    technologies: ['React', 'TypeScript', 'Three.js', 'GLSL', 'Tailwind CSS'],
    githubRepoName: 'orbitverse-3d',
    githubUrl: 'https://github.com/Sardar980/orbitverse-3d',
    liveDemoUrl: 'https://orbitverse-3d.vercel.app',
    updatedDate: 'December 26, 2026',
    highlights: [
      '46,000-star barred spiral Milky Way and interactive planetary telemetry',
      'Relativistic Kerr black hole with real-time mass, spin, and accretion controls',
      'Verified live deployment at orbitverse-3d.vercel.app',
    ],
  },
  {
    id: 'weatherwise360',
    slotNumber: '07',
    title: 'WeatherWise 360',
    shortDescription:
      'Global weather intelligence platform with live forecasts, GPS search, interactive maps, air quality, and UV monitoring.',
    fullDescription:
      'Cross-platform weather intelligence web and Android app built with Next.js, TypeScript, and Capacitor featuring global city search, hourly/extended forecasts, air quality & UV monitoring, and historical weather insights.',
    category: 'Web Apps & Tools',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'weather',
    coverImage: 'assets/brands/weatherwise360-logo.svg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/weatherwise360-logo.svg',
    brandAccent: '#60a5fa',
    coverTagline: 'Global Weather Intelligence',
    technologies: ['Next.js', 'TypeScript', 'Capacitor', 'Weather APIs'],
    githubRepoName: 'weatherwise360',
    githubUrl: 'https://github.com/Sardar980/weatherwise360',
    releaseUrl: 'https://github.com/Sardar980/weatherwise360/releases/tag/v3.1.0',
    androidApkLabel: 'Download WeatherWise 360 APK (v3.1.0 · 15.69 MiB)',
    androidApkUrl: 'https://drive.usercontent.google.com/download?id=1Th3NxV3vca5XiRTIX6JsWjcrk0KUnmUO&export=download&confirm=t',
    version: 'v3.1.0',
    packageName: 'com.sardarmobeen.weatherwise360',
    apkSize: '15.69 MiB (16,453,529 bytes)',
    apkBuildType: 'Signed Release APK',
    apkReleaseDate: 'December 26, 2026',
    liveDemoUrl: 'https://weatherwise360.vercel.app',
    updatedDate: 'December 26, 2026',
    highlights: [
      'Verified live deployment at weatherwise360.vercel.app',
      'Global weather maps, GPS detection, air quality & UV insights',
      'Includes Capacitor Android packaging configuration',
    ],
  },
  {
    id: 'mobeen-daily-pro',
    slotNumber: '08',
    title: 'Mobeen Daily Pro',
    shortDescription:
      'Personal productivity, habit tracker, strict Asia/Karachi daily streaks, goals, and Pomodoro focus studio PWA.',
    fullDescription:
      'Production-ready offline-first Progressive Web App built with React, TypeScript, Vite, Tailwind CSS, and Recharts for managing tasks, habits, goals, Pomodoro sessions, and analytics entirely with local persistence.',
    category: 'Full-Stack & SaaS',
    status: 'Live Web App',
    featured: true,
    artwork: 'dailypro',
    coverImage: 'assets/brands/mobeen-daily-pro-icon.png',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/mobeen-daily-pro-icon.png',
    brandAccent: '#10b981',
    coverTagline: 'Productivity & Habit PWA',
    technologies: ['React', 'TypeScript', 'Recharts', 'PWA', 'Tailwind CSS'],
    githubRepoName: 'mobeen-daily-pro',
    githubUrl: 'https://github.com/Sardar980/mobeen-daily-pro',
    liveDemoUrl: 'https://mobeen-daily-pro.vercel.app',
    updatedDate: 'December 27, 2026',
    highlights: [
      'Strict Asia/Karachi streak engine & 7-day Recharts analytics',
      'Customizable Pomodoro focus studio with Web Audio completion chime',
      'Verified live deployment at mobeen-daily-pro.vercel.app',
    ],
  },
  {
    id: 'mobeen-pocket-arcade',
    slotNumber: '09',
    title: 'Mobeen Pocket Arcade',
    shortDescription:
      'Retro gaming hub featuring 8 playable arcade games, 800 progressive levels, 112 missions, cosmetics, and offline PWA.',
    fullDescription:
      'High-performance browser-based retro & neon arcade platform created with React, TypeScript, and Vite featuring 8 complete arcade games, boss gauntlets, progression systems, procedural Web Audio SFX, and offline-first PWA support.',
    category: '3D & Games',
    status: 'Live + Android APK',
    featured: true,
    artwork: 'arcade',
    coverImage: 'assets/brands/mobeen-pocket-arcade-icon.jpg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/mobeen-pocket-arcade-icon.jpg',
    brandAccent: '#06b6d4',
    coverTagline: '8-Game Retro Arcade Hub',
    technologies: ['React', 'TypeScript', 'HTML5 Canvas', 'PWA', 'Web Audio'],
    githubRepoName: 'mobeen-pocket-arcade',
    githubUrl: 'https://github.com/Sardar980/mobeen-pocket-arcade',
    releaseUrl: 'https://github.com/Sardar980/mobeen-pocket-arcade/releases/tag/v1.0.0',
    androidApkLabel: 'Download Mobeen Pocket Arcade APK (v1.0.0 · 4.54 MiB)',
    androidApkUrl: 'https://github.com/Sardar980/mobeen-pocket-arcade/releases/download/v1.0.0/app-debug.apk',
    version: 'v1.0.0',
    apkSize: '4.54 MiB (4,758,805 bytes)',
    apkBuildType: 'Debug APK',
    apkReleaseDate: 'December 29, 2026',
    liveDemoUrl: 'https://mobeen-pocket-arcade.vercel.app',
    updatedDate: 'December 27, 2026',
    highlights: [
      '800 playable progressive levels across 8 arcade games',
      '112 global missions, 34 cosmetics, and 18 achievements',
      'Verified live deployment at mobeen-pocket-arcade.vercel.app',
    ],
  },
  {
    id: 'mobeenverse',
    slotNumber: '10',
    title: 'MobeenVerse',
    shortDescription:
      'Futuristic browser-native creative studio (MemeCraft) and 5-game arcade built with Next.js, TypeScript, and Canvas.',
    fullDescription:
      'Creative suite and gaming portal combining MemeCraft poster/meme design tools with 5 interactive arcade games (Snake, Tic Tac Toe, Memory Match, Reaction Speed, Neon 2048) persisted cleanly in LocalStorage.',
    category: '3D & Games',
    status: 'Live Web App',
    featured: true,
    artwork: 'mobeenverse',
    coverImage: 'assets/brands/mobeenverse-icon.svg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/mobeenverse-icon.svg',
    brandAccent: '#818cf8',
    coverTagline: 'MemeCraft & Arcade Hub',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 Canvas'],
    githubRepoName: 'mobeenverse',
    githubUrl: 'https://github.com/Sardar980/mobeenverse',
    liveDemoUrl: 'https://mobeenverse.vercel.app',
    updatedDate: 'December 24, 2026',
    highlights: [
      'MemeCraft studio for posters, memes & thumbnails',
      '5 built-in interactive arcade games with live stat tracking',
      'Verified live deployment at mobeenverse.vercel.app',
    ],
  },
  {
    id: 'snapqr',
    slotNumber: '11',
    title: 'SnapQR — Smart QR Code Studio',
    shortDescription:
      'Fast, 100% client-side QR code studio supporting URL, Text, Email, Phone, and Wi-Fi encoders with customization.',
    fullDescription:
      'Lightweight React + TypeScript + Vite studio for generating, customizing, previewing, and exporting scannable QR codes with live validation, UTF-8 byte counters, and persistent local history.',
    category: 'Web Apps & Tools',
    status: 'Live Web App',
    featured: false,
    artwork: 'snapqr',
    coverImage: 'assets/brands/snapqr-icon.svg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/snapqr-icon.svg',
    brandAccent: '#14b8a6',
    coverTagline: 'Smart QR Code Studio',
    technologies: ['React', 'TypeScript', 'Vite', 'QR Encoding'],
    githubRepoName: 'snapqr',
    githubUrl: 'https://github.com/Sardar980/snapqr',
    liveDemoUrl: 'https://snapqr-chi.vercel.app',
    updatedDate: 'December 25, 2026',
    highlights: [
      '5 live-validated encoders: URL, Plain Text, Email, Phone, Wi-Fi',
      'Zero external backend — runs 100% client-side',
      'Verified live deployment at snapqr-chi.vercel.app',
    ],
  },
  {
    id: 'clientora',
    slotNumber: '12',
    title: 'Clientora — Smart Client & Business Manager',
    shortDescription:
      'Polished browser-local CRM web app with executive dashboard, KPIs, client directory, and follow-up tracking.',
    fullDescription:
      'Next.js + TypeScript + Tailwind CSS CRM application running locally in the browser with full CRUD client management, lead pipeline metrics, follow-up checklists, and executive SaaS landing page.',
    category: 'Full-Stack & SaaS',
    status: 'Live Web App',
    featured: false,
    artwork: 'clientora',
    coverImage: 'assets/brands/clientora-hero.svg',
    coverMode: 'illustration',
    brandIcon: 'assets/brands/clientora-icon.svg',
    brandAccent: '#60a5fa',
    coverTagline: 'Smart Business CRM',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'CRM'],
    githubRepoName: 'clientora',
    githubUrl: 'https://github.com/Sardar980/clientora',
    liveDemoUrl: 'https://clientora-gamma.vercel.app',
    updatedDate: 'December 22, 2026',
    highlights: [
      'Dashboard KPIs, pipeline tracking & CRUD client directory',
      'Zero external credentials or paid APIs required',
      'Verified live deployment at clientora-gamma.vercel.app',
    ],
  },
  {
    id: 'launchpad-interactive-projects',
    slotNumber: '13',
    title: 'Launchpad Interactive Projects',
    shortDescription:
      'Collection of 3 interactive web apps: Analytics Studio dashboard, Northstar Market store, and task manager.',
    fullDescription:
      'Frontend showcase combining an interactive business analytics dashboard, e-commerce storefront mockup, and task management workspace built with HTML, CSS, and JavaScript.',
    category: 'Web Apps & Tools',
    status: 'Live Web App',
    featured: false,
    artwork: 'launchpad',
    coverImage: 'assets/brands/launchpad-logo.svg',
    coverMode: 'logo-showcase',
    brandIcon: 'assets/brands/launchpad-logo.svg',
    brandAccent: '#a78bfa',
    coverTagline: '3-App Web Suite',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    githubRepoName: 'launchpad-interactive-projects',
    githubUrl: 'https://github.com/Sardar980/launchpad-interactive-projects',
    liveDemoUrl: 'https://launchpad-interactive-projects.vercel.app',
    updatedDate: 'December 22, 2026',
    highlights: [
      'Includes Analytics Studio, Northstar Market & Task Manager',
      'Verified live deployment at launchpad-interactive-projects.vercel.app',
      'Responsive vanilla JS multi-project hub',
    ],
  },

  // === DATA SCIENCE & MACHINE LEARNING REPOSITORIES ===
  {
    id: 'spacex-falcon-9-landing-prediction',
    slotNumber: '14',
    title: 'SpaceX Falcon 9 Landing Prediction',
    shortDescription:
      'IBM Data Science capstone predicting SpaceX Falcon 9 first-stage booster landing outcomes with ML classifiers.',
    fullDescription:
      'Completed as part of the IBM Data Science capstone track, containing the full improved capstone report PDF investigating launch features and machine learning classifiers for first-stage landing prediction.',
    category: 'Capstone',
    status: 'Capstone Report',
    featured: false,
    artwork: 'spacex',
    technologies: ['Python', 'Machine Learning', 'Data Science', 'Capstone PDF'],
    githubRepoName: 'SpaceX-Falcon-9-Landing-Prediction',
    githubUrl: 'https://github.com/Sardar980/SpaceX-Falcon-9-Landing-Prediction',
    artifactName: 'Mobeen_Ul_Islam_SpaceX_Capstone_Improved.pdf',
    updatedDate: 'November 27, 2026',
    highlights: [
      'Includes full capstone report PDF',
      'Applies data exploration, visualization, and classification',
      'Direct companion to Applied Data Science Capstone certificate',
    ],
  },
  {
    id: 'air-quality-analysis-prediction',
    slotNumber: '15',
    title: 'Air Quality Analysis & PM2.5 Prediction',
    shortDescription:
      'Air quality analytics and PM2.5 regression prediction using Random Forest and environmental indicators.',
    fullDescription:
      'Environmental data science project modeling PM2.5 pollution levels from meteorological and air-quality features using Random Forest regression in Python.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: false,
    artwork: 'airquality',
    technologies: ['Python', 'Random Forest', 'Regression', 'Data Analysis'],
    githubRepoName: 'air-quality-analysis-prediction',
    githubUrl: 'https://github.com/Sardar980/air-quality-analysis-prediction',
    updatedDate: 'December 21, 2026',
    highlights: [
      'Environmental feature analysis and PM2.5 regression modeling',
      'Public repository published under Sardar980',
      'Live Vercel deployment URL returned 404 on Dec 28 check — listed honestly as repo only',
    ],
  },
  {
    id: 'customer-segmentation-rfm',
    slotNumber: '16',
    title: 'Customer Segmentation (RFM & Silhouette)',
    shortDescription:
      'Customer clustering using RFM analysis, K-Means segmentation, and silhouette score evaluation.',
    fullDescription:
      'Unsupervised analytics repository combining Recency-Frequency-Monetary scoring with K-Means clustering and silhouette score validation to uncover high-value segments.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: false,
    artwork: 'segmentation',
    technologies: ['Python', 'K-Means', 'RFM Analysis', 'Silhouette Score'],
    githubRepoName: 'customer-segmentation-rfm',
    githubUrl: 'https://github.com/Sardar980/customer-segmentation-rfm',
    updatedDate: 'December 21, 2026',
    highlights: [
      'Silhouette score evaluation for cluster quality',
      'RFM customer value profiling',
      'Listed as repo only (homepage returned 404 on Dec 28 verification)',
    ],
  },
  {
    id: 'employee-attrition-prediction',
    slotNumber: '17',
    title: 'Employee Attrition Prediction',
    shortDescription:
      'ML-based employee attrition analysis using satisfaction, salary, overtime, and tenure features.',
    fullDescription:
      'People-analytics machine learning project studying workforce retention factors including job satisfaction, compensation, overtime workload, and tenure.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: false,
    artwork: 'attrition',
    technologies: ['Python', 'Scikit-learn', 'Classification', 'HR Analytics'],
    githubRepoName: 'employee-attrition-prediction',
    githubUrl: 'https://github.com/Sardar980/employee-attrition-prediction',
    updatedDate: 'December 21, 2026',
    highlights: [
      'Analyzes satisfaction, salary, overtime & tenure drivers',
      'Public repository under Sardar980',
    ],
  },
  {
    id: 'ab-testing-analysis',
    slotNumber: '18',
    title: 'A/B Testing Analysis',
    shortDescription:
      'Evaluates A/B experiments using conversion rates, relative lift, and chi-square significance testing in Python.',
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
      'Conversion rate & relative lift analysis',
      'Chi-square statistical significance testing',
    ],
  },
  {
    id: 'credit-card-fraud-detection',
    slotNumber: '19',
    title: 'Credit Card Fraud Detection',
    shortDescription:
      'Fraud detection with Random Forest, imbalanced class analysis, precision-recall evaluation & threshold tuning.',
    fullDescription:
      'Classification project addressing severe class imbalance using Random Forest, precision-recall evaluation, and decision threshold optimization.',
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
      'Precision-recall curves over naive accuracy',
      'Threshold optimization for imbalanced datasets',
    ],
  },
  {
    id: 'personal-finance-expense-analytics',
    slotNumber: '20',
    title: 'Personal Finance Expense Analytics',
    shortDescription:
      'Python analytics tracking personal expenses, monthly cash flow, savings rates, and budget variance.',
    fullDescription:
      'Financial analytics project summarizing monthly cash flow, spending categories, savings rates, and budget variations with visual reports.',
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
      'Monthly cash flow & savings rate breakdown',
      'Category spending and budget-variance visuals',
    ],
  },
  {
    id: 'social-media-trend-analysis',
    slotNumber: '21',
    title: 'Social Media Trend Analysis',
    shortDescription:
      'Explores engagement patterns, content performance, hashtag popularity, and posting-time trends in Python.',
    fullDescription:
      'Exploratory analytics project examining social metrics across engagement, content format, hashtags, and timing with Pandas, NumPy, and Matplotlib.',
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
      'Engagement & optimal posting-time analysis',
      'Hashtag popularity visual summaries',
    ],
  },
  {
    id: 'customer-review-sentiment-analysis',
    slotNumber: '22',
    title: 'Customer Review Sentiment Analysis',
    shortDescription:
      'NLP sentiment classifier using TF-IDF vectorization and Logistic Regression on customer reviews.',
    fullDescription:
      'Natural language processing pipeline transforming text reviews into TF-IDF representations to classify positive vs negative sentiment.',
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
      'TF-IDF vectorization pipeline',
      'Binary sentiment polarity modeling',
    ],
  },
  {
    id: 'predictive-maintenance-ml',
    slotNumber: '23',
    title: 'Predictive Maintenance ML',
    shortDescription:
      'Predicts industrial equipment failures using sensor data, Random Forest classification, and feature importance.',
    fullDescription:
      'End-to-end machine learning project using sensor telemetry to anticipate equipment failure risk with interpretable feature importance analysis.',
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
      'Sensor-based failure prediction',
      'Feature importance ranking for interpretability',
    ],
  },
  {
    id: 'ecommerce-customer-segmentation',
    slotNumber: '24',
    title: 'E-Commerce Customer Segmentation',
    shortDescription:
      'Segments e-commerce buyers via RFM analysis and K-Means clustering for marketing insights.',
    fullDescription:
      'Unsupervised customer clustering repository identifying behavioral cohorts using Recency, Frequency, and Monetary features.',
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
      'RFM behavioral scoring + K-Means',
      'Actionable customer segment profiling',
    ],
  },
  {
    id: 'retail-sales-forecasting',
    slotNumber: '25',
    title: 'Retail Sales Forecasting',
    shortDescription:
      'Compares machine learning forecasting models on historical retail sales data using Python.',
    fullDescription:
      'Time-oriented analytics and forecasting project exploring seasonal sales dynamics and comparing forward trend models.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: false,
    artwork: 'retail',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Forecasting'],
    githubRepoName: 'retail-sales-forecasting',
    githubUrl: 'https://github.com/Sardar980/retail-sales-forecasting',
    artifactName: '06-retail-sales-forecasting.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Forecasting model comparison',
      'Historical retail demand trend visuals',
    ],
  },
  {
    id: 'netflix-content-exploratory-analysis',
    slotNumber: '26',
    title: 'Netflix Content Exploratory Analysis',
    shortDescription:
      'EDA of Netflix-style content catalogs with Python, Pandas, and Matplotlib.',
    fullDescription:
      'Exploratory data analysis examining catalog composition, release timelines, and content trends through visual summaries.',
    category: 'Data Analytics',
    status: 'Completed Repo',
    featured: false,
    artwork: 'netflix',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'EDA'],
    githubRepoName: 'netflix-content-exploratory-analysis',
    githubUrl: 'https://github.com/Sardar980/netflix-content-exploratory-analysis',
    artifactName: '05-netflix-content-exploratory-analysis.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Catalog genre and timeline analysis',
      'Visual insights with Matplotlib',
    ],
  },
  {
    id: 'diabetes-risk-classification-demo',
    slotNumber: '27',
    title: 'Diabetes Risk Classification Demo',
    shortDescription:
      'Educational ML classification demo on synthetic data using Python and Scikit-learn.',
    fullDescription:
      'Machine learning demonstration built strictly on synthetic data to study preprocessing and binary classification workflows. Not for medical diagnosis.',
    category: 'Machine Learning',
    status: 'ML Demo',
    featured: false,
    artwork: 'diabetes',
    technologies: ['Python', 'Scikit-learn', 'Classification', 'Synthetic Data'],
    githubRepoName: 'diabetes-risk-classification-demo',
    githubUrl: 'https://github.com/Sardar980/diabetes-risk-classification-demo',
    artifactName: '04-diabetes-risk-classification-demo.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Synthetic data educational classification demo',
      'Clear non-medical disclaimer included',
    ],
    disclaimer:
      'Educational demo using synthetic data only — strictly not intended for medical diagnosis.',
  },
  {
    id: 'customer-churn-prediction',
    slotNumber: '28',
    title: 'Customer Churn Prediction',
    shortDescription:
      'Predicts customer churn from behavioral and usage patterns using Python and Scikit-learn.',
    fullDescription:
      'Supervised classification pipeline identifying churn-prone customers to examine key retention indicators.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: false,
    artwork: 'churn',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Classification'],
    githubRepoName: 'customer-churn-prediction',
    githubUrl: 'https://github.com/Sardar980/customer-churn-prediction',
    artifactName: '03-customer-churn-prediction.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Behavioral feature classification',
      'Retention driver exploration',
    ],
  },
  {
    id: 'house-price-prediction',
    slotNumber: '29',
    title: 'House Price Prediction',
    shortDescription:
      'Predicts residential property prices from location, size, and bedroom features using Scikit-learn.',
    fullDescription:
      'Regression project estimating property prices from structured real-estate attributes in Python.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: false,
    artwork: 'house',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Regression'],
    githubRepoName: 'house-price-prediction',
    githubUrl: 'https://github.com/Sardar980/house-price-prediction',
    artifactName: '02-house-price-prediction.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Property valuation regression pipeline',
      'Feature-driven pricing analysis',
    ],
  },
  {
    id: 'student-performance-prediction',
    slotNumber: '30',
    title: 'Student Performance Prediction',
    shortDescription:
      'Supervised ML workflow analyzing study indicators to predict student academic performance.',
    fullDescription:
      'Academic outcome modeling repository packaged as 01-student-performance-prediction.zip under Sardar980.',
    category: 'Machine Learning',
    status: 'Completed Repo',
    featured: false,
    artwork: 'student',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Regression / Classification'],
    githubRepoName: 'student-performance-prediction',
    githubUrl: 'https://github.com/Sardar980/student-performance-prediction',
    artifactName: '01-student-performance-prediction.zip',
    updatedDate: 'December 17, 2026',
    highlights: [
      'Packaged source archive on GitHub',
      'Educational predictive modeling workflow',
    ],
    disclaimer:
      'Note: The GitHub repository description currently shows SpaceX placeholder text while containing 01-student-performance-prediction.zip.',
  },
  {
    id: 'smart-cv-resume-analyzer',
    slotNumber: '31',
    title: 'Smart CV Resume Analyzer',
    shortDescription:
      'Planned AI/NLP concept for parsing resumes, matching job skills, and surfacing structured feedback.',
    fullDescription:
      'Documented CV project concept designed around extracting candidate profile text and comparing skill coverage against job descriptions. No public repo or deployment exists yet.',
    category: 'Concept',
    status: 'Concept / Planned',
    featured: false,
    artwork: 'resume',
    technologies: ['Python', 'NLP', 'Text Parsing', 'Concept Design'],
    highlights: [
      'Listed on Europass CV as an AI concept',
      'Clearly labeled without false live deployment claims',
    ],
    disclaimer: 'Project concept — no public GitHub repo or live deployment yet.',
  },
  {
    id: 'stylelens-virtual-try-on',
    slotNumber: '32',
    title: 'StyleLens — AI Virtual Try-On & Smart Wardrobe',
    shortDescription:
      'Planned AI vision concept exploring virtual try-on outfits and smart wardrobe styling.',
    fullDescription:
      'Creative AI product concept pairing wardrobe items with personalized outfit recommendations and virtual try-on workflows.',
    category: 'Concept',
    status: 'Concept / Planned',
    featured: false,
    artwork: 'stylelens',
    technologies: ['AI Vision', 'Python', 'UX Concept', 'Smart Styling'],
    highlights: [
      'Listed on Europass CV as an AI concept',
      'Transparently marked as concept / planned',
    ],
    disclaimer: 'Project concept — no public GitHub repo or live deployment yet.',
  },

  {
    id: 'deepvault-lost-frontier',
    slotNumber: '33',
    title: 'DeepVault: Lost Frontier',
    shortDescription:
      '3D underground exploration and mining adventure with tunnel sectors, resource collection, missions, and interactive environments.',
    fullDescription:
      'A browser-based 3D adventure built with Three.js, TypeScript, Vite, and Capacitor. Features underground exploration, mining interactions, mission progression, environmental audio, and a developing adventure world.',
    category: '3D & Games',
    status: 'Live Web App',
    featured: true,
    artwork: 'arcade',
    coverTagline: 'EXPLORE THE UNKNOWN',
    brandAccent: '#06b6d4',
    technologies: ['Three.js', 'TypeScript', 'Vite', 'Capacitor', 'WebGL'],
    githubRepoName: 'deepvault-lost-frontier',
    githubUrl: 'https://github.com/Sardar980/deepvault-lost-frontier',
    liveDemoUrl: 'https://deepvault-lost-frontier.vercel.app',
    updatedDate: 'December 30, 2026',
    highlights: [
      'Interactive 3D underground exploration',
      'Mining, resource collection, and mission progression',
      'Live web application and public source repository',
    ],
    disclaimer: 'Game features and performance should be tested on a physical Android device.',
  },
  {
    id: 'iron-crown-wrestling-revolution',
    slotNumber: '34',
    title: 'IRON CROWN: WRESTLING REVOLUTION',
    shortDescription:
      '3D wrestling game featuring playable wrestlers, championship arenas, match modes, and cinematic finishing moments.',
    fullDescription:
      'An Android-focused 3D wrestling game project with selectable wrestler characters, custom arenas, championship matches, tag-team modes, interactive combat, and a dedicated game identity.',
    category: '3D & Games',
    status: 'Completed Repo',
    featured: true,
    artwork: 'wrestling',
    coverTagline: 'WRESTLING REVOLUTION',
    brandAccent: '#f97316',
    technologies: ['Three.js', 'TypeScript', 'WebGL', 'Capacitor', 'Android'],
    githubRepoName: 'iron-crown-wrestling',
    githubUrl: 'https://github.com/Sardar980/iron-crown-wrestling',
    releaseUrl: 'https://github.com/Sardar980/iron-crown-wrestling/releases/tag/v1.1.0',
    androidApkUrl:
      'https://github.com/Sardar980/iron-crown-wrestling/raw/v1.1.0/release/iron-crown-wrestling-v1.1.0-debug.apk',
    androidApkLabel: 'Download Iron Crown APK (v1.1.0 Debug · 39.99 MiB)',
    version: 'v1.1.0',
    apkSize: '39.99 MiB (41,928,878 bytes)',
    apkSha256: '7c3564627499ea4b79934bbcecb11f0df90c10a5d3ea0f1a40bc39b059f4087c',
    apkBuildType: 'Debug APK',
    apkReleaseDate: 'December 30, 2026',
    updatedDate: 'December 30, 2026',
    highlights: [
      'Version 1.1.0 public GitHub release with verified 39.99 MiB Android Debug APK',
      '3D wrestler roster and championship arenas',
      'Singles, tag-team, and multi-wrestler match modes',
      'Maintained as a dedicated game/APK release (not classified as a verified live web app)',
    ],
    disclaimer: 'Release page and APK download verified (HTTP 200, 41,928,878 bytes). Physical Android device testing is not yet confirmed.',
  },
  {
    id: 'lost-world-forbidden-island',
    slotNumber: '35',
    title: 'LOST WORLD: THE FORBIDDEN ISLAND',
    shortDescription:
      '3D island survival and exploration adventure with a navigable world, boat rowing, missions, and environmental discoveries.',
    fullDescription:
      'A browser-based 3D exploration adventure built with Three.js and TypeScript. Explore a streamed island environment, navigate the water using a rowing boat system, complete missions, discover collectibles, and experience environmental audio.',
    category: '3D & Games',
    status: 'Live Web App',
    featured: true,
    artwork: 'lostworld',
    coverTagline: 'SURVIVE THE FORBIDDEN ISLAND',
    brandAccent: '#22c55e',
    technologies: ['Three.js', 'TypeScript', 'WebGL', 'Vite', 'Capacitor'],
    githubRepoName: 'lost-world-forbidden-island',
    githubUrl: 'https://github.com/Sardar980/lost-world-forbidden-island',
    liveDemoUrl: 'https://lost-world-forbidden-island.vercel.app',
    updatedDate: 'December 30, 2026',
    highlights: [
      'Interactive 3D island exploration',
      'Rowing boat movement with water physics and effects',
      'Missions, recipes, and collectible discoveries',
      'Live web application and public GitHub repository',
    ],
    disclaimer: 'Physical Android device and audio testing are not yet confirmed.',
  },

  {
    id: 'careerpilot-ai',
    slotNumber: '36',
    title: 'CAREERPILOT AI',
    shortDescription:
      'AI-powered career intelligence platform for CV management, ATS scoring, live job discovery, career coaching, and application tracking.',
    fullDescription:
      'A full-stack AI career platform with private CV management, ATS scoring, multi-provider job discovery, compatibility matching, AI career coaching, recruiter outreach tools, and Kanban/Table application tracking. Built with React, TypeScript, Supabase, and Vercel.',
    category: 'Full-Stack & SaaS',
    status: 'Live Web App',
    featured: true,
    artwork: 'careerpilot',
    coverTagline: 'YOUR CAREER. YOUR NEXT MOVE.',
    brandAccent: '#8b5cf6',
    technologies: ['React', 'TypeScript', 'Supabase', 'AI', 'Vercel'],
    githubRepoName: 'careerpilot-ai',
    githubUrl: 'https://github.com/Sardar980/careerpilot-ai',
    liveDemoUrl: 'https://careerpilot.mobeendigitalsolutions.online',
    updatedDate: 'December 30, 2026',
    highlights: [
      'Private CV management and ATS scoring',
      'Live multi-provider job discovery and matching',
      'AI career coaching and recruiter outreach tools',
      'Kanban and table-based application tracker',
      'Responsive web app with Android/PWA support',
    ],
    disclaimer: 'Live deployment and public repository are listed. External AI provider features may require API configuration.',
  },

];

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack & SaaS',
  '3D & Games',
  'Web Apps & Tools',
  'Machine Learning',
  'Data Analytics',
  'AI & NLP',
  'Capstone',
  'Concept',
];

/** Verified live web applications (HTTP 200 re-verified December 31, 2026) */
export const LIVE_APPLICATIONS = PROJECTS.filter(
  (p) => Boolean(p.liveDemoUrl) && (p.status === 'Live Web App' || p.status === 'Live + Android APK')
);

/** Dedicated verified Android APK releases — completely separate from Live Web Apps */
export const ANDROID_APK_RELEASES = PROJECTS.filter((p) => Boolean(p.androidApkUrl));
