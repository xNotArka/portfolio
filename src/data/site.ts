export type Lang = 'en' | 'id';

export type Project = {
  slug: string;
  index: string;
  title: string;
  discipline: { en: string; id: string };
  year: string;
  version?: string;
  stack: string[];
  summary: { en: string; id: string };
  repoUrl?: string;
  liveUrl?: string;
  mirrorUrl?: string;
  featuredUrl: string;
  cover: {
    seed: number;
    colors: [string, string, string];
    alt: { en: string; id: string };
    diagramLabel: string;
  };
  body: {
    context: { en: string; id: string };
    idea: { en: string; id: string };
    craft: {
      title: { en: string; id: string };
      detail: { en: string; id: string };
      module: string;
    }[];
    outcome: { en: string; id: string };
  };
};

export const site = {
  handle: 'xNotArka',
  realName: 'Rafa Dito Saksono',
  org: 'Xoira Labs',
  role: {
    en: 'Full-Stack Developer, Photographer & Video Editor',
    id: 'Developer Full-Stack, Fotografer & Editor Video',
  },
  location: 'Kendal, Central Java, Indonesia',
  timezone: 'Asia/Jakarta',
  utcLabel: 'UTC+7',
  url: 'https://xnotarka.web.id',
  email: 'rafadito438@gmail.com',
  emailPlaceholder: false,
  description: {
    en: 'Personal portfolio of Rafa Dito Saksono (@xNotArka, Xoira Labs) in Kendal, Central Java: web & automation engineering, photography, videography, and video editing.',
    id: 'Portofolio pribadi Rafa Dito Saksono (@xNotArka, Xoira Labs) dari Kendal, Jawa Tengah: pengembangan web & otomasi, fotografi, videografi, serta editing video.',
  },
  githubSnapshot: {
    username: 'xNotArka',
    publicRepos: 11,
    stars: 2,
    followers: 3,
    flagshipVersion: 'v0.4.0',
    joined: 'Oct 2021',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/xNotArka', note: '@xNotArka' },
    { label: 'npm', href: 'https://www.npmjs.com/~rapaaadito', note: '~rapaaadito' },
    {
      label: 'Leaves-Guardian Docs',
      href: 'https://leavesguardian.enginelabs.my.id/',
      note: 'VitePress',
    },
    { label: 'Trakteer', href: 'https://trakteer.id/xNotArka/gift', note: 'Support' },
    { label: 'SociaBuzz', href: 'https://sociabuzz.com/xnotarka', note: 'Support' },
    { label: 'Tako', href: 'https://tako.id/xNotArka', note: 'Support' },
  ],
  glPalette: ['#090C0B', '#14533D', '#3FB950'] as [string, string, string],
  stackDomains: [
    {
      index: '01',
      title: { en: 'Web & Full-Stack', id: 'Web & Full-Stack' },
      summary: {
        en: 'Server-rendered interfaces, typed frontends, and full-stack web applications.',
        id: 'Antarmuka web modern, frontend bertipe ketat, dan aplikasi full-stack.',
      },
      items: ['Next.js', 'React', 'TypeScript', 'Laravel', 'PHP', 'Vite', 'HTML / CSS'],
    },
    {
      index: '02',
      title: { en: 'Systems & Automation', id: 'Sistem & Otomasi' },
      summary: {
        en: 'Fault-tolerant sockets, egress queuing, desktop binaries, and SQLite persistence.',
        id: 'Koneksi socket tangguh, antrean trafik, aplikasi desktop, dan basis data SQLite.',
      },
      items: ['Node.js', 'Express', 'Prisma', 'Baileys ESM', 'Rust', 'Tauri', 'SQLite'],
    },
    {
      index: '03',
      title: { en: 'Photography & Color', id: 'Fotografi & Warna' },
      summary: {
        en: 'Street, travel, and event photography focused on natural framing and Lightroom color tone.',
        id: 'Fotografi jalanan, perjalanan, dan acara dengan penekanan komposisi alami serta tone Lightroom.',
      },
      items: ['Canon EOS R50', 'RF-S 18-45mm', 'Adobe Lightroom', 'Street & Portrait', 'EXIF Workflow'],
    },
    {
      index: '04',
      title: { en: 'Videography & Editing', id: 'Videografi & Editing' },
      summary: {
        en: 'Event coverage, vertical promo reels, pacing cuts, color grading, and kinetic captions.',
        id: 'Liputan acara, reel promosi vertikal, ritme pemotongan, color grading, dan takarir kinetik.',
      },
      items: ['Adobe Premiere Pro', 'Event Coverage', 'Short-Form 9:16', 'Color Grading', '50/60fps Cut'],
    },
  ],
  timeline: [
    {
      year: '2021',
      title: { en: 'GitHub Origin & Early Scripts', id: 'Awal di GitHub & Skrip Dasar' },
      detail: {
        en: 'Registered @xNotArka in October 2021 and began shipping foundational web layouts.',
        id: 'Mendaftarkan akun @xNotArka pada Oktober 2021 dan mulai membangun tata letak web dasar.',
      },
    },
    {
      year: '2022',
      title: { en: 'Static Interface Studies', id: 'Studi Antarmuka Web Statis' },
      detail: {
        en: 'Explored responsive HTML and CSS structure across early static web experiments.',
        id: 'Mendalami struktur HTML dan CSS responsif melalui berbagai eksperimen web statis awal.',
      },
    },
    {
      year: '2025 - 2026',
      title: { en: 'Full-Stack, Desktop & Visual Media', id: 'Full-Stack, Desktop & Media Visual' },
      detail: {
        en: 'Expanded across Next.js, Laravel, Rust/Tauri, Express/Prisma alongside photography, event coverage, and video editing.',
        id: 'Mengembangkan kemampuan di Next.js, Laravel, Rust/Tauri, Express/Prisma sekaligus aktif memproduksi karya fotografi dan editing video.',
      },
    },
    {
      year: '2026',
      title: { en: 'Xoira Labs & Multi-Disciplinary Portfolio', id: 'Xoira Labs & Portofolio Lintas Disiplin' },
      detail: {
        en: 'Shipped Leaves-Guardian ESM runtime, bilingual VitePress docs, event documentaries, and curated visual stories.',
        id: 'Merilis runtime Leaves-Guardian ESM, dokumentasi VitePress bilingual, liputan acara, serta kurasi karya visual.',
      },
    },
  ],
};

