export type ProjectCategory = "game" | "system" | "3d" | "vrar";

export interface ProjectLink {
  label: string;
  url: string;
  isPrimary?: boolean;
}

export interface ProjectVideo {
  src: string;
  poster?: string;
  label?: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  badge?: string;
  role?: string;
  engine?: string;
  status?: string;
  tags: string[];
  summary: string;
  description: string;
  features: string[];
  thumbnail: string;
  images: string[];
  video: string | null;
  videos?: ProjectVideo[];
  links: ProjectLink[];
  featured: boolean;
  isNew?: boolean;
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: "gamepad" | "xr" | "cube" | "code";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  date: string;
  title: string;
  company: string;
  bullets?: string[];
  description?: string;
  projectBox?: {
    badge: string;
    title: string;
    description: string;
    linkLabel: string;
    linkUrl: string;
  };
}

export const PROFILE = {
  name: "Yassir ESSABAHY",
  monogram: "YE",
  role: "Solo Game Developer — Unity / C# / Blender / AR",
  location: "Meknes, Morocco · Remote",
  email: "moroccoyassir@gmail.com",
  phone: "+212 6 44 87 17 90",
  cvUrl: "/assets/Yassir_ESSABAHY_CV.pdf",
  avatar: "/assets/profile.jpg",
  availability:
    "Open to game development roles, XR/AR prototyping, freelance systems programming, and 3D asset modeling worldwide.",
  bio: [
    "Hi, I'm Yassir ESSABAHY, a solo game developer and 3D technical artist from Morocco with over 2 years of dedicated development experience in Unity, C#, Blender, and AR Foundation.",
    "I specialize in crafting atmospheric psychological experiences, tactile gameplay systems, and interactive 3D/AR showcases. Currently developing As A Kid: Barzakh (the sequel to my 6,000+ download itch.io title) while sharing technical breakdowns with 27,000+ creators on Instagram (@thats_yessir).",
  ],
  socials: {
    linkedin: "https://www.linkedin.com/in/yessir001/",
    instagram: "https://www.instagram.com/thats_yessir",
    itch: "https://yassir001.itch.io/",
    github: "https://github.com/Yassir-Essabbahy",
  },
} as const;

export const HIGHLIGHTS: HighlightMetric[] = [
  {
    value: "10+",
    label: "Games Shipped",
    detail: "UE5 & Unity psychological horror, co-op Roblox, WebGL, and mobile arcades.",
  },
  {
    value: "6,000+",
    label: "itch.io Downloads",
    detail: "For the Moroccan household horror title As A Kid.",
  },
  {
    value: "27K",
    label: "Devlog Community",
    detail: "Creators following solo production workflows on @thats_yessir.",
  },
  {
    value: "Unity 6",
    label: "AR & Systems",
    detail: "URP shaders, AR Foundation, spatial UI, and C# architecture.",
  },
];

