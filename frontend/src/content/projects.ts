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
  /** Printed large in place of a screenshot. Repeats something the summary says. */
  figure?: { big: string; small: string };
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
      "Type \"a brewery tour across all three counties\" and get a print-ready 18 × 24 inch poster, plus a phone page with directions. It's for small tourism boards in Michigan's central Upper Peninsula. AI reads the request, but it isn't allowed to make up a place, a distance, or a route. Map data from Overture Maps Foundation and OpenStreetMap contributors.",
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
      "A trail map and navigation app for riding, biking, hiking, and skiing in Michigan. The maps work offline. Launching spring 2027.",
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
      "Take one photo of a whole pack of Pokémon cards and it identifies them. It combines text recognition with an image matcher I trained to cope with real handheld photos.",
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
      "One web portal serving multiple insurance providers. I co-lead the architecture and delivery, and scope features directly with the business side.",
    links: [{ label: "cleverbenefits.com", href: "https://cleverbenefits.com/" }],
    figure: { big: "1 portal", small: "many insurers" },
    kind: "work",
  },
  {
    id: "visible",
    title: "VISIBLE",
    year: "2025–",
    tags: ["React Native", "Rails", "Mobile"],
    summary:
      "A mobile app for parents, with 1,500+ active users. I own the roadmap and the App Store and Play Store releases, and I built features including messaging, deep links, and spam prevention.",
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
      "Scheduling software for 12+ enterprise customers. I rebuilt the filtering, which cut latency by 20%, and redesigned data sync, which cut sync time by 25% and client sync errors by 30%.",
    links: [{ label: "bluetread.com", href: "https://www.bluetread.com/" }],
    figure: { big: "−20%", small: "latency" },
    kind: "work",
  },
  {
    id: "sentry-payments",
    title: "Sentry payment platform",
    year: "2024–26",
    tags: ["C#", "Vue", "Integrations"],
    summary:
      "Co-led moving 50K+ lines of a payments app from Visual Basic to C# and Vue. I also fixed production problems with its PayPal and JPMorgan Chase integrations.",
    figure: { big: "50K+", small: "lines moved" },
    kind: "work",
  },
  {
    id: "sentry-workday",
    title: "Workday financial controls",
    year: "2024–26",
    tags: ["Workday", "AtScale", "Snowflake"],
    summary:
      "Replaced manual analysis of 300K+ rows with an automated check between Workday and internal systems. Separate work on real-time metrics saves the finance team over $100K a year.",
    figure: { big: "300K+", small: "rows checked automatically" },
    kind: "work",
  },
  {
    id: "orange-cat-platforms",
    title: "Orange Cat Media: Bayview Motel",
    year: "2022–",
    tags: ["Next.js", "React", "AWS", "PostgreSQL"],
    summary:
      "Bayview Motel takes bookings through a site I built at Orange Cat Media, the company I founded. Across all clients, our booking systems bring in $130K+ a year combined.",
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
      "A map of sales coverage in Minnesota and the Dakotas, including a ranked list of towns nobody has contacted. The public demo uses made-up data.",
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
      "34 tablet games for young children, from washing cars to tracing letters. Some are 2D, some are 3D, and the art runs from pixel art to stained glass. Public version on the way.",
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
      "A phone web app for learning to read and write Chinese. It picks sentences and stories to match the characters you already know, and all of them were written by people, not AI.",
    links: [
      { label: "Live app", href: "https://lee14k.github.io/chinese-helper/" },
      { label: "Code", href: "https://github.com/lee14k/chinese-helper" },
    ],
    figure: { big: "你好", small: "hello" },
    kind: "side",
  },
];
