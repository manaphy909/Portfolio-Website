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
  role_and_contributions: Record<string, string[]>;
  team_size: number;
  time_spent: string;
  about_description: string;
  thumbnail: string;
  footage?: string;
  media_and_caption?: Record<string, string>;
  url?: string;
  tags: string[];
  WIP: boolean;
}

export const ProjectData: Project[] = [
  {
    title: "Astral Assistant",
    role_and_contributions: {
      "Lead Programmer": [
        "Refactored entity architecture, rendering/graphics systems, and scene management to provide teammates a clean, extensible foundation.",
        "Implemented matrix-math box/mouse collision detection, resolution-scalable inputs, and QA-driven refinements for microgames and quick-time events.",
      ],
    },
    team_size: 4,
    time_spent: "Jan 2026 - Apr 2026",
    about_description:
      "Scoped, designed, developed, and delivered a semester-long game on a custom C++ engine with a 4-person cohort team.",
    footage: "/Videos/AstralAssistant_Footage.mp4",
    thumbnail: "/Images/AstralAssistant_thumbnail.png",
    tags: ["C++"],
    WIP: true,
  },
  {
    title: "Blastphemy",
    logo: "/Images/BlastphemyLogo.png",
    role_and_contributions: {
      "Gameplay Developer": [
        "Created test dummy actors and collision/hit scenarios to validate mechanics and gameplay feel.",
      ],
      "Physics Engineer": [
        "Built adjustable-force/direction projectile physics, landing-trajectory indicators, and responsive collision/UI feedback.",
      ],
      "Animations Programmer": [
        "Implemented shared-keyboard local two-player combat and PaperZD animation state graphs/transitions.",
      ],
    },
    team_size: 5,
    time_spent: "Sep 2026 - Nov 2026",
    about_description:
      "Developed gameplay mechanics, physics systems, and animation logic in a cohort project with a cross-disciplinary 5-person team.",
    footage: "/Videos/BlastphemyFootage.mp4",
    media_and_caption: {
      "/Videos/Blastphemy_PhysicsDemo.mp4":
        "As I had previously worked with predicting projectile paths and their physics in Swords and Snowballs, Blastphemy gave me challenge of translating that experience into a 2D multiplayer environment, handling the necessary collisions between the walls and players, in addition to the modular trajectory changes.",
      "/Videos/Blastphemy_AnimationsDemo.mp4":
        "By far the trickiest part of my work on this project, considering the amount of separate animation graphs required and the transitions between each of them. I use a variety of PaperZD Animation Notifies and Node Jumps to play the necessary animations, as well as a reload animation override to prevent the player from accidentally interrupting their reload and never getting their bomb back.",
    },
    thumbnail: "/Images/Blastphemy_thumbnail.png",
    url: "/Portfolio/Projects/Blastphemy",
    tags: ["Unreal Engine 5", "Blueprints"],
    WIP: false,
  },
  {
    title: "Mania Maker",
    role_and_contributions: {
      "Systems Designer": [
        "Implemented automated build verification via GitHub Actions alongside telemetry and test harnesses (entity snapshots, FPS tracking, behavior simulations) to catch regressions early.",
        "Led quarterly milestone reviews with faculty to incorporate feedback and direct upcoming engineering and design priorities.",
      ],
      "Behavior Programmer": [
        "Designed entity behavior and stat frameworks (inventory, health, weapons) supporting modular player and enemy mechanics.",
      ],
    },
    team_size: 4,
    time_spent: "Sep 2026 - Dec 2026",
    about_description:
      "Built scene management, GLFW window handling, and JSON save/load/delete serialization for a custom C++ engine developed with a 4-person cohort team",
    footage: "/Videos/ManiaMaker_Footage.mp4",
    thumbnail: "/Images/ManiaMaker_thumbnail.png",
    tags: ["Unreal Engine 5", "Blueprints"],
    WIP: false,
  },
  {
    title: "Grand Groove Gala",
    role_and_contributions: {
      "Lead Programmer": [
        "Built RuleTile grid systems and intuitive asset-spawning interfaces so teammates could place and iterate on content easily.",
        "Engineered tick-based beat synchronization and tag-driven object-oriented architecture for maintainable feature expansion.",
      ],
    },
    team_size: 7,
    time_spent: "Feb 2026",
    about_description:
      "Delivered a multi-level rhythm/grid game with VFX and audio from concept to release within 48 hours with a cross-disciplinary 7-person team.",
    footage: "/Videos/GrandGrooveGala_Footage.mp4",
    thumbnail: "/Images/GrandGrooveGala_thumbnail.png",
    tags: ["Unity", "C#"],
    WIP: false,
  },
  {
    title: "I.P.E.S",
    role_and_contributions: {
      "Systems Designer": [
        "Engineered Unity NavMesh pathfinding, behavior trees, and domino-effect player instructions for dynamic AI roaming and task prioritization.",
      ],
      "Mechanics Programmer": [
        "Built character-state architecture, event-driven collisions, and timer-based cooldowns to prevent conflicting status updates.",
      ],
    },
    team_size: 5,
    time_spent: "Jul 2026",
    about_description:
      "Rapidly prototyped core simulation mechanics in a 4-day jam alongside artists and developers, with a cross-disciplinary 5-person team.",
    media_and_caption: { "/Images/IPES_Prisoners.png": "" },
    thumbnail: "/Images/IPES.png",
    tags: ["Unity", "C#"],
    WIP: false,
  },
];
