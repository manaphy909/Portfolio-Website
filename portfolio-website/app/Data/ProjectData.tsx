export const TAG_COLORS: Record<string, string> = {
  Unity: "#222c36",
  "Unreal Engine 5": "#465a65",
  C: "#659ad2",
  "C++": "#00599c",
  "C#": "#a179dc",
  Blueprints: "#759fd4",
};

export interface Project {
  title: string;
  logo?: string;
  role: string;
  team_size: number;
  time_spent: string;
  about_description: string;
  contributions: string[];
  thumbnail: string;
  footage?: string;
  screenshots?: string[];
  url?: string;
  tags: string[];
  WIP: boolean;
}

export const ProjectData: Project[] = [
  {
    title: "Astral Assistant",
    role: "Lead Programmer",
    team_size: 4,
    time_spent: "Jan 2026 - Apr 2026",
    about_description:
      "Scoped, designed, developed, and delivered a semester-long game on a custom C++ engine with a 4-person cohort team.",
    contributions: [
      "Refactored entity architecture, rendering/graphics systems, and scene management to provide teammates a clean, extensible foundation.",
      "Implemented matrix-math box/mouse collision detection, resolution-scalable inputs, and QA-driven refinements for microgames and quick-time events.",
    ],
    footage: "/Videos/AstralAssistant_Footage.mp4",
    thumbnail: "/Images/AstralAssistant_thumbnail.png",
    url: "/Portfolio/Projects/AstralAssistant",
    tags: ["C++"],
    WIP: true,
  },
  {
    title: "Blastphemy",
    logo: "/Images/BlastphemyLogo.png",
    role: "Gameplay/Physics/Animation Developer",
    team_size: 5,
    time_spent: "Sep 2026 - Nov 2026",
    about_description:
      "Developed gameplay mechanics, physics systems, and animation logic in a cohort project with a cross-disciplinary 5-person team.",
    contributions: [
      "Built adjustable-force/direction projectile physics, landing-trajectory indicators, and responsive collision/UI feedback.",
      "Implemented shared-keyboard local two-player combat and PaperZD animation state graphs/transitions.",
      "Created test dummy actors and collision/hit scenarios to validate mechanics and gameplay feel.",
    ],
    footage: "/Videos/BlastphemyFootage.mp4",
    thumbnail: "/Images/Blastphemy_thumbnail.png",
    url: "/Portfolio/Projects/Blastphemy",
    tags: ["Unreal Engine 5", "Blueprints"],
    WIP: false,
  },
  {
    title: "Mania Maker",
    role: "Systems Designer, Behavior Programmer",
    team_size: 4,
    time_spent: "Sep 2026 - Dec 2026",
    about_description:
      "Built scene management, GLFW window handling, and JSON save/load/delete serialization for a custom C++ engine developed with a 4-person cohort team",
    contributions: [
      "Designed entity behavior and stat frameworks (inventory, health, weapons) supporting modular player and enemy mechanics.",
      "Implemented automated build verification via GitHub Actions alongside telemetry and test harnesses (entity snapshots, FPS tracking, behavior simulations) to catch regressions early.",
      "Led quarterly milestone reviews with faculty to incorporate feedback and direct upcoming engineering and design priorities.",
    ],
    footage: "/Videos/ManiaMaker_Footage.mp4",
    thumbnail: "/Images/ManiaMaker_thumbnail.png",
    url: "/Portfolio/Projects/ManiaMaker",
    tags: ["Unreal Engine 5", "Blueprints"],
    WIP: false,
  },
  {
    title: "Grand Groove Gala",
    role: "Lead Programmer",
    team_size: 7,
    time_spent: "Feb 2026",
    about_description:
      "Delivered a multi-level rhythm/grid game with VFX and audio from concept to release within 48 hours with a cross-disciplinary 7-person team.",
    contributions: [
      "Built RuleTile grid systems and intuitive asset-spawning interfaces so teammates could place and iterate on content easily.",
      "Engineered tick-based beat synchronization and tag-driven object-oriented architecture for maintainable feature expansion.",
    ],
    footage: "/Videos/GrandGrooveGala_Footage.mp4",
    thumbnail: "/Images/GrandGrooveGala_thumbnail.png",
    url: "/Portfolio/Projects/GrandGrooveGala",
    tags: ["Unity", "C#"],
    WIP: false,
  },
  {
    title: "I.P.E.S",
    role: "Systems Designer, Mechanics Programmer",
    team_size: 5,
    time_spent: "Jul 2026",
    about_description:
      "Rapidly prototyped core simulation mechanics in a 4-day jam alongside artists and developers, with a cross-disciplinary 5-person team.",
    contributions: [
      "Engineered Unity NavMesh pathfinding, behavior trees, and domino-effect player instructions for dynamic AI roaming and task prioritization.",
      "Built character-state architecture, event-driven collisions, and timer-based cooldowns to prevent conflicting status updates.",
    ],
    screenshots: ["/Images/IPES_Prisoners.png"],
    thumbnail: "/Images/IPES.png",
    tags: ["Unity", "C#"],
    WIP: false,
  },
];