export const projects: Project[] = [
  {
    slug: 'leaves-guardian',
    index: '01',
    title: 'Leaves-Guardian',
    discipline: {
      en: 'WhatsApp Bot Runtime & ESM Infrastructure',
      id: 'Infrastruktur Runtime Bot WhatsApp ESM',
    },
    year: '2026',
    version: 'v0.4.0',
    stack: ['Node.js ESM', 'Baileys v7', 'SQLite', 'node --test', '@napi-rs/canvas'],
    summary: {
      en: 'Modular Baileys v7 wrapper enforcing deterministic reconnects, L1/L2 memory safety, rate queues, and 12 interactive message builders.',
      id: 'Wrapper Baileys v7 modular dengan pemulihan koneksi deterministik, memori L1/L2 anti-OOM, antrean trafik, dan 12 builder pesan interaktif.',
    },
    repoUrl: 'https://github.com/xNotArka/Leaves-Guardian',
    liveUrl: 'https://leavesguardian.enginelabs.my.id/',
    featuredUrl: 'https://leavesguardian.enginelabs.my.id/',
    cover: {
      seed: 1.8,
      colors: ['#090C0B', '#14533D', '#3FB950'],
      alt: {
        en: 'Architectural topology diagram illustrating Leaves-Guardian connection, traffic queue, memory store, and sanitizer subsystems',
        id: 'Diagram topologi arsitektur subsistem koneksi, antrean trafik, penyimpanan memori, dan penyaring log Leaves-Guardian',
      },
      diagramLabel: 'ConnectionManager -> TrafficController -> MessageStore',
    },
    body: {
      context: {
        en: 'Long-running WhatsApp bots built directly on raw sockets suffer from three recurring failures: blind reconnect loops after 401/403 unlinks, unbounded in-memory message stores causing OOM crashes, and bursty outbound sends triggering platform rate limits.',
        id: 'Bot WhatsApp yang berjalan 24/7 di atas socket mentah sering terhenti akibat loop reconnect berulang setelah error 401/403, kebocoran RAM dari store pesan tak terbatas, dan lonjakan pengiriman pesan yang memicu pembatasan laju.',
      },
      idea: {
        en: 'Leaves-Guardian separates socket open from operational readiness (OPEN vs READY) and isolates reliability concerns into explicit subsystems: deterministic exponential backoff with jitter, tiered RAM-to-disk caching, and prioritized egress queuing.',
        id: 'Leaves-Guardian memisahkan status socket terbuka dari kesiapan operasional (OPEN vs READY) serta memecah keandalan ke subsistem terpisah: backoff eksponensial dengan jitter, cache bertingkat RAM-ke-disk, dan antrean keluar berprioritas.',
      },
      craft: [
        {
          title: { en: 'Session Auto-Purge & 8-Char Pairing', id: 'Pembersihan Sesi & Pairing 8 Karakter' },
          detail: {
            en: 'Detects 401/403 disconnects across Boom payloads, purges stale credentials safely on Windows/Linux lock states, and supports custom 8-character pairing codes.',
            id: 'Mendeteksi pemutusan 401/403, membersihkan file sesi usang secara aman dari kunci file Windows/Linux, serta mendukung kode pairing kustom 8 karakter.',
          },
          module: 'main/recovery/SessionRecovery.js',
        },
        {
          title: { en: 'Tiered L1/L2 Store & MemoryGuard', id: 'Penyimpanan Bertingkat L1/L2 & MemoryGuard' },
          detail: {
            en: 'Combines an LRU RAM hot cache (default 100 entries) with async cold storage and SQLite auth state so E2EE retries succeed without heap bloat.',
            id: 'Menggabungkan cache LRU ringan di RAM dengan penyimpanan disk asinkron dan auth SQLite agar retry E2EE tetap berhasil tanpa lonjakan memori.',
          },
          module: 'main/store/MessageStore.js + main/sqlite/useSQLiteAuthState.js',
        },
        {
          title: { en: 'TrafficController & Privacy Terminal', id: 'Kontrol Trafik & Sensor Privasi Terminal' },
          detail: {
            en: 'Dispatches HIGH/NORMAL/LOW priority queues with hysteresis backpressure while masking sensitive phone digits in console logs.',
            id: 'Mengatur antrean prioritas HIGH/NORMAL/LOW dengan kendali backpressure sekaligus menyamarkan nomor telepon sensitif di log terminal.',
          },
          module: 'main/traffic/TrafficController.js + main/terminal/PresentationSanitizer.js',
        },
        {
          title: { en: 'FakeSocket Automated Verification', id: 'Pengujian Otomatis dengan FakeSocket' },
          detail: {
            en: 'Verifies reconnect backoff, payload unwrapping, and PII scrubbing via built-in node --test suites without requiring a live phone connection.',
            id: 'Menguji siklus backoff, normalisasi payload, dan sensor privasi melalui node --test tanpa ketergantungan koneksi ponsel langsung.',
          },
          module: 'tests/absorbed-features.test.js',
        },
      ],
      outcome: {
        en: 'Published as open-source ESM package (v0.4.0) on GitHub with 12+ fluent builders (List, Carousel, Canvas HTML5 mini-app, Poll, StickerPack) and an accompanying bilingual documentation portal.',
        id: 'Dirilis sebagai pustaka ESM sumber terbuka (v0.4.0) di GitHub lengkap dengan 12+ builder pesan interaktif (List, Carousel, mini-app HTML5 Canvas, Poll, StickerPack) serta portal dokumentasi bilingual.',
      },
    },
  },
  {
    slug: 'leaves-guardian-docs',
    index: '02',
    title: 'Leaves-Guardian Docs',
    discipline: {
      en: 'Bilingual Documentation Portal & SVG Architecture',
      id: 'Portal Dokumentasi Bilingual & Diagram SVG',
    },
    year: '2026',
    version: 'v0.4.0',
    stack: ['VitePress', 'Vue 3', 'Custom SVG Motion', 'Vercel'],
    summary: {
      en: 'English and Bahasa Indonesia developer reference built with VitePress, featuring hand-authored SVG diagrams explaining runtime subsystems.',
      id: 'Referensi pengembang dalam bahasa Inggris dan Indonesia berbasis VitePress, dilengkapi diagram SVG animasi untuk setiap subsistem runtime.',
    },
    repoUrl: 'https://github.com/xNotArka/Leaves-Guardian-libs',
    liveUrl: 'https://leavesguardian.enginelabs.my.id/',
    mirrorUrl: 'https://leaves-guardian-lib.vercel.app',
    featuredUrl: 'https://github.com/xNotArka/Leaves-Guardian-libs',
    cover: {
      seed: 3.4,
      colors: ['#090C0B', '#113A2C', '#5CE07B'],
      alt: {
        en: 'Architecture schematic showing parallel English and Indonesian VitePress guides with custom subsystem SVG diagrams',
        id: 'Skema arsitektur panduan VitePress bilingual Inggris dan Indonesia lengkap dengan diagram SVG subsistem',
      },
      diagramLabel: 'VitePress /en + /id -> SVG Subsystem Guides',
    },
    body: {
      context: {
        en: 'An infrastructure library with 50+ exported classes, state constants, and builder chains fails new adopters if documentation only covers a basic ping-pong snippet.',
        id: 'Pustaka infrastruktur dengan puluhan kelas dan konstanta status sulit diadopsi jika dokumentasinya hanya berhenti pada contoh ping-pong dasar.',
      },
      idea: {
        en: 'Built a parallel English (/en/) and Indonesian (/id/) documentation system in VitePress pairing complete API contracts with custom 64x64 animated SVG icons for Reliability, Messaging, Traffic, and Privacy.',
        id: 'Membangun portal dokumentasi paralel berbahasa Inggris (/en/) dan Indonesia (/id/) di VitePress yang memadukan kontrak API lengkap dengan ikon SVG kustom untuk keandalan, pesan, trafik, dan privasi.',
      },
      craft: [
        {
          title: { en: 'Parallel EN / ID Guides', id: 'Panduan Paralel EN / ID' },
          detail: {
            en: 'Maintains synchronized quickstarts, subsystem architecture notes, and message builder recipes across both languages.',
            id: 'Menyediakan panduan cepat, penjelasan arsitektur subsistem, dan resep builder pesan yang selaras dalam dua bahasa.',
          },
          module: 'docs/en/ + docs/id/',
        },
        {
          title: { en: 'Hand-Crafted Subsystem SVGs', id: 'Ikon SVG Subsistem Kustom' },
          detail: {
            en: 'Authored dedicated vector schematics for shield heartbeat pulses, sliding traffic packets, and terminal privacy redaction.',
            id: 'Merancang skema vektor khusus untuk detak jantung koneksi, aliran paket trafik, dan perisai privasi terminal.',
          },
          module: 'docs/index.md',
        },
      ],
      outcome: {
        en: 'Deployed live at leavesguardian.enginelabs.my.id and leaves-guardian-lib.vercel.app as the primary reference for Indonesian and international developers.',
        id: 'Berjalan aktif di leavesguardian.enginelabs.my.id dan mirror leaves-guardian-lib.vercel.app sebagai rujukan utama pengembang Indonesia maupun internasional.',
      },
    },
  },
];

