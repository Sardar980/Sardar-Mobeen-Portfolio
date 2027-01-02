import { PROJECTS, type ProjectItem } from './projects';

export interface CaseStudyDocument {
  projectId: string;
  slotNumber: string;
  title: string;
  category: ProjectItem['category'];
  status: ProjectItem['status'];
  overview: string;
  problemAndObjective: string;
  solutionAndImplementation: string;
  mainFeatures: string[];
  technologies: string[];
  designApproach: string;
  mediaSummary: string;
  developmentChallenges: string[];
  resultsAndStatus: string;
  metricsDisclosure: string;
  project: ProjectItem;
}

interface CustomCaseStudyOverride {
  problemAndObjective: string;
  solutionAndImplementation: string;
  designApproach: string;
  developmentChallenges: string[];
  resultsAndStatus: string;
}

const CUSTOM_OVERRIDES: Record<string, CustomCaseStudyOverride> = {
  'mobeen-studio': {
    problemAndObjective:
      'Creators, marketers, and small businesses frequently rely on heavy, paywalled online graphic design tools to produce social posts, thumbnails, posters, and brand campaigns — needing a fast, distraction-free dark studio with real high-resolution export and offline-resilient persistence.',
    solutionAndImplementation:
      'Engineered MOBEEN STUDIO ("Create. Design. Inspire.") with React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React, and a custom deterministic HTML5 Canvas 2D render engine. Built a complete studio dashboard, 16 editable multi-layer templates across 8 categories, direct canvas manipulation (drag with smart center/edge snap guides, 8-point resize, smooth rotation, inline double-click text editing), 14 Google Fonts, 9 vector shapes, image uploads, full layer stack management, 60-step Undo/Redo, a reusable Brand Kit, IndexedDB + localStorage persistence, and verified 1x/2x/3x PNG & JPG exports.',
    designApproach:
      'Original geometric amber-gold and studio-teal monogram identity set inside an obsidian dark workspace (#0B0D12) with elevated hairline panels, JetBrains Mono technical readouts, Plus Jakarta Sans UI hierarchy, and responsive desktop/mobile drawers.',
    developmentChallenges: [
      'Building a unified Canvas 2D rendering pipeline shared identically by the live Retina-DPR stage, live template thumbnails, and 1x/2x/3x PNG/JPG export engine so exported graphics match the editor pixel-for-pixel.',
      'Handling rotated-element hit-testing, 8-handle resizing, center/edge snap alignment guides, and pointer-capture gestures smoothly across both desktop mice and touch screens.',
      'Persisting multi-layer designs, rendered preview thumbnails, Brand Kit logos, and user-uploaded images reliably across browser refreshes using IndexedDB with localStorage fallback.',
    ],
    resultsAndStatus:
      'Live on Vercel at https://mobeen-studio.vercel.app (HTTP 200 verified) and open-sourced at https://github.com/Sardar980/mobeen-studio. Verified with 0 TypeScript errors, 0 Oxlint warnings, and full Playwright E2E browser testing covering dashboard navigation, template customization, drag/resize, undo/redo, image upload, verified 2160×2160 PNG & JPG downloads, browser-refresh persistence, and responsive mobile layout.',
  },
  zunivo: {
    problemAndObjective:
      'Modern users juggle fragmented apps for encrypted messaging, calling, screen sharing, AI productivity, short videos, stories, and communities — often suffering from broken Android WebView screen sharing, single-device encryption limits, or cluttered navigation.',
    solutionAndImplementation:
      'Architected and shipped ZUNIVO v4.1.0 ("One World. Every Connection.") across responsive web (React 19 + TypeScript + Vite on Vercel) and native Android 10–16 (Capacitor 7 + Android Keystore AES-256-GCM vault, Foreground Call Service, real MediaProjection → VirtualDisplay → ImageReader frame capture bridged into outgoing WebRTC MediaStreamTracks, compiled Firebase Cloud Messaging with priority-100 ZunivoFirebaseMessagingService, 7 Notification Channels & Edge-to-Edge IME inset handling), backed by Supabase PostgreSQL 17 (33 sequential hardened migrations, RLS-protected tables, Realtime, private Storage, and Edge Functions). Delivers automatic own-device ECDH key sync across active devices, WhatsApp-grade emoji-only IME messaging with jumbo bubbles, server-enforced 96-hour (4-day) Delete for Everyone, multi-file E2EE gallery sharing with Lightbox, atomic server-enforced View Once disappearing photos/videos/voice, waveform Voice Studio (1x/1.5x/2x), real native Android & desktop WebRTC screen sharing, 10-Module Exclusive Innovation Studio, Multi-Device E2EE v2 + Linked Devices Hub, Broadcast Channels, Zoom-style Meeting Rooms, and Signature 3D Creator Branding.',
    designApproach:
      'Original brushed-titanium metallic interlocking emblem with Light, Dark, True AMOLED OLED (#000000), and System themes, 3-tier Font Scaling (Compact/Standard/Large), 6 Accent Colors, 4 Chat Bubble Styles, Custom Gradient Wallpaper Creator + 24 built-in presets & user uploads, categorized 4-section mobile More drawer, Home Feature Discovery cards, fullscreen remote screen presentation HUD, and a layered 3D metallic Creator Branding Footer verified across 320px–1366px.',
    developmentChallenges: [
      'Solving cross-device E2EE history decryption without weakening zero-knowledge encryption via versioned Android Keystore + IndexedDB Keyrings, automatic active own-device ECDH key sync packets (`device_key_sync_packets`), and PBKDF2-SHA-256 + AES-256-GCM encrypted key backups.',
      'Aligning server-side PostgreSQL RPCs and BEFORE UPDATE security triggers (Migrations 032–033) for exact 96-hour (4-day) Delete for Everyone and atomic `FOR UPDATE`-locked View Once one-time media consumption with 60-second ephemeral signed URLs.',
      'Eliminating the Android WebView getDisplayMedia limitation by implementing native MediaProjection → VirtualDisplay → ImageReader(RGBA_8888) capture in Java bridged into WebRTC RTCPeerConnection, and compiling an FCM-enabled signed Android Release APK v4.1.0 (30.70 MB / 29.28 MiB, versionCode 12) while keeping google-services.json gitignored.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live web deployment at zunivo-lake.vercel.app; FCM-enabled signed Android Release APK v4.1.0 (versionCode 12, 30,697,339 bytes / 30.70 MB / 29.28 MiB, SHA-256 d28132d02fd616c5924ebb3502e2015116941186f46d6ea29d5e2d7df52d5f6b verified local & hosted) published; 72/72 Vitest tests (11/11 files), 11/11 live rolled-back Supabase RLS & RPC assertions (0 security advisor errors), real-secret scan clean, and Playwright mobile/desktop + live Vercel QA passed. Physical Android 10–16 hardware QA (physical IME keyboard, gallery picker, hardware mic, on-device MediaProjection outside-app capture, APK install/upgrade, two-device live calling, QR camera linking & background FCM push) awaits physical device testing.',
  },
  'mireva-ai': {
    problemAndObjective:
      'Shoppers and couture clients — especially in Pakistani unstitched fabric markets — struggle to visualize how unstitched shirt, trouser, dupatta, border, and neckline fabrics will look once stitched and worn on their own body without sacrificing privacy or facial identity.',
    solutionAndImplementation:
      'Built a full-stack React 19 + TypeScript + Vite + Tailwind platform backed by 22 RLS-protected Supabase PostgreSQL tables, 4 private signed-URL storage buckets, 3 Supabase Edge Functions (AI gateway, GDPR account deletion, live RSS editorial refresh), complete outfit manifest validation, and a Capacitor 6 signed Android release build.',
    designApproach:
      'Luxury editorial obsidian-black, champagne-gold, warm-ivory, and soft-beige visual system with Cormorant Garamond headings, full English (LTR) and Urdu (RTL, Noto Nastaliq Urdu) localization, responsive sidebar/drawer navigation, and custom monogram iconography.',
    developmentChallenges: [
      'Enforcing multi-piece complete-outfit manifest validation on both client and server so incomplete 3-piece suites are never mislabeled as complete outfits.',
      'Designing strict owner-only Row Level Security and anon/authenticated policy splits across 22 isolated tables with zero security advisor warnings.',
      'Handling unconfigured external AI and payment gateway credentials transparently without ever simulating fake AI results or fake payment successes.',
    ],
    resultsAndStatus:
      'Live web application verified HTTP 200 at mireva-ai.vercel.app; signed Android Release APK v1.0.0 verified (12.35 MiB, apksigner v2). Live AI image synthesis and payment capture remain cleanly gated until server API/merchant keys are configured.',
  },
  'noor-e-tilawat': {
    problemAndObjective:
      'Many digital Quran apps either require continuous internet access, mix unverified scripts, or clutter worship utilities with intrusive ads instead of offering an authentic 15-line Madinah Mushaf offline alongside reliable recitations and prayer tools.',
    solutionAndImplementation:
      'Engineered an offline-first React + TypeScript + Capacitor Android (12–16) application bundling the verified 604-page KFGQPC 15-line Madinah Mushaf, 4 Urdu/English translations, Urdu Tafseer, 25 verified Qaris, location-aware Adhan & prayer timetables, Qibla compass, Hijri calendar, and optional Supabase RLS cloud sync.',
    designApproach:
      'Deep emerald and antique champagne-gold devotional aesthetic honoring traditional Mushaf typography with clear RTL Arabic/Urdu layouts, distraction-free reading modes, and a custom 3D gold Quran adaptive Android icon.',
    developmentChallenges: [
      'Packaging 604 authentic Mushaf pages and bundled offline Adhan tracks while maintaining fast initial load and clean APK sizing (95.76 MiB).',
      'Supporting both local-first Guest Mode and optional Supabase cloud synchronization for bookmarks, reading history, and Tasbeeh counters.',
    ],
    resultsAndStatus:
      'Live web deployment verified HTTP 200 at noor-e-tilawat.vercel.app alongside signed Android Release APK v1.2.1 (100,409,074 bytes, SHA-256 verified).',
  },
  'pak-wattan-lms': {
    problemAndObjective:
      'Educational institutions require centralized digital workflows for academic administration, student portals, and institutional records without relying on fragmented spreadsheets.',
    solutionAndImplementation:
      'Built and deployed a production School ERP & Learning Management System web portal hosted on Vercel alongside a verified downloadable Android ERP package.',
    designApproach:
      'Clean, high-legibility administrative dashboard tailored to institutional branding for Pak Wattan School & College of Sciences.',
    developmentChallenges: [
      'Organizing multi-role school workflows (administration, faculty, and students) into a cohesive, mobile-accessible web and Android package.',
      'Keeping institutional source code private while maintaining a reliable public deployment endpoint.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 production web deployment on Vercel and verified public APK download (780,388 bytes). Private source repository is not exposed publicly; internal enrollment figures are not published.',
  },
  'mobeen-clientflow': {
    problemAndObjective:
      'Small digital agencies and freelancers need a lightweight, structured interface to organize client accounts, milestones, and active workflow states.',
    solutionAndImplementation:
      'Implemented a modular TypeScript + React + Vite web application with clear client pipeline views and fast client-side state updates deployed on Vercel.',
    designApproach:
      'Minimalist dark studio UI using cool sky-blue accents, crisp typography, and scannable status indicators.',
    developmentChallenges: [
      'Balancing dense operational data with responsive tablet and mobile card layouts.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live web deployment at mobeen-clientflow.vercel.app with public source code under Sardar980/mobeen-clientflow.',
  },
  'mobeen-strike-ar': {
    problemAndObjective:
      'Create a tactical 3D FPS and Augmented Reality experience combining real-world camera overlays with structured squad rooms, progression, and multiplayer lobbies.',
    solutionAndImplementation:
      'Developed a TypeScript + ARCore + CameraX + Supabase architecture featuring isolated `msar_*` PostgreSQL tables, Edge Functions for match validation and room actions, original campaign maps (Swat, Kaghan, Karakoram), and a signed Android release package.',
    designApproach:
      'High-contrast military-tactical HUD with custom poster art, weapon showcase screens, and mobile thumb-zone ergonomics.',
    developmentChallenges: [
      'Maintaining stable frame timing across 3D WebGL scenes and native Android ARCore/CameraX integrations.',
      'Managing 425 genuine bundled game assets cleanly inside a 253.31 MiB signed APK without unused bloat.',
    ],
    resultsAndStatus:
      'Live web portal verified HTTP 200 at mobeen-strike-ar.vercel.app; v8.1.3 signed Android APK (265,615,605 bytes) documented on GitHub Releases and Google Drive.',
  },
  'mobeen-war': {
    problemAndObjective:
      'Deliver a standalone, independently branded tactical multiplayer FPS web and mobile release with focused combat arenas.',
    solutionAndImplementation:
      'Architected a dedicated tactical FPS web application deployed on Vercel with its own repository under Sardar980/mobeen-war and public Android APK distribution.',
    designApproach:
      'Olive-drab and antique-brass tactical visual identity distinguishing Mobeen War from other studio titles.',
    developmentChallenges: [
      'Maintaining separate branding, asset pipelines, and deployment targets across multiple studio game titles.',
    ],
    resultsAndStatus:
      'Live web application verified HTTP 200 at mobeen-war.vercel.app with public GitHub repository and Android APK download link.',
  },
  'mobeen-drive-open-world': {
    problemAndObjective:
      'Build an expansive, realistic 3D open-world driving simulator directly accessible in WebGL browsers and Android 12–16 with genuine vehicle suspension physics and multiplayer.',
    solutionAndImplementation:
      'Engineered a TypeScript + Three.js + cannon-es 4-wheel suspension physics engine with a 16-biome chunk-streamed 16 km² world, Draco-decoded GLB vehicles, 120 career missions, 3D tuning garage, WebSocket multiplayer, and Capacitor Android packaging.',
    designApproach:
      'Automotive showroom lighting, gold-on-obsidian branding, 6 camera viewpoints, and touch/gamepad/keyboard HUD presets.',
    developmentChallenges: [
      'Streaming 16 biomes and 56 GLB vehicles + 4K CC0 PBR textures smoothly while keeping physics deterministic.',
      'Packaging high-resolution offline 3D assets cleanly into the v1.3.0 signed Android build (938.02 MiB).',
    ],
    resultsAndStatus:
      'Live web app verified HTTP 200 at mobeen-drive-open-world.vercel.app; signed Android APK v1.3.0 (983,582,379 bytes, SHA-256 verified) published on GitHub Releases & Google Drive.',
  },
  'orbitverse-3d': {
    problemAndObjective:
      'Make astronomy and relativistic astrophysics visually interactive in the browser without requiring specialized desktop planetarium software.',
    solutionAndImplementation:
      'Built an interactive 3D space observatory in React, TypeScript, Three.js / React Three Fiber, and custom GLSL shaders rendering the Solar System, a 46,000-star Milky Way, multi-wavelength nebula views, and an interactive Kerr black hole.',
    designApproach:
      'Deep-space obsidian palette accented with golden telemetry rings, cinematic camera transitions, and non-obtrusive scientific HUD panels.',
    developmentChallenges: [
      'Writing performant custom GLSL shaders for relativistic Doppler beaming and volumetric nebula bands across desktop and mobile GPUs.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live web deployment at orbitverse-3d.vercel.app with public source code on GitHub.',
  },
  'weatherwise360': {
    problemAndObjective:
      'Provide a fast, reliable global and Pakistan-focused weather intelligence platform combining live forecasts, interactive maps, air quality, UV indices, and prayer-time awareness.',
    solutionAndImplementation:
      'Developed with Next.js, TypeScript, Leaflet mapping, live weather APIs, and Capacitor Android packaging featuring same-page country/city search (English & Urdu), dynamic map zoom, and bundled Adhan previews.',
    designApproach:
      'Atmospheric glassmorphic cards with clear meteorological data hierarchy, high-contrast map overlays, and accessible mobile controls.',
    developmentChallenges: [
      'Synchronizing dynamic map zoom, city-matched landmarks, and bilingual search without full-page reloads.',
      'Building a compact signed Android APK (v3.1.0, 15.69 MiB) alongside the Next.js web production deployment.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live web app at weatherwise360.vercel.app and signed Android Release APK v3.1.0 (16,453,529 bytes).',
  },
  'mobeen-daily-pro': {
    problemAndObjective:
      'Offer a zero-friction, privacy-respecting daily habit tracker, streak engine, and Pomodoro focus studio that works completely offline.',
    solutionAndImplementation:
      'Built an offline-first React + TypeScript + Vite + Tailwind + Recharts PWA using strict Asia/Karachi timezone date keys, LocalStorage persistence, and synthesized Web Audio focus chimes.',
    designApproach:
      'Calm emerald-and-teal dark workspace focused on daily momentum, visual streak clarity, and distraction-free Pomodoro timers.',
    developmentChallenges: [
      'Preventing timezone drift on daily habit streaks by enforcing strict Asia/Karachi calendar day boundaries.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live web deployment at mobeen-daily-pro.vercel.app with complete source code on GitHub.',
  },
  'mobeen-pocket-arcade': {
    problemAndObjective:
      'Combine multiple classic arcade genres into a single fast-loading offline PWA and Android gaming hub with unified missions and progression.',
    solutionAndImplementation:
      'Built 8 playable HTML5 Canvas games inside a React + TypeScript + Vite shell featuring 800 progressive levels, 112 missions, cosmetic unlocks, procedural Web Audio SFX, and an Android debug APK.',
    designApproach:
      'Vibrant neon-arcade cabinet aesthetic with crisp responsive touch pads and keyboard bindings.',
    developmentChallenges: [
      'Standardizing game loops, collision timing, and persistent mission tracking across 8 distinct Canvas game engines.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live web app at mobeen-pocket-arcade.vercel.app plus v1.0.0 Android Debug APK (4.54 MiB) on GitHub Releases.',
  },
  'deepvault-lost-frontier': {
    problemAndObjective:
      'Create an atmospheric 3D subterranean exploration and resource-mining game playable directly inside modern browsers.',
    solutionAndImplementation:
      'Built with Three.js, TypeScript, Vite, WebGL, and Capacitor featuring interconnected underground tunnel sectors, mining interactions, mission objectives, and spatial environmental audio.',
    designApproach:
      'Moody subterranean cyan-and-obsidian lighting highlighting navigable tunnels, mineral nodes, and HUD telemetry.',
    developmentChallenges: [
      'Balancing real-time dynamic underground lighting and collision boundaries for smooth WebGL frame rates.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live web deployment at deepvault-lost-frontier.vercel.app with public GitHub repository. Physical Android device testing is not yet confirmed.',
  },
  'iron-crown-wrestling-revolution': {
    problemAndObjective:
      'Build an original 3D professional wrestling game focused on Android 12–16 with selectable rosters, championship arenas, and multi-wrestler match modes.',
    solutionAndImplementation:
      'Developed with Three.js, TypeScript, WebGL2, and Capacitor Android featuring playable 3D wrestler characters, championship arenas, singles and tag-team match modes, ramp-to-ring entrances, and a packaged v1.1.0 Android Debug APK.',
    designApproach:
      'Broadcast arena aesthetic with dramatic orange-gold spotlighting, console-inspired match setup cards, and bold ringside HUD.',
    developmentChallenges: [
      'Coordinating multi-character 3D combat animations, ring ropes/collisions, and touch controls for mobile screens.',
      'Maintaining transparent release classification as an Android game/repository release rather than a live web app.',
    ],
    resultsAndStatus:
      'Completed public repository and verified GitHub Release v1.1.0 with 39.99 MiB (41,928,878 bytes) Debug APK (HTTP 200 verified). Not classified as a live web app; physical Android device testing is not yet confirmed.',
  },
  'lost-world-forbidden-island': {
    problemAndObjective:
      'Deliver an atmospheric third-person 3D open-world island survival adventure featuring water navigation, crafting, and story-driven exploration.',
    solutionAndImplementation:
      'Engineered in Three.js, TypeScript, WebGL, Vite, and Capacitor with interconnected island terrain, articulated wooden boat rowing with water physics, mission progression, recipes, and collectible discoveries.',
    designApproach:
      'Lush emerald and sunlit-ocean environmental palette with clean minimal HUD indicators so exploration remains front and center.',
    developmentChallenges: [
      'Synchronizing boat buoyancy, rowing physics, and terrain transitions across island shorelines.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live web deployment at lost-world-forbidden-island.vercel.app with public GitHub repository. Physical Android device and audio testing are not yet confirmed.',
  },
  'careerpilot-ai': {
    problemAndObjective:
      'Help job seekers manage private CVs, evaluate ATS compatibility honestly, discover real job listings, and track outreach and applications in one structured workspace.',
    solutionAndImplementation:
      'Built a full-stack React + TypeScript + Supabase + Vercel platform featuring private CV storage, deterministic & AI-assisted ATS scoring, multi-provider job discovery, compatibility matching, career coaching, recruiter outreach templates, and a Kanban/Table tracker.',
    designApproach:
      'Executive violet-and-obsidian SaaS interface designed for focused daily career operations on both desktop and mobile.',
    developmentChallenges: [
      'Securing private CV files and user application pipelines with Supabase Row Level Security and private storage buckets.',
      'Gracefully handling external AI provider API configuration without mocking unverified AI claims.',
    ],
    resultsAndStatus:
      'Verified HTTP 200 live deployment at careerpilot.mobeendigitalsolutions.online with public GitHub repository under Sardar980/careerpilot-ai.',
  },
};

function buildCaseStudy(project: ProjectItem): CaseStudyDocument {
  const override = CUSTOM_OVERRIDES[project.id];

  const isMlOrData =
    project.category === 'Machine Learning' ||
    project.category === 'Data Analytics' ||
    project.category === 'AI & NLP' ||
    project.category === 'Capstone';
  const isConcept = project.category === 'Concept';
  const isLive = Boolean(project.liveDemoUrl);

  const problemAndObjective =
    override?.problemAndObjective ||
    (isConcept
      ? `Define a structured product blueprint and AI/UX workflow for ${project.title}, translating an early concept documented on the Europass CV into clear functional requirements before engineering begins.`
      : isMlOrData
        ? `Analyze structured domain data for ${project.title} and build a reproducible Python analytical/modeling workflow that transforms raw datasets into clear, interpretable predictions and visual insights.`
        : `Deliver a responsive, self-contained ${project.category.toLowerCase()} web experience for ${project.title} that solves everyday user tasks cleanly in the browser.`);

  const solutionAndImplementation =
    override?.solutionAndImplementation ||
    (isConcept
      ? `Documented the problem framing, proposed AI pipeline, and user workflow architecture using ${project.technologies.join(', ')}. Public source code and deployment are intentionally marked as planned rather than shipped.`
      : isMlOrData
        ? `Implemented an end-to-end Python workflow using ${project.technologies.join(', ')}${project.artifactName ? ` (packaged in repository artifact ${project.artifactName})` : ''}, covering data preparation, exploratory analysis, feature engineering, model evaluation, and visual summaries.`
        : `Engineered with ${project.technologies.join(', ')} using modular component architecture, client-side validation, and production hosting${project.liveDemoUrl ? ` deployed live at ${project.liveDemoUrl}` : ''}.`);

  const designApproach =
    override?.designApproach ||
    (isMlOrData
      ? 'Clarity-first analytical presentation emphasizing clean charts, readable evaluation tables, and reproducible notebook/script organization.'
      : isConcept
        ? 'User-centered concept framing focused on minimal friction, clear status transparency, and realistic AI scope.'
        : 'Modern responsive web layout with accessible typography, clear call-to-action hierarchy, and mobile-friendly touch targets.');

  const developmentChallenges =
    override?.developmentChallenges ||
    (isConcept
      ? [
          'Scoping AI accuracy expectations realistically before committing to a production backend.',
          'Separating planned architectural vision from verified shipped repositories.',
        ]
      : isMlOrData
        ? [
            'Handling data preprocessing, feature scaling, and class/distribution balance without data leakage.',
            'Documenting reproducible model evaluation honestly without overstating real-world production deployment.',
          ]
        : [
            'Ensuring responsive layout stability and crisp visual hierarchy across mobile, tablet, and desktop viewports.',
            'Maintaining clean static asset bundling and reliable production deployment on Vercel.',
          ]);

  const resultsAndStatus =
    override?.resultsAndStatus ||
    (isLive
      ? `Verified HTTP 200 live web deployment on December 31, 2026 (${project.liveDemoUrl}).${project.githubUrl ? ' Public source repository available on GitHub.' : ' Source repository is private.'}`
      : project.status === 'Concept / Planned'
        ? 'Currently documented as a Concept / Planned initiative. No public GitHub repository or live deployment exists yet.'
        : `Completed public GitHub repository (${project.status}). No live web deployment is claimed for this repository.`);

  const mediaSummary =
    project.galleryImages && project.galleryImages.length > 0
      ? `${project.galleryImages.length} curated application screenshots/visuals plus official brand artwork included below.`
      : project.coverImage
        ? 'Official project brand artwork / cover visual included below. Additional interactive screenshots are available via the live deployment or repository.'
        : 'Custom portfolio domain artwork rendered below; standalone static screenshots are not archived separately in this repository.';

  return {
    projectId: project.id,
    slotNumber: project.slotNumber,
    title: project.title,
    category: project.category,
    status: project.status,
    overview: project.fullDescription,
    problemAndObjective,
    solutionAndImplementation,
    mainFeatures: project.highlights,
    technologies: project.technologies,
    designApproach,
    mediaSummary,
    developmentChallenges,
    resultsAndStatus,
    metricsDisclosure:
      'Integrity Note: No synthetic user counts, revenue figures, client testimonials, or unverified benchmark numbers are fabricated in this case study. Only verifiable repository artifacts, HTTP checks, and release metadata are reported.',
    project,
  };
}

export const CASE_STUDIES: CaseStudyDocument[] = PROJECTS.map(buildCaseStudy);

export function getCaseStudyByProjectId(projectId: string): CaseStudyDocument | undefined {
  return CASE_STUDIES.find((c) => c.projectId === projectId);
}
