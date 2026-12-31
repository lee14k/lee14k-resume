import bayviewMotel from "../assets/projects/bayview-motel.webp";
import kidsGames from "../assets/projects/kids-games.webp";
import loopmaker from "../assets/projects/loopmaker.webp";
import mathPatch from "../assets/projects/math-patch.webp";
import miTrails from "../assets/projects/mi-trails.webp";
import pokemonScanner from "../assets/projects/pokemon-scanner.webp";
import salesMap from "../assets/projects/sales-map.webp";
import visibleApp from "../assets/projects/visible.webp";

export type ProjectLink = { label: string; href: string };

export type Ink = "pink" | "teal" | "orange" | "lime";

export type Project = {
  id: string;
  title: string;
  year?: string;
  tags: string[];
  summary: string;
  /** The first link is also used for the title and screenshot. */
  links?: ProjectLink[];
  /** Screenshots are 1200×750. */
  image?: { src: string; alt: string };
  /** Shown as a large print panel in this ink. Panels need a screenshot. */
  featured?: Ink;
  kind: "work" | "side";
};

export const projects: Project[] = [
  {
    id: "loopmaker",
    title: "Loopmaker",
    year: "2026",
    tags: ["React", "TypeScript", "MapLibre", "FastAPI", "PostgreSQL"],
    summary:
      "Map maker for small tourism boards in Michigan's central Upper Peninsula. Pick a theme or your own places, and it plans a driving or walking loop on real roads, then makes a print-ready 18 × 24 inch poster and a phone page with directions. Map data from Overture Maps Foundation and OpenStreetMap contributors.",
    links: [
      { label: "Live app", href: "https://loopmaker.up.railway.app/" },
      { label: "Sample map", href: "https://loopmaker.up.railway.app/t/hiawatha" },
    ],
    image: {
      src: loopmaker,
      alt: "Loopmaker start page: a nine-stop driving loop on a map, with the finished Hiawatha Forest Loop poster beside it",
    },
    featured: "orange",
    kind: "side",
  },
  {
    id: "mi-trails",
    title: "MI Trails: Michigan Trailhead",
    year: "2026–",
    tags: ["Mobile", "Maps", "Offline"],
    summary:
      "An all-in-one trail map and navigation app with offline maps, for riding, biking, hiking, and skiing across Michigan. Launching spring 2027.",
    links: [{ label: "michigantrailhead.com", href: "https://www.michigantrailhead.com/" }],
    image: { src: miTrails, alt: "Michigan Trailhead home page: Michigan Trails. One App." },
    featured: "lime",
    kind: "work",
  },
  {
    id: "pokemon-scanner",
    title: "Pokémon card scanner",
    year: "2025–",
    tags: ["Python", "ML", "FastAPI", "ONNX"],
    summary:
      "Side project: pack and binder scans with OCR plus a trained strip-embedding matcher. Training pipeline, Railway services, and deploy gates for real-world handheld photos.",
    links: [
      { label: "Live app", href: "https://pokemon-card-scanner-production.up.railway.app/" },
      { label: "Code", href: "https://github.com/lee14k/pokemon-card-scanner" },
    ],
    image: { src: pokemonScanner, alt: "Pack Scanner home page: scan a whole pack in one shot" },
    featured: "pink",
    kind: "side",
  },
  {
    id: "clever-benefits",
    title: "Clever Benefits portal",
    year: "2026–",
    tags: ["React", "TypeScript", "PostgreSQL", "Redis"],
    summary:
      "Multi-tenant insurance portal consolidation — co-lead architecture and delivery with Redis/BullMQ job processing and stakeholder-driven scoping.",
    links: [{ label: "cleverbenefits.com", href: "https://cleverbenefits.com/" }],
    kind: "work",
  },
  {
    id: "visible",
    title: "VISIBLE",
    year: "2025–",
    tags: ["React Native", "Rails", "Mobile"],
    summary:
      "Consumer mobile app for 1500+ users — roadmap ownership through store releases, including messaging, deep links, and spam prevention.",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/visible-the-parent-network/id6569217150" },
      { label: "visible.link", href: "https://www.visible.link/" },
    ],
    image: { src: visibleApp, alt: "VISIBLE on iPhone: home feed, a parent profile, and organization search" },
    featured: "teal",
    kind: "work",
  },
  {
    id: "bluetread",
    title: "Bluetread scheduling",
    year: "2025–26",
    tags: ["Angular", ".NET", "MSSQL"],
    summary:
      "Enterprise scheduling for 12+ tenants. Frontend rewrite filtering (−20% latency) and cross-tenant sync redesign (−25% time, −30% sync errors).",
    links: [{ label: "bluetread.com", href: "https://www.bluetread.com/" }],
    kind: "work",
  },
  {
    id: "sentry-payments",
    title: "Sentry payment platform",
    year: "2024–26",
    tags: ["C#", "Vue", "Integrations"],
    summary:
      "Co-led modernization of a flagship payments app (50K+ lines VB→C#/Vue) and kept PayPal / JP Morgan Chase flows healthy in production.",
    kind: "work",
  },
  {
    id: "sentry-workday",
    title: "Workday financial controls",
    year: "2024–26",
    tags: ["Workday", "AtScale", "Snowflake"],
    summary:
      "Automated Workday Adaptive Planning / HCM integrations across 300K+ rows — >$100K annual savings for finance via real-time metrics.",
    kind: "work",
  },
  {
    id: "orange-cat-platforms",
    title: "Orange Cat Media: Bayview Motel",
    year: "2022–",
    tags: ["Next.js", "React", "AWS", "PostgreSQL"],
    summary:
      "Founded Orange Cat Media and shipped fullstack booking systems on AWS generating $130K+ combined annual revenue for hospitality clients.",
    links: [
      { label: "Bayview Motel", href: "https://bayview-motel.com/" },
    ],
    image: { src: bayviewMotel, alt: "Bayview Motel home page with room booking" },
    featured: "orange",
    kind: "work",
  },
  {
    id: "sales-map",
    title: "Sales coverage map",
    year: "2026",
    tags: ["Maps", "Data", "Demo data"],
    summary:
      "Interactive map of sales coverage across Minnesota and the Dakotas, with county shading, filters, and a ranked list of towns nobody has contacted. The public demo uses synthetic data.",
    links: [
      { label: "Live demo", href: "https://lee14k.github.io/sales-coverage-map/" },
      { label: "Code", href: "https://github.com/lee14k/sales-coverage-map" },
    ],
    image: { src: salesMap, alt: "Sales coverage map with shaded counties, account markers, and a list of coverage gaps" },
    kind: "side",
  },
  {
    id: "kids-games",
    title: "Play time: games for kids",
    year: "2026",
    tags: ["JavaScript", "Three.js", "Tablet"],
    summary:
      "34 tablet games for young children, from cooking, car washing, and coloring to tracing letters and reading sight words. Some are 2D and some are 3D, in styles that range from pixel art to stained glass. Public version on the way.",
    image: {
      src: kidsGames,
      alt: "Six of the games: a cartoon car wash, stained-glass bees, a neon café, a felt lava hop, a porcelain jewelry shop, and pixel-art moon kittens",
    },
    kind: "side",
  },
  {
    id: "math-patch",
    title: "Math Patch",
    year: "2026",
    tags: ["React", "TypeScript"],
    summary:
      "Tablet-friendly practice game for third-grade math properties, with hints, five-problem rounds, and times-table flashcards.",
    links: [
      { label: "Play it", href: "https://math-patch-production.up.railway.app/" },
      { label: "Code", href: "https://github.com/lee14k/math-patch" },
    ],
    image: { src: mathPatch, alt: "Math Patch home screen with six math skills to practice" },
    kind: "side",
  },
  {
    id: "chinese-helper",
    title: "Chinese Helper",
    year: "2026",
    tags: ["TypeScript", "Mobile web"],
    summary:
      "Phone web app for learning to read and write Chinese, with real, openly licensed sentences and stories matched to the characters you already know.",
    links: [
      { label: "Live app", href: "https://lee14k.github.io/chinese-helper/" },
      { label: "Code", href: "https://github.com/lee14k/chinese-helper" },
    ],
    kind: "side",
  },
];
