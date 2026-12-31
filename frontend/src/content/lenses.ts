export type Lens = {
  id: string;
  number: string;
  title: string;
  body: string;
};

export const lenses: Lens[] = [
  {
    id: "builder",
    number: "01",
    title: "The builder",
    body:
      "I've built insurance portals, scheduling software, mobile apps, and motel booking sites. I usually own the work from architecture to release, often without a product manager.",
  },
  {
    id: "range",
    number: "02",
    title: "The range",
    body:
      "I've worked for large insurance carriers and for a motel on Little Bay de Noc. Both need the prices, dates, and data to be right.",
  },
  {
    id: "research",
    number: "03",
    title: "The research path",
    body:
      "My first degree was in medical laboratory science, and I co-authored a published paper on fruit flies. Now I'm at Georgia Tech for a master's in computer science, where I'm lead engineer on an AI agent in the Design Intelligence Lab.",
  },
];
