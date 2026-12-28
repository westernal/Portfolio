import type { Skill, SkillGroup } from "../interfaces/Interfaces";

/**
 * The marquee shows logos; this shows the actual stack. Grouped so a reader
 * can find what they came for instead of scanning a wall of nouns.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Frameworks & UI",
    items: [
      "React",
      "Next.js",
      "React Router",
      "Tailwind CSS",
      "Sass",
      "Styled Components",
      "Storybook",
    ],
  },
  {
    title: "Architecture",
    items: [
      "Micro-frontends (Module Federation)",
      "Design systems",
      "Monorepos",
      "State machines",
    ],
  },
  {
    title: "State & data",
    items: [
      "Zustand",
      "XState",
      "Redux Toolkit",
      "TanStack Query",
      "SWR",
      "React Hook Form",
      "Zod",
      "REST",
      "WebSocket",
    ],
  },
  {
    title: "Testing",
    items: ["Vitest", "Jest", "Playwright", "Cypress"],
  },
  {
    title: "Build & delivery",
    items: [
      "Vite",
      "Webpack",
      "Turborepo",
      "GitLab CI/CD",
      "Docker",
      "Lighthouse CI",
      "Sentry",
      "PostHog",
    ],
  },
];

export const skills: Skill[] = [
  {
    name: "TypeScript",
    src: "/Images/typescript.svg",
    link: "https://www.typescriptlang.org/",
  },
  {
    name: "React",
    src: "/Images/react.svg",
    link: "https://react.dev/",
  },
  {
    name: "Next.js",
    src: "/Images/NextJS-Dark.svg",
    link: "https://nextjs.org/",
  },
  {
    name: "Tailwind CSS",
    src: "/Images/tailwind-svgrepo-com.svg",
    link: "https://tailwindcss.com/",
  },
  {
    name: "Storybook",
    src: "/Images/storybook.svg",
    link: "https://storybook.js.org/",
  },
  {
    name: "Vitest",
    src: "/Images/vitest.svg",
    link: "https://vitest.dev/",
  },
  {
    name: "Playwright",
    src: "/Images/playwright.svg",
    link: "https://playwright.dev/",
  },
  {
    name: "Redux",
    src: "/Images/Redux.svg",
    link: "https://redux-toolkit.js.org/",
  },
  {
    name: "Cypress",
    src: "/Images/cypress.svg",
    link: "https://www.cypress.io/",
  },
  {
    name: "Jest",
    src: "/Images/jest.svg",
    link: "https://jestjs.io/",
  },
];
