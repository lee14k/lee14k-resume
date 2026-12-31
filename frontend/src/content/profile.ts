export type RoleStackItem = {
  label: string;
  color: "pink" | "teal" | "orange";
};

export const profile = {
  name: "Kailee Hamre",
  shortName: "Kailee",
  location: "Pittston, PA",
  tagline:
    "Senior fullstack engineer working in TypeScript, React, React Native, .NET, Python, and cloud systems. I trained in medical lab science first, and I'm now doing a master's in computer science at Georgia Tech.",
  specialty:
    "I build web apps, mobile apps, and the occasional Pokémon card scanner.",
  lookingFor:
    "Have a project, a research idea, or a strange problem? Tell me about it. Cat photos are also welcome.",
  email: "kailee.hamre@gmail.com",
  github: "https://github.com/lee14k",
  githubUsername: "lee14k",
  linkedin: "https://www.linkedin.com/in/kailee-h-7aba701a8/",
  kaggle: "https://www.kaggle.com/lee14k",
  resumeHref: "/Kailee_Hamre_Resume.pdf",
  roles: [
    { label: "DEVELOPER", color: "pink" },
    { label: "DESIGNER", color: "teal" },
    { label: "CAT PERSON", color: "orange" },
  ] as RoleStackItem[],
  stats: [
    { value: "5+", label: "Years shipping" },
    { value: "OMSCS", label: "Georgia Tech" },
    { value: "MLS→SE", label: "Career pivot" },
    { value: "1", label: "Published paper" },
  ],
};