export const copy = {
  en: {
    skip: 'Skip to content',
    navWork: 'Work',
    navStudio: 'Studio',
    navAbout: 'About',
    navContact: 'Contact',
    menuOpen: 'Menu',
    menuClose: 'Close',
    heroTitleLine1: 'Code & visuals',
    heroTitleLine2: 'built to',
    heroTitleAccent: 'endure.',
    heroIntro:
      'Rafa Dito Saksono (@xNotArka, Xoira Labs): building web applications and automation systems alongside photography, videography, and video editing from Kendal, Central Java.',
    heroCtaPrimary: 'Explore portfolio',
    heroCtaSecondary: 'Profile & gear',
    telemetryStatus: 'Signal status',
    telemetryReady: 'READY · UTC+7',
    telemetryOrigin: 'Kendal, Central Java',
    telemetryLocationFull: 'Kendal, Central Java, Indonesia',
    telemetryCodeLabel: 'Code Systems',
    telemetryPhotosLabel: 'Photographs',
    telemetryReelsLabel: 'Video Reels',
    telemetryOperatorRole: 'Creator & Engineer · Xoira Labs',
    telemetryHeartbeat: 'CODE · PHOTOGRAPHY · VIDEO EDITING',
    workEyebrow: 'Selected Works',
    workHeading: 'Engineering systems, photography & video reels.',
    workHint: 'Filter by discipline or inspect individual case studies, EXIF details, and edits.',
    workSignalLabLink: 'Open Leaves-Guardian Case Study & Signal Lab',
    filterAll: 'All Works',
    filterCode: 'Code',
    filterPhoto: 'Photography',
    filterVideo: 'Video & Editing',
    studioEyebrow: 'Visual & Media Desk',
    studioHeading: 'Through the lens and editing timeline.',
    studioLead:
      'Selected photographs and video edits captured across street sessions, travel, and live events.',
    studioPhotoTitle: 'Photography & EXIF Archive',
    studioVideoTitle: 'Videography & Editing Reels',
    exifCamera: 'Camera',
    exifLens: 'Lens',
    exifSettings: 'Exposure',
    exifDate: 'Captured',
    exifLocation: 'Location',
    lightboxClose: 'Close preview',
    lightboxPrev: 'Previous',
    lightboxNext: 'Next',
    lightboxOpenHint: 'Inspect EXIF',
    labEyebrow: 'Interactive Architecture Lab',
    labHeading: 'Test the state machines behind Leaves-Guardian.',
    labLead:
      'Leaves-Guardian separates socket open from operational readiness, backs off with jitter on drops, and bounds RAM with tiered L1/L2 storage. Trigger each real scenario below.',
    labBtnHandshake: '01 · Simulate 401 Purge & Re-Pair',
    labBtnBackoff: '02 · Fire 503 Drop + Rate Burst',
    labBtnMemory: '03 · Stress L1 RAM -> L2 Cold Disk',
    labReset: 'Reset relay',
    labOperatorLabel: 'Mascot Operator',
    manifestoText:
      'From engineering dependable web systems to framing moments through a lens and shaping rhythm in the edit, every piece here is built with care for detail.',
    stackHeading: 'Disciplines & creative domains',
    footerLead: 'Open for web engineering, automation, photography, and video editing collaborations.',
    footerOpenGithub: 'Open GitHub profile',
    footerSendEmail: 'Email Rafa Dito',
    footerCopyEmail: 'Copy email',
    footerDirectNote: 'Direct contact: rafadito438@gmail.com',
    footerChannelsTitle: 'Channels',
    footerTelemetryTitle: 'Telemetry',
    footerOriginLabel: 'Origin',
    footerLocalTimeLabel: 'Local time',
    footerStudioLabel: 'Studio',
    footerEmailLabel: 'Email',
    footerBackTop: 'Back to top',
    caseBack: 'All works',
    caseContext: 'Context',
    caseIdea: 'Architecture Decision',
    caseCraft: 'Subsystem Craft',
    caseOutcome: 'Outcome',
    caseNext: 'Next system',
    caseRepoBtn: 'Open repository',
    caseDocsBtn: 'Open live docs',
    caseMirrorBtn: 'Open Vercel mirror',
    caseMetaDiscipline: 'Discipline',
    caseMetaRelease: 'Release',
    caseMetaYear: 'Year',
    caseMetaStack: 'Stack',
    aboutEyebrow: 'Profile, Gear & Mascot',
    aboutHeading: 'Developer and visual creator across code, lens, and timeline.',
    aboutBio1:
      'Operating as @xNotArka at Xoira Labs from Kendal, Central Java, I pair software development with photography, videography, and video editing.',
    aboutBio2:
      'On the engineering side I build web applications and automation runtimes like Leaves-Guardian; on the visual side I shoot travel and event scenes and cut promotional and documentary reels.',
    aboutPortraitCap: 'Mascot Operator · 06°55\'S 110°12\'E · UTC+7',
    aboutBannerEyebrow: 'Xoira Labs · Multi-Disciplinary Portfolio',
    aboutBannerTitle: 'Rafa Dito Saksono · @xNotArka',
    aboutBannerSummary: 'Clean high-resolution mascot banner uniting software architecture, photography, and video editing in one workspace.',
    aboutFactName: 'Name / Handle',
    aboutFactStudio: 'Studio',
    aboutFactLocation: 'Location',
    aboutFactGear: 'Primary Gear',
    aboutFactGearVal: 'Canon EOS R50 · Premiere Pro · Node.js',
    aboutFactEmail: 'Direct Email',
    aboutFactJoined: 'GitHub Member',
    aboutFactJoinedVal: 'Since Oct 2021',
    aboutFactStats: 'Portfolio Scope',
    aboutFactStatsVal: '2 Code · 5 Photos · 2 Video Reels',
    aboutTimelineTitle: 'Milestones (2021 to 2026)',
    aboutSupportTitle: 'Support & Channels',
    notFoundTitle: 'Handshake Timeout',
    notFoundText: 'This route is not registered in the xNotArka relay table.',
    notFoundCta: 'Return to index',
  },
  id: {
    skip: 'Langsung ke konten',
    navWork: 'Karya',
    navStudio: 'Studio',
    navAbout: 'Tentang',
    navContact: 'Kontak',
    menuOpen: 'Menu',
    menuClose: 'Tutup',
    heroTitleLine1: 'Kode & visual',
    heroTitleLine2: 'yang',
    heroTitleAccent: 'tahan uji.',
    heroIntro:
      'Rafa Dito Saksono (@xNotArka, Xoira Labs): membangun aplikasi web dan sistem otomasi, sekaligus berkarya di bidang fotografi, videografi, dan editing video dari Kendal, Jawa Tengah.',
    heroCtaPrimary: 'Jelajahi portofolio',
    heroCtaSecondary: 'Profil & perlengkapan',
    telemetryStatus: 'Status sinyal',
    telemetryReady: 'SIAP · UTC+7',
    telemetryOrigin: 'Kendal, Jawa Tengah',
    telemetryLocationFull: 'Kendal, Jawa Tengah, Indonesia',
    telemetryCodeLabel: 'Sistem Kode',
    telemetryPhotosLabel: 'Karya Foto',
    telemetryReelsLabel: 'Reel Video',
    telemetryOperatorRole: 'Kreator & Engineer · Xoira Labs',
    telemetryHeartbeat: 'KODE · FOTOGRAFI · EDITING VIDEO',
    workEyebrow: 'Karya Pilihan',
    workHeading: 'Sistem rekayasa, fotografi & reel video.',
    workHint: 'Saring berdasarkan bidang atau tinjau studi kasus, data EXIF, dan hasil editingnya.',
    workSignalLabLink: 'Buka Studi Kasus & Signal Lab Leaves-Guardian',
    filterAll: 'Semua Karya',
    filterCode: 'Kode',
    filterPhoto: 'Fotografi',
    filterVideo: 'Videografi & Editing',
    studioEyebrow: 'Ruang Visual & Media',
    studioHeading: 'Lewat bidikan lensa dan lini masa editing.',
    studioLead:
      'Pilihan karya foto dan video dari sesi jalanan, perjalanan, hingga liputan acara.',
    studioPhotoTitle: 'Arsip Fotografi & EXIF',
    studioVideoTitle: 'Reel Videografi & Editing',
    exifCamera: 'Kamera',
    exifLens: 'Lensa',
    exifSettings: 'Eksposur',
    exifDate: 'Tanggal',
    exifLocation: 'Lokasi',
    lightboxClose: 'Tutup pratinjau',
    lightboxPrev: 'Sebelumnya',
    lightboxNext: 'Berikutnya',
    lightboxOpenHint: 'Lihat EXIF',
    labEyebrow: 'Lab Arsitektur Interaktif',
    labHeading: 'Uji langsung state machine di balik Leaves-Guardian.',
    labLead:
      'Leaves-Guardian memisahkan status socket terbuka dari kesiapan operasional, mengatur backoff ber-jitter saat putus, dan menjaga RAM lewat penyimpanan L1/L2. Picu skenario nyata di bawah.',
    labBtnHandshake: '01 · Simulasi Purge 401 & Pairing Ulang',
    labBtnBackoff: '02 · Putus 503 + Lonjakan Antrean',
    labBtnMemory: '03 · Beban RAM L1 -> Disk Dingin L2',
    labReset: 'Atur ulang relay',
    labOperatorLabel: 'Operator Mascot',
    manifestoText:
      'Dari merancang sistem web yang andal hingga memotret momen dan menyusun alur cerita lewat video, setiap karya di sini dikerjakan dengan perhatian penuh pada detail.',
    stackHeading: 'Bidang keahlian & ranah kreatif',
    footerLead: 'Terbuka untuk kolaborasi pengembangan web, otomasi, fotografi, serta editing video.',
    footerOpenGithub: 'Buka profil GitHub',
    footerSendEmail: 'Kirim Email',
    footerCopyEmail: 'Salin email',
    footerDirectNote: 'Kontak langsung: rafadito438@gmail.com',
    footerChannelsTitle: 'Kanal',
    footerTelemetryTitle: 'Telemetri',
    footerOriginLabel: 'Asal',
    footerLocalTimeLabel: 'Waktu lokal',
    footerStudioLabel: 'Studio',
    footerEmailLabel: 'Email',
    footerBackTop: 'Kembali ke atas',
    caseBack: 'Semua karya',
    caseContext: 'Latar Masalah',
    caseIdea: 'Keputusan Arsitektur',
    caseCraft: 'Detail Subsistem',
    caseOutcome: 'Hasil Rilis',
    caseNext: 'Proyek berikutnya',
    caseRepoBtn: 'Buka repositori',
    caseDocsBtn: 'Buka dokumentasi',
    caseMirrorBtn: 'Buka mirror Vercel',
    caseMetaDiscipline: 'Bidang',
    caseMetaRelease: 'Rilis',
    caseMetaYear: 'Tahun',
    caseMetaStack: 'Teknologi',
    aboutEyebrow: 'Profil, Perangkat & Mascot',
    aboutHeading: 'Pengembang dan kreator visual di ranah kode, lensa, dan editing.',
    aboutBio1:
      'Berkarya dengan nama @xNotArka di Xoira Labs dari Kendal, Jawa Tengah, saya memadukan pengembangan perangkat lunak dengan fotografi, videografi, dan editing video.',
    aboutBio2:
      'Di sisi rekayasa saya membangun aplikasi web serta runtime otomasi seperti Leaves-Guardian; di sisi visual saya memotret berbagai momen perjalanan, acara, dan merangkai video promosi maupun dokumentasi.',
    aboutPortraitCap: 'Operator Mascot · 06°55\'S 110°12\'E · UTC+7',
    aboutBannerEyebrow: 'Xoira Labs · Portofolio Lintas Disiplin',
    aboutBannerTitle: 'Rafa Dito Saksono · @xNotArka',
    aboutBannerSummary: 'Banner mascot resolusi tinggi bebas teks raster yang menyatukan rekayasa perangkat lunak, fotografi, dan editing video.',
    aboutFactName: 'Nama / Handle',
    aboutFactStudio: 'Studio',
    aboutFactLocation: 'Lokasi',
    aboutFactGear: 'Perangkat Utama',
    aboutFactGearVal: 'Canon EOS R50 · Premiere Pro · Node.js',
    aboutFactEmail: 'Email Langsung',
    aboutFactJoined: 'Anggota GitHub',
    aboutFactJoinedVal: 'Sejak Okt 2021',
    aboutFactStats: 'Cakupan Karya',
    aboutFactStatsVal: '2 Kode · 5 Foto · 2 Reel Video',
    aboutTimelineTitle: 'Jejak Langkah (2021 hingga 2026)',
    aboutSupportTitle: 'Dukungan & Tautan',
    notFoundTitle: 'Rute Tidak Terdaftar',
    notFoundText: 'Alamat halaman ini tidak ditemukan pada tabel relay xNotArka.',
    notFoundCta: 'Kembali ke beranda',
  },
} as const;