export const PROJECTS: Project[] = [
  // ==========================================================================
  // NEW VIDEO SHOWCASES (2026)
  // ==========================================================================
  {
    id: "system-vanta-sona",
    title: "Vanta Sona — Rhythm Combat Mechanic",
    category: "system",
    year: "2026",
    role: "Gameplay & UI Programmer",
    engine: "Unity · C#",
    status: "Playable Prototype",
    tags: ["Unity", "C#", "Rhythm System", "Stylized UI"],
    summary:
      "Persona-inspired 4-lane rhythm mechanic with timing windows, combo streaks, tug-of-war clash gauge, and beat-synced video.",
    description:
      "A stylized 4-lane rhythm gameplay system inspired by Persona's comic-ink UI aesthetic. Features color-coded directional chevron notes dropping down a skewed high-contrast highway, precision timing judgment windows (Perfect, Good, Miss), escalating combo streaks with animated Combo Break feedback, a dynamic player-vs-rival momentum clash gauge, and synchronized music video playback.",
    features: [
      "4-lane directional note highway with stylized Persona-inspired comic-ink UI & receptor highlights",
      "Real-time hit accuracy judgment windows (PERFECT, GOOD, MISS) with animated COMBO BREAK states",
      "Dynamic combo multiplier counter with visual intensity scaling on high streaks",
      "Player-vs-rival tug-of-war momentum bar synchronized with live music video playback",
    ],
    thumbnail: "/assets/video-thumbs/vanta-sona.png",
    images: [
      "/assets/systems/vanta-sona-2.jpg",
      "/assets/systems/vanta-sona-1.jpg",
      "/assets/systems/vanta-sona-3.jpg",
    ],
    video: "/assets/systems/VantaSona.mp4",
    links: [
      {
        label: "Watch Devlog on Instagram",
        url: "https://www.instagram.com/thats_yessir",
        isPrimary: false,
      },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "ar-car-showroom",
    title: "AR Car Showroom",
    category: "vrar",
    year: "2026",
    role: "XR & Technical Artist",
    engine: "Unity 6 URP · AR Foundation",
    status: "Interactive AR Demo",
    tags: ["Unity 6 URP", "AR Foundation", "XR Interaction Toolkit", "PBR Shaders"],
    summary:
      "Interactive Unity 6 URP automotive AR showroom with real-time PBR clearcoat swatches, kinematics, and Xenon lighting.",
    description:
      "An interactive automotive showcase built in Unity 6 Universal Render Pipeline (URP) powered by AR Foundation and XR Interaction Toolkit. Inspect a full-scale VW Golf GTI with precision door and tailgate articulation, toggle 6000K Xenon headlights and dynamic amber hazard flashers, and swap multi-pigment automotive clearcoat finishes in real time.",
    features: [
      "6000K Xenon headlights and dynamic amber hazard flasher lighting system",
      "Interactive vehicle kinematics with precision doors and tailgate articulation + audio cues",
      "Real-time multi-pigment PBR automotive clearcoat customizer with instant live swatches",
      "Powered by Unity 6 URP, AR Foundation, and XR Interaction Toolkit",
    ],
    thumbnail: "/assets/video-thumbs/ar-car-showroom.png",
    images: [
      "/assets/vrar/ar-showroom-1.jpg",
      "/assets/vrar/ar-showroom-2.jpg",
      "/assets/vrar/ar-showroom-3.jpg",
      "/assets/vrar/ar-showroom-4.jpg",
    ],
    video: "/assets/vrar/AR_Car_Showroom.mp4",
    links: [
      {
        label: "Watch Devlog on Instagram",
        url: "https://www.instagram.com/thats_yessir",
        isPrimary: false,
      },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "system-spatial-inventory",
    title: "3D Spatial Chest Inventory",
    category: "system",
    year: "2026",
    role: "Gameplay Systems Programmer",
    engine: "Unity 6 · C# Physics",
    status: "Tech Prototype",
    tags: ["Unity 6", "C#", "Spatial UI", "Physics"],
    summary:
      "Diegetic 3D chest inventory system with [E] raycast pickup, 5x3 slot grid, drag-and-drop, and world physics.",
    description:
      "A tactile, diegetic 3D inventory prototype engineered in Unity 6. Players pick up world objects via [E] raycast targeting, press [Tab] to open a physical 3D wooden chest with a 5x3 interactive slot grid, rearrange items with live slot highlight feedback, or drag items directly out of the chest into the world with full rigidbody stacking physics.",
    features: [
      "Contextual [E] raycast world item pickup and [Tab] animated 3D chest toggle",
      "Diegetic 5x3 spatial grid with live yellow slot hover & placement feedback",
      "Smooth mouse drag-and-drop rearrangement inside the 3D chest container",
      "Drag-out world drop supporting real-time rigidbody physics and object stacking",
    ],
    thumbnail: "/assets/video-thumbs/spatial-chest-inventory.png",
    images: [
      "/assets/systems/inventory-1.jpg",
      "/assets/systems/inventory-2.jpg",
      "/assets/systems/inventory-3.jpg",
    ],
    video: "/assets/systems/InventoryLinkedin.mp4",
    links: [
      {
        label: "Watch Devlog on Instagram",
        url: "https://www.instagram.com/thats_yessir",
        isPrimary: false,
      },
    ],
    featured: true,
    isNew: true,
  },

  // ==========================================================================
  // GAMES
  // ==========================================================================
  {
    id: "unholy-fog",
    title: "Unholy Fog",
    category: "game",
    year: "12.2026",
    badge: "UE 5.9 · PSX",
    role: "Solo Dev — Blueprints, Shaders, AI",
    engine: "Unreal Engine 5.9 · Blueprints / Niagara",
    status: "Playable Prototype · itch.io & GitHub",
    tags: [
      "Unreal Engine 5.9",
      "Blueprints",
      "PSX Shader",
      "Niagara VFX",
      "Behavior Trees",
      "Survival Horror",
    ],
    summary:
      "PSX-era third-person psychological horror survival prototype in Unreal Engine 5.9 with Cold Moss fog shaders, escalating waves, and a 4× Fog Giant boss.",
    description:
      "A PSX-era third-person psychological horror survival prototype built in Unreal Engine 5.9, inspired by Silent Hill (1999). Trapped on a fog-choked forest highway (L_FogRoad) under drifting Niagara ash, you must hold your ground against relentless silhouettes emerging from the mist—armed with a pistol, a toggleable weapon-mounted flashlight, and your nerves—as NavMesh-driven waves escalate every 5th wave into the towering 4× scale Fog Giant boss.",
    features: [
      "Custom M_PP_PSX post-process shader with retro pixelation, color quantization, Cold Moss fog grading, and Niagara falling ash & hit-blood VFX",
      "Enhanced Input pistol combat (fire, reload, sprint, flashlight toggle) with retargeted locomotion, muzzle flash, and recoil camera shake",
      "NavMesh wave spawner (BP_FogSpawner) scaling enemy pressure into the Wave 5/10/15 milestone boss — the 4× scale, 375 HP Fog Giant",
      "Clean UE 5.9 Blueprint architecture: decoupled BPC_Health & BPI_Damageable, Behavior Tree / Blackboard AI, child-class boss inheritance, and event-driven UMG HUD",
    ],
    thumbnail: "/assets/icons/unholy-fog.webp",
    images: [
      "/assets/unholy-fog/fog-giant-horde.jpg",
      "/assets/unholy-fog/fog-road-silhouette.jpg",
      "/assets/unholy-fog/fog-giant-godrays.jpg",
      "/assets/unholy-fog/flashlight-encounter.jpg",
      "/assets/unholy-fog/fog-giant-combat.jpg",
      "/assets/unholy-fog/forest-highway.jpg",
    ],
    video: "/assets/unholy-fog/UnholyFog_Gameplay.mp4",
    videos: [
      {
        src: "/assets/unholy-fog/UnholyFog_Gameplay.mp4",
        poster: "/assets/unholy-fog/fog-road-silhouette.jpg",
        label: "GAMEPLAY",
      },
      {
        src: "/assets/unholy-fog/UnholyFog_Giant.mp4",
        poster: "/assets/unholy-fog/fog-giant-horde.jpg",
        label: "GIANT BOSS",
      },
      {
        src: "/assets/unholy-fog/UnholyFog_ShortClip.mp4",
        poster: "/assets/unholy-fog/flashlight-encounter.jpg",
        label: "CLIP",
      },
    ],
    links: [
      {
        label: "Play on itch.io",
        url: "https://yassir001.itch.io/unholy-fog",
        isPrimary: true,
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/Yassir-Essabbahy/UnholyFog_UE5.9",
      },
      {
        label: "Watch Devlog on Instagram",
        url: "https://www.instagram.com/thats_yessir",
      },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "level-212",
    title: "Level 212",
    category: "game",
    year: "11.2026 - 12.2026",
    badge: "Roblox · Co-op",
    role: "Solo Dev — Luau, 3D, Design",
    engine: "Roblox Studio · Luau / Blender",
    status: "1–4P Co-op · Roblox",
    tags: ["Roblox Studio", "Luau", "Blender", "Co-op Horror", "Multiplayer"],
    summary:
      "1–4 player co-op Moroccan Backrooms survival horror with reserved match servers, Darija voice acting, and dual endings.",
    description:
      "A 1–4 player co-op psychological survival horror experience built in Roblox Studio (Luau & Blender) blending Backrooms Level 0 with authentic 1990s Moroccan culture. Parties gather in a nocturnal Moroccan Street Lobby, share an interactive Modern Salon story intro with a voiced grandfather (Jeddi), drive a Dacia to a locked 1994 Afia oil factory, and descend into Level 0 — pushing a physics-stabilized shopping cart, collecting 10 ingredients and 3 VHS cassettes, evading a sound-reactive Hunter and a dynamic Cart Thief, and unlocking two persistent endings.",
    features: [
      "1–4P co-op architecture with TeleportService private reserved servers, knockdown/revive, spectating, and synchronized party gates",
      "Multi-zone narrative progression: Moroccan Street Lobby, Modern Salon, Dacia night road trip, Dark Forest, 1994 Factory, and Backrooms Level 0",
      "Dual-entity AI (sound- & sight-reactive AfiaMan hunter + cart-raiding Thief) and gyro-stabilized physics shopping cart",
      "Full English & Moroccan Darija (RTL) localization with custom voiced Jeddi dialogue, custom Blender PSX props, DataStore endings, and live Robux Donation Plaza",
    ],
    thumbnail: "/assets/level212/thumb1-cart-chase.webp",
    images: [
      "/assets/level212/thumb1-cart-chase.webp",
      "/assets/level212/thumb2-cursed-tv.webp",
      "/assets/level212/thumb3-night-factory.webp",
      "/assets/level212/moroccan-street-lobby.jpg",
      "/assets/level212/moroccan-salon.jpg",
      "/assets/level212/tea-set-close.jpg",
      "/assets/level212/factory-yard.jpg",
      "/assets/level212/backrooms-level0.jpg",
    ],
    video: null,
    links: [
      {
        label: "Play on Roblox",
        url: "https://www.roblox.com/games/84024056446793",
        isPrimary: true,
      },
      {
        label: "Watch Devlog on Instagram",
        url: "https://www.instagram.com/thats_yessir",
      },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "barzakh",
    title: "As A Kid: Barzakh",
    category: "game",
    year: "09.2026 - Present",
    badge: "Under Dev",
    role: "Solo Dev — Code, 3D, Design",
    engine: "Unity 6 · C# / Blender",
    status: "In Development",
    tags: ["Unity 6", "C#", "Blender", "Psychological Horror"],
    summary:
      "Moroccan psychological horror limbo with Darija branching dialogue. Sequel to As A Kid.",
    description:
      "The next chapter in the psychological horror series, expanding upon the domestic world of As A Kid (+6,000 itch.io downloads). Barzakh plunges players into an eerie Moroccan limbo between reality and what lies beyond. Navigate familiar domestic rooms, liminal subway transit corridors, and dreamlike coastal shores while uncovering memories through interactive encounters with enigmatic souls.",
    features: [
      "Direct sequel and expansion to the acclaimed As A Kid universe",
      "Interactive branching dialogue system written and voiced in Moroccan Darija",
      "Evocative Moroccan settings: traditional salons, metro platforms, and coastlines",
      "Engineered in Unity 6 and Blender with custom low-poly art and lighting",
    ],
    thumbnail: "/assets/icons/as-a-kid-barzakh.png",
    images: [
      "/assets/barzakh/barzakh-1.png",
      "/assets/barzakh/barzakh-2.png",
      "/assets/barzakh/barzakh-3.png",
    ],
    video: null,
    links: [
      {
        label: "Play Original Demo on itch.io",
        url: "https://yassir001.itch.io/as-a-kid-demo",
        isPrimary: true,
      },
      {
        label: "Watch Devlog on Instagram",
        url: "https://www.instagram.com/thats_yessir",
      },
    ],
    featured: true,
  },
  {
    id: "finger-luck",
    title: "A Finger of Luck",
    category: "game",
    year: "08.2026 - 09.2026",
    badge: "Play in Browser",
    role: "Solo Dev — Code, 3D, Design",
    engine: "Unity · C# / WebGL",
    status: "Playable in Browser",
    tags: ["Unity", "C#", "WebGL", "Card Horror"],
    summary:
      "High-stakes Moroccan Blackjack horror where every loss costs a finger. Playable in browser.",
    description:
      "Trapped in a dimly lit backroom with a ruthless dealer, play Moroccan Blackjack to pay off your debt. Every lost hand or bust costs you a finger. With only five fingers to spare, you must outplay the dealer, settle your debt, and unlock the suitcase to earn your freedom.",
    features: [
      "Traditional 40-card Moroccan deck rules (1-7, Sota, Caballo, Rey)",
      "High-stakes penalty system with 5 fingers on the line",
      "Dynamic camera transitions, realistic card handling, and tense penalty beats",
      "Playable directly in desktop and mobile browsers via WebGL",
    ],
    thumbnail: "/assets/icons/finger-of-luck.png",
    images: [
      "/assets/finger/finger-1.png",
      "/assets/finger/finger-2.png",
      "/assets/finger/finger-3.png",
    ],
    video: null,
    links: [
      {
        label: "Play on itch.io",
        url: "https://yassir001.itch.io/a-finger-of-luck",
        isPrimary: true,
      },
    ],
    featured: true,
  },
  {
    id: "as-a-kid",
    title: "As A Kid",
    category: "game",
    year: "06.2026 - 08.2026",
    badge: "6K+ Downloads",
    role: "Solo Dev — Code, 3D, Narrative",
    engine: "Unity · C# / Blender",
    status: "6,000+ Downloads · itch.io",
    tags: ["Unity", "C#", "Blender", "Narrative Horror"],
    summary: "Psychological horror in a Moroccan household. +6,000 itch.io downloads.",
    description:
      "A short psychological horror game set inside a traditional Moroccan household — a world of familiar walls, locked doors, and things you were never supposed to hear. You play as a child navigating a night that feels wrong. Hide, listen, and piece together memories that linger in the dark.",
    features: [
      "Over 6,000 downloads and positive community acclaim on itch.io",
      "Authentic Moroccan atmosphere: architecture, soundscapes, and Darija dialogue",
      "Psychological narrative rooted in emotional isolation and memory",
      "Stylized low-poly art and handcrafted domestic 3D assets built in Blender",
    ],
    thumbnail: "/assets/icons/as-a-kid.png",
    images: [
      "/assets/AsAKid.png",
      "/assets/AsAKid/asakid-1.png",
      "/assets/AsAKid/asakid-2.png",
      "/assets/AsAKid/asakid-3.png",
      "/assets/AsAKid/asakid-4.png",
      "/assets/AsAKid/asakid-5.png",
      "/assets/AsAKid/asakid-6.png",
      "/assets/AsAKid/asakid-7.png",
    ],
    video: null,
    links: [
      {
        label: "Play on itch.io",
        url: "https://yassir001.itch.io/as-a-kid-demo",
        isPrimary: true,
      },
    ],
    featured: true,
  },
  {
    id: "recording-0217",
    title: "Recording 02:17",
    category: "game",
    year: "11.2025 - 01.2026",
    role: "Solo Dev — Level & Narrative Design",
    engine: "Unity · C#",
    status: "Shipped · itch.io",
    tags: ["Unity", "C#", "Level Design", "Horror Prototype"],
    summary:
      "Atmospheric investigation prototype exploring environmental storytelling and suspense.",
    description:
      "An investigative horror prototype set in an eerie, dim residential space. Players piece together events through careful inspection of environmental clues, audio logs, and hidden notes.",
    features: [
      "Suspenseful exploration built with atmospheric lighting and shadow contrast",
      "Interactive clue discovery, note reading, and trigger-based events",
      "Level design and environmental layout crafted for tension pacing",
      "Foundation prototype that established core mechanics for subsequent projects",
    ],
    thumbnail: "/assets/Recording.png",
    images: [
      "/assets/Recording.png",
      "/assets/recording/recording-1.png",
      "/assets/recording/recording-2.png",
      "/assets/recording/recording-3.png",
      "/assets/recording/recording-4.png",
      "/assets/recording/recording-5.png",
    ],
    video: null,
    links: [
      {
        label: "Play on itch.io",
        url: "https://yassir001.itch.io/recording-0217",
        isPrimary: true,
      },
    ],
    featured: false,
  },
  {
    id: "pharmacy-night-shift",
    title: "Pharmacy Night Shift",
    category: "game",
    year: "02.2026 - 04.2026",
    role: "Solo Dev — Code, 3D, UI",
    engine: "Unity 6 · C# / Blender",
    status: "Shipped · itch.io",
    tags: ["Unity 6", "C#", "Blender", "Simulation"],
    summary:
      "Late-night pharmacy simulation where routine customer service spirals into eerie tension.",
    description:
      "Work a lonely nocturnal shift at a quiet city pharmacy. Dispense prescriptions, manage medicine inventory, and attend to strange customers as subtle environmental events slowly mount into psychological unease.",
    features: [
      "Core interaction logic, prescription validation, and progression systems in C#",
      "Custom 3D medicine packaging, shelves, and checkout interior modeled in Blender",
      "Interactive register UI and prescription inspection system",
      "Dynamic atmospheric event triggers that escalate tension throughout the shift",
    ],
    thumbnail: "/assets/PharmacyNightShift.png",
    images: [
      "/assets/PharmacyNightShift.png",
      "/assets/pharmacy/pharmacy-1.png",
      "/assets/pharmacy/pharmacy-2.png",
      "/assets/pharmacy/pharmacy-3.png",
      "/assets/pharmacy/pharmacy-4.png",
      "/assets/pharmacy/pharmacy-5.png",
    ],
    video: null,
    links: [
      {
        label: "Play on itch.io",
        url: "https://yassir001.itch.io/pharmacy-night-shift",
        isPrimary: true,
      },
    ],
    featured: false,
  },
  {
    id: "dr-dance",
    title: "DrDance",
    category: "game",
    year: "01.2026 - 02.2026",
    role: "Solo Dev — Gameplay & Audio",
    engine: "Unity · Mobile",
    status: "Shipped · itch.io",
    tags: ["Unity", "C#", "Physics", "Mobile Arcade"],
    summary:
      "Rhythm-infused mobile arcade game with precision obstacle navigation and score tracking.",
    description:
      "An endless mobile arcade challenge inspired by classic one-touch mechanics with a musical twist. Navigate rhythm-timed obstacles with precision tap controls while competing against your personal high score.",
    features: [
      "Responsive one-touch tap controls tailored for mobile gameplay",
      "Rhythm countdown sequences and obstacle pattern synchronization",
      "Real-time score tracking system and lightweight UI feedback",
      "Efficient mobile memory footprint and battery-conscious performance",
    ],
    thumbnail: "/assets/DrDance.png",
    images: [
      "/assets/DrDance.png",
      "/assets/DrDance/drdance-1.png",
      "/assets/DrDance/drdance-2.png",
    ],
    video: null,
    links: [
      {
        label: "Play on itch.io",
        url: "https://yassir001.itch.io/drdance",
        isPrimary: true,
      },
    ],
    featured: false,
  },
  {
    id: "report-protocol",
    title: "Report Protocol",
    category: "game",
    year: "03.2026 - 04.2026",
    role: "Solo Dev — Systems & Shaders",
    engine: "Unity · C# / Open Source",
    status: "Shipped · itch.io & GitHub",
    tags: ["Unity", "C#", "Blender", "Puzzle"],
    summary:
      "Surveillance anomaly detection game with multi-camera feeds and reporting interface.",
    description:
      "An observation-based puzzle game where players monitor security cameras across multiple rooms. Inspect rooms for subtle anomalies, track state changes, and submit accurate incident reports before anomalies breach protocol.",
    features: [
      "Multi-camera security monitoring system with hotkey switching (1 / 2 / 3)",
      "Dynamic anomaly engine supporting real-time room state transformations",
      "Accuracy-based report validation and scoring system",
      "Custom CCTV surveillance user interface with retro CRT monitor shaders",
    ],
    thumbnail: "/assets/ReportProtocol.png",
    images: [
      "/assets/ReportProtocol.png",
      "/assets/report/report-1.png",
      "/assets/report/report-2.png",
    ],
    video: null,
    links: [
      {
        label: "Play on itch.io",
        url: "https://yassir001.itch.io/report-protocol",
        isPrimary: true,
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/Yassir-Essabbahy/Report-Protocol-Game",
      },
    ],
    featured: false,
  },
  {
    id: "flip-that-can",
    title: "FlipThatCan",
    category: "game",
    year: "01.2026 - 02.2026",
    role: "Solo Dev — Physics & Pixel Art",
    engine: "Unity · Aseprite / Mobile",
    status: "Shipped · itch.io",
    tags: ["Unity", "C#", "Aseprite", "Mobile Arcade"],
    summary:
      "Fast-paced mobile physics game controlling a bouncing can through tricky obstacles.",
    description:
      "A fast, responsive mobile arcade title where players guide a bouncing soda can across challenging obstacle courses. Built with custom 2D pixel art and finely tuned physics to deliver addictive, high-precision arcade gameplay.",
    features: [
      "Physics-based bounce trajectories tuned for responsive mobile touch inputs",
      "Original 2D pixel art sprites and frame animations created in Aseprite",
      "Lightweight rendering pipeline optimized for smooth mobile framerates",
      "Progressive difficulty curve with dynamic obstacle positioning",
    ],
    thumbnail: "/assets/FlipThatCan.png",
    images: [
      "/assets/FlipThatCan.png",
      "/assets/flip/flip-1.gif",
      "/assets/flip/flip-2.gif",
      "/assets/flip/flip-3.png",
    ],
    video: null,
    links: [
      {
        label: "Play on itch.io",
        url: "https://yassir001.itch.io/flip-that-can",
        isPrimary: true,
      },
    ],
    featured: false,
  },

  // ==========================================================================
  // SYSTEMS & PROTOTYPES
  // ==========================================================================
  {
    id: "system-driving",
    title: "First-Person Driving System",
    category: "system",
    year: "2026",
    role: "Vehicle Systems Programmer",
    engine: "Unity · C# Physics",
    status: "Tech Prototype",
    tags: ["Unity", "C#", "Vehicle Physics", "Immersion"],
    summary:
      "First-person vehicle controller with 5-gear transmission, dials, and terrain alignment.",
    description:
      "A lightweight, atmospheric first-person vehicle controller built for narrative games like Fears to Fathom. Prioritizes tactile cockpit feel and natural ground interaction over bloated physics simulations.",
    features: [
      "Simulated 5-gear manual transmission with engine RPM curves",
      "Functional dashboard gauges (speedometer, tachometer) and steering wheel rotation",
      "Dynamic ground normal alignment for natural terrain contact",
      "Interactive headlight illumination cone tuned for atmospheric night driving",
    ],
    thumbnail: "/assets/video-thumbs/first-person-driving.png",
    images: ["/assets/systems/car-controller.jpg"],
    video: "/assets/CarLinkedin.mp4",
    links: [
      {
        label: "LinkedIn Post",
        url: "https://lnkd.in/p/e_gNCktp",
        isPrimary: true,
      },
    ],
    featured: false,
  },
  {
    id: "system-cleaning",
    title: "Decoupled Cleaning System",
    category: "system",
    year: "2026",
    role: "Gameplay & Shader Programmer",
    engine: "Unity URP · Shader Graph",
    status: "Architecture Prototype",
    tags: ["Unity (URP)", "C#", "Shader Graph", "Gameplay Mechanic"],
    summary:
      "Extensible cleaning mechanic in Unity URP using ICleanable interface and Shader Graph.",
    description:
      "A dynamic, decoupled cleaning mechanic engineered in Unity Universal Render Pipeline (URP) using C# and Shader Graph. Built with an extensible interface-based architecture using ICleanable combined with player raycasting rather than tightly coupled scripts.",
    features: [
      "Interface-based architecture using ICleanable combined with raycasting",
      "Custom Shader Graph dirt mask and dynamic texture reveal effect",
      "Decoupled tool interaction allowing any surface to be cleanly scrubbed",
      "Tactile player feedback and extensible progression triggers",
    ],
    thumbnail: "/assets/systems/cleaning-system.jpg",
    images: ["/assets/systems/cleaning-system.jpg"],
    video: null,
    links: [
      {
        label: "LinkedIn Video Showcase",
        url: "https://lnkd.in/p/eJRN5pEW",
        isPrimary: true,
      },
    ],
    featured: false,
  },
  {
    id: "system-dialogue",
    title: "Unity NPC Dialogue System Prototype",
    category: "system",
    year: "2026",
    role: "Gameplay & UI Programmer",
    engine: "Unity · C# / Cinemachine",
    status: "Open Source · GitHub",
    tags: ["Unity", "C#", "Narrative", "UI Architecture"],
    summary:
      "Modular NPC dialogue system with Raycast detection, Cinemachine zoom, and conversation trees.",
    description:
      "A modular, scalable NPC dialogue system built in Unity. Features interaction detection using raycasting (5m range) with 'Press E to Talk' prompt, Cinemachine camera framing, and character look-at IK. A Dialogue Manager handles conversation flow and branching player choices.",
    features: [
      "Raycast interaction detection (5m range) with 'Press E to Talk' UI prompt",
      "Cinemachine camera zoom for cinematic framing when conversations start",
      "NPC head-look animation & IK so characters naturally face the player",
      "Dialogue Manager & Conversation Script architecture for branching dialogue trees",
    ],
    thumbnail: "/assets/systems/npc-dialogue.jpg",
    images: ["/assets/systems/npc-dialogue.jpg"],
    video: null,
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Yassir-Essabbahy/NPC_Interaction_Dialogue_Unity",
        isPrimary: true,
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/eB6uVxrv",
      },
    ],
    featured: false,
  },
  {
    id: "system-sms",
    title: "Interactive SMS Messaging App System",
    category: "system",
    year: "2026",
    role: "UI Systems Programmer",
    engine: "Unity · C# / UI Toolkit",
    status: "Open Source · GitHub",
    tags: ["Unity", "C#", "UI System", "Mobile Simulation"],
    summary:
      "In-game draggable messaging UI with dynamic chat bubbles, notification alerts, and sound triggers.",
    description:
      "A draggable mobile messaging app prototype in Unity for narrative games and gameplay systems. Features incoming/outgoing message bubbles with layout groups, reusable message dispatcher, and sliding notification alerts.",
    features: [
      "Draggable chat window interface built with Unity UI layout groups & prefabs",
      "Dynamic incoming and outgoing message bubbles with automatic sizing",
      "Reusable AddMessage(bool incomingOrOutgoing, string message) architecture",
      "Sliding notification bell trigger and audio alert when new messages arrive",
    ],
    thumbnail: "/assets/systems/sms-messaging.jpg",
    images: ["/assets/systems/sms-messaging.jpg"],
    video: null,
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Yassir-Essabbahy/Messaging_App_Unity",
        isPrimary: true,
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/eNc_79is",
      },
    ],
    featured: false,
  },
  {
    id: "system-storytelling",
    title: "Cinematic Dialogue & Storytelling System",
    category: "system",
    year: "2026",
    role: "Narrative Systems Programmer",
    engine: "Unity · C#",
    status: "Production System (Barzakh)",
    tags: ["Unity", "C#", "Game Design", "Narrative Pacing"],
    summary:
      "Cinematic conversation sequencing with dynamic camera cuts and Darija narrative beats.",
    description:
      "An atmospheric narrative delivery system developed for As A Kid: Barzakh. Controls pacing, dynamic camera cuts, text events, and environmental storytelling cues synchronized with player interaction.",
    features: [
      "Cinematic dialogue sequencing with automatic camera cuts and framing",
      "Branching response selection with full Moroccan Darija localization",
      "Timeline-independent trigger sequences driven by player discovery",
      "Seamless synchronization of environmental lighting, audio stingers, and story progression",
    ],
    thumbnail: "/assets/systems/cinematic-dialogue.jpg",
    images: ["/assets/systems/cinematic-dialogue.jpg"],
    video: null,
    links: [
      {
        label: "LinkedIn Video Showcase",
        url: "https://lnkd.in/p/ecCr2Pfd",
        isPrimary: true,
      },
    ],
    featured: false,
  },
  {
    id: "system-item-pickup",
    title: "Item Pickup & Inspection System",
    category: "system",
    year: "2026",
    role: "Gameplay Systems Programmer",
    engine: "Unity · C#",
    status: "Open Source · GitHub",
    tags: ["Unity", "C#", "Interaction", "Inventory"],
    summary:
      "First-person interaction framework for picking up, 3D rotating, and stashing items.",
    description:
      "A clean first-person interaction system supporting 3D object inspection, smooth lerped pickup motions, inventory stashing, and item-specific gameplay events.",
    features: [
      "Full 360-degree 3D item inspection with smooth rotation controls in hand",
      "Contextual raycast targeting with dynamic crosshair prompt feedback",
      "Inventory event dispatching for keys, documents, and interactive props",
      "Optimized zero-garbage-collection interaction state handling",
    ],
    thumbnail: "/assets/pharmacy/pharmacy-4.png",
    images: ["/assets/pharmacy/pharmacy-4.png", "/assets/AsAKid/asakid-6.png"],
    video: null,
    links: [
      {
        label: "GitHub Core Systems Build",
        url: "https://github.com/Yassir-Essabbahy/Core_Systems",
        isPrimary: true,
      },
    ],
    featured: false,
  },

  // ==========================================================================
  // 3D ART & MODELING
  // ==========================================================================
  {
    id: "3d-reel",
    title: "Blender 3D Modeling Reel",
    category: "3d",
    year: "2026",
    role: "3D Technical Artist",
    engine: "Blender · Low-Poly / PSX",
    status: "3D Asset Showreel",
    tags: ["Blender", "Low-Poly", "Asset Modeling", "Showreel"],
    summary:
      "Realtime low-poly viewport modeling, topology, and UV workflows in Blender.",
    description:
      "A comprehensive video showreel displaying custom 3D asset modeling in Blender. Covers viewport wireframes, low-poly geometry budgets, UV layout optimization, and game-ready exports.",
    features: [
      "Clean low-poly topology with strict polygon budgets for real-time engines",
      "Custom prop modeling for everyday Moroccan objects and vintage appliances",
      "UV unwrapping and compact texture atlas packing",
      "Realtime viewport turntable showcase of wireframes and shaded models",
    ],
    thumbnail: "/assets/video-thumbs/blender-3d-reel.png",
    images: ["/assets/video-thumbs/blender-3d-reel.png"],
    video: "/assets/3D/PSX_Arts.mp4",
    links: [],
    featured: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "gamedev",
    title: "Game Development",
    icon: "gamepad",
    skills: [
      "Unity 6 / 3D / 2D",
      "Unreal Engine 5 / Blueprints",
      "Roblox Studio / Luau",
      "C# Scripting",
      "Level Design",
      "Gameplay Mechanics",
      "UI Architecture",
      "Physics Systems",
      "Audio & Event Triggers",
      "WebGL Builds",
    ],
  },
  {
    id: "xr-systems",
    title: "XR & Technical Systems",
    icon: "xr",
    skills: [
      "AR Foundation",
      "XR Interaction Toolkit",
      "URP Shader Graph",
      "PBR Material Swatches",
      "Spatial 3D Inventory",
      "Raycast & IK Systems",
    ],
  },
  {
    id: "art3d",
    title: "3D & Digital Art",
    icon: "cube",
    skills: [
      "Blender 3D",
      "Low-Poly Modeling",
      "UV Unwrapping",
      "Texture Atlasing",
      "Modular Environments",
      "Aseprite (Pixel Art)",
      "Photoshop",
      "Substance",
    ],
  },
  {
    id: "programming",
    title: "Programming & Tools",
    icon: "code",
    skills: [
      "C# (.NET)",
      "Python & Flask",
      "TypeScript / React",
      "Luau / Lua",
      "Go",
      "Git / GitHub",
      "Vercel Deployment",
      "REST APIs",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "yes-sir-games",
    date: "06.2026 - Present",
    title: "Founder",
    company: "Yes Sir Games · Self-employed · Meknes, Fès-Meknès, Morocco",
    bullets: [
      "Leading game design, video game production, and full-cycle solo development across PC, WebGL, and mobile.",
      "Shipped 8+ playable titles including As A Kid (+6,000 itch.io downloads) and A Finger of Luck (WebGL); currently directing As A Kid: Barzakh.",
      "Engineered decoupled Unity 6 / C# gameplay systems, URP shaders, and AR Foundation prototypes while growing a 27K+ devlog community (@thats_yessir).",
    ],
  },
  {
    id: "bg-marketing",
    date: "05.2025 - 06.2025",
    title: "Digital Marketing Assistant",
    company: "BG Marketing · Meknes, Morocco",
    bullets: [
      "Managed campaign metrics with Google Analytics & WordPress dashboards.",
      "Created graphic and visual marketing assets using Photoshop and Canva.",
      "Optimized page load times by compressing media assets and cleaning plugins.",
    ],
  },
  {
    id: "driving-school",
    date: "02.2025 - 03.2025",
    title: "Web Developer",
    company: "Driving School · Meknes, Morocco",
    bullets: [
      "Built a responsive reservation web application for a local driving academy.",
      "Engineered a semantic, accessible interface with HTML and CSS focused on clarity.",
    ],
  },
];

export const EDUCATION: ExperienceItem[] = [
  {
    id: "geeks-institute",
    date: "11/2025 - 05/2026",
    title: "Gaming Bootcamp — Game Development",
    company: "Geeks Institute / LaStartupStation",
    description:
      "Intensive game programming curriculum covering Unity engine pipelines, C# architecture, 3D asset integration, and game jam productions.",
  },
  {
    id: "zone01",
    date: "09/2025 - Present",
    title: "Programming Bootcamp",
    company: "Zone01 Oujda",
    description:
      "Peer-to-peer software engineering program centered on algorithm design, systems architecture, and collaborative problem solving.",
  },
  {
    id: "al-akhawayn",
    date: "09/2024 - 07/2025",
    title: "Qualification Certificate — Web & Multimedia Development",
    company: "ACCD Al Akhawayn",
    projectBox: {
      badge: "Final Year Project",
      title: "Customer Service Chatbot",
      description:
        "Engineered an automated customer support chatbot using Python and Flask. Designed conversational rule flows, session management, and a REST API backend.",
      linkLabel: "View Source Code on GitHub",
      linkUrl: "https://github.com/Yassir-Essabbahy/Flask-Chatbot",
    },
  },
  {
    id: "ofppt",
    date: "09/2022 - 07/2024",
    title: "Specialized Technician Diploma — Vehicles & Spare Parts",
    company: "OFPPT",
  },
];

export const CERTIFICATIONS: string[] = [
  "Game Developer · Geeks Institute",
  "Full-Stack Development · Udemy",
  "Python Programming · Udemy",
];
