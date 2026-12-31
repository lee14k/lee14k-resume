export type PathKind = "role" | "education" | "project" | "pivot" | "research";

export type PathEntry = {
  id: string;
  kind: PathKind;
  start: string;
  end?: string;
  title: string;
  org?: string;
  summary: string;
  badges?: string[];
  href?: string;
};

export const pathEntries: PathEntry[] = [
  {
    id: "clever",
    kind: "role",
    start: "2026-03",
    end: "present",
    title: "Software Engineer II",
    org: "Clever Benefits",
    summary:
      "Co-lead the work of bringing multiple insurance providers onto one web app, built with React and TypeScript on PostgreSQL, Redis, and BullMQ. I own large features from start to finish and work directly with the business side, without a dedicated product manager.",
    badges: ["React", "TypeScript", "PostgreSQL", "Redis"],
    href: "https://cleverbenefits.com/",
  },
  {
    id: "visible",
    kind: "role",
    start: "2025-07",
    end: "present",
    title: "Software Engineer",
    org: "VISIBLE",
    summary:
      "A React Native app with a Ruby on Rails backend and 1,500+ active users. I own the roadmap through App Store and Play Store releases, and I've built deep linking, spam prevention, and real-time messaging.",
    badges: ["React Native", "Rails", "Mobile"],
    href: "https://www.visible.link/",
  },
  {
    id: "mi-trails",
    kind: "role",
    start: "2026",
    end: "present",
    title: "Software Engineer (contract)",
    org: "MI Trails",
    summary:
      "Building Michigan Trailhead, a trail map and navigation app with offline maps for everyone who rides, bikes, hikes, or skis Michigan's trails. Launching spring 2027.",
    badges: ["Mobile", "Maps", "Offline"],
    href: "https://www.michigantrailhead.com/",
  },
  {
    id: "gatech-ms",
    kind: "education",
    start: "2026",
    end: "2029",
    title: "M.S. Computer Science (in progress)",
    org: "Georgia Institute of Technology",
    summary:
      "Online master's, alongside full-time software work. I do research on AI and learning technology in the Design Intelligence Lab.",
    badges: ["OMSCS", "DI Lab"],
    href: "https://dilab.gatech.edu/",
  },
  {
    id: "dilab",
    kind: "research",
    start: "2026-05",
    end: "present",
    title: "Graduate Research Assistant, Technical Lead",
    org: "DI Lab, Georgia Tech",
    summary:
      "Lead engineer on MCM-TMK, the agent behind Ivy, an AI teaching assistant for Georgia Tech students. I'm also on call when Ivy breaks in production.",
    badges: ["Python", "LangChain", "FAISS", "Azure OpenAI", "AWS"],
    href: "https://dilab.gatech.edu/",
  },
  {
    id: "bluetread",
    kind: "role",
    start: "2025-07",
    end: "2026-03",
    title: "Software Engineer",
    org: "Bluetread",
    summary:
      "Scheduling software for 12+ enterprise customers, built with Angular, C#/.NET, and MSSQL. I owned the core filtering in a frontend rewrite, which cut latency by 20%, and redesigned data sync, which cut sync time by 25% and client sync errors by 30%.",
    badges: ["Angular", ".NET", "MSSQL"],
    href: "https://www.bluetread.com/",
  },
  {
    id: "sentry",
    kind: "role",
    start: "2024-05",
    end: "2026-03",
    title: "Software Developer",
    org: "Sentry Insurance",
    summary:
      "Connected Workday Adaptive Planning and HCM to internal systems, replacing manual analysis of 300K+ rows. Metrics work in AtScale saves the finance team over $100K a year. I also co-led moving a 50K+ line payments app from Visual Basic to C# and Vue, and handled production problems with PayPal and JPMorgan Chase.",
    badges: ["C#", "Vue", "Workday", "Snowflake"],
  },
  {
    id: "orange-cat",
    kind: "role",
    start: "2022-01",
    end: "present",
    title: "Founder & Software Engineer",
    org: "Orange Cat Media",
    summary:
      "I design, build, and host reservation sites for clients using React, Next.js, Node, C#, Prisma, PostgreSQL, and AWS. Together they bring in $130K+ a year.",
    badges: ["Founder", "Next.js", "AWS"],
  },
  {
    id: "pokemon-scanner",
    kind: "project",
    start: "2025",
    end: "present",
    title: "Pokémon card scanner",
    org: "Side project",
    summary:
      "Identifies Pokémon cards from handheld photos of packs and binders, using text recognition and an image matcher I trained.",
    badges: ["Python", "ML", "FastAPI"],
    href: "https://github.com/lee14k/pokemon-card-scanner",
  },
  {
    id: "kaggle-ptcg",
    kind: "project",
    start: "2026-07",
    end: "2026-08",
    title: "Bronze Medal, Pokémon TCG AI Battle Challenge",
    org: "Kaggle",
    summary:
      "Finished 556th of 6,807 teams with an agent that learned by imitating recorded games. I also trained agents through self-play, on a cluster running about 500K games a night.",
    badges: ["PyTorch", "Reinforcement learning"],
    href: "https://www.kaggle.com/competitions/pokemon-tcg-ai-battle",
  },
  {
    id: "wgu",
    kind: "education",
    start: "2022",
    end: "2025",
    title: "B.S. Software Engineering",
    org: "Western Governors University",
    summary: "Earned while running Orange Cat Media and building client sites.",
  },
  {
    id: "pivot-mls-se",
    kind: "pivot",
    start: "2020",
    end: "2022",
    title: "Left the lab for software",
    summary: "Moved from medical laboratory science into fullstack product work.",
    badges: ["Career pivot"],
  },
  {
    id: "mtu",
    kind: "education",
    start: "2018",
    end: "2020",
    title: "B.S. Medical Laboratory Science",
    org: "Michigan Technological University",
    summary:
      "Published: The use of non-model Drosophila species to study natural variation in TOR pathway signaling (Steenwinkel, Hamre, Werner, 2022, PLOS ONE).",
    badges: ["Published research"],
    href: "https://doi.org/10.1371/journal.pone.0270436",
  },
];
