import type { Job } from "../interfaces/Interfaces";

export const jobs: Job[] = [
  {
    id: 4,
    title: "Senior Frontend Developer",
    company: "Bime Bazar",
    about: "Online insurance marketplace with 10M+ policies issued",
    url: "https://bimebazar.com",
    location: "Tehran, Iran",
    duration: { from: "01/2025", to: "Now" },
    highlights: [
      {
        label: "Customer website",
        text: "Rebuilt it from scratch in Next.js as the main developer in a team of five: price comparison, checkout, order tracking and customer accounts. It replaced the old site in December 2026.",
      },
      {
        label: "Back office",
        text: "Built the internal tool that operations, finance and logistics staff use for orders, payments and deliveries, as its main developer.",
      },
      {
        label: "Internal platform",
        text: "Designed the architecture that will bring every team's internal tools into one place: micro-frontends with Module Federation, so five teams can release without waiting for each other. Adopted in December 2026; now building it.",
      },
      {
        label: "Speed",
        text: "The car insurance form shows its main content in 1.0 s on desktop, down from 1.7 s on the old site, with 26% less JavaScript. Also cut render-blocking CSS on the checkout pages by 87%.",
      },
      {
        label: "Architecture",
        text: "Set up the monorepo, a design system of 30+ components, and multi-step purchase forms that keep the customer's progress after a refresh.",
      },
      {
        label: "Testing",
        text: "Took unit test coverage from under 1% to 51% in 16 days with the team, and cut end-to-end test runs from about 40 minutes to 15 or less.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "React Router 7",
      "Module Federation",
      "XState",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
    ],
    companyLogo: { url: "/Images/bimebazar.png", width: 55, height: 67 },
  },
  {
    id: 3,
    title: "Frontend Team Lead",
    company: "Silver Brain AI AG",
    location: "Zug, Switzerland (remote)",
    duration: { from: "11/2023", to: "08/2024" },
    badge: "Promotion",
    highlights: [
      {
        text: "Led the frontend of Celsius, a platform for managing LLM production pipelines, from architecture to launch.",
      },
      {
        text: "Led five people: set the code review standard across several products, and mentored developers and interns.",
      },
      {
        text: "Made the app respond faster through better caching and rendering.",
      },
    ],
    stack: ["Next.js", "TypeScript", "TanStack Query", "Sentry"],
    companyLogo: { url: "/Images/SB-silver.svg", width: 58, height: 60 },
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Silver Brain AI AG",
    location: "Zug, Switzerland (remote)",
    duration: { from: "07/2023", to: "11/2023" },
    highlights: [
      { text: "Promoted to Frontend Team Lead after four months." },
      { text: "Found and fixed the memory leaks behind recurring crashes." },
      {
        text: "Restructured the codebase so a growing team could work in it safely, and cut load time with code splitting.",
      },
    ],
    stack: ["React", "Next.js", "TypeScript", "Jest"],
    companyLogo: { url: "/Images/SB-silver.svg", width: 58, height: 60 },
  },
  {
    id: 1,
    title: "Frontend Engineer",
    company: "Restarone Solutions Inc.",
    location: "Toronto, Canada (remote)",
    duration: { from: "09/2022", to: "12/2022" },
    highlights: [
      {
        text: "Shipped websites, landing pages and mobile apps from concept to release.",
      },
      {
        text: "Cut page load times through image, asset and rendering work.",
      },
    ],
    stack: ["React", "JavaScript", "REST API"],
    companyLogo: {
      url: "/Images/Sticker-1-05 1.png",
      width: 53,
      height: 75,
      bleed: true,
    },
  },
  {
    id: 0,
    title: "Frontend Developer",
    company: "Oben Origin co.",
    location: "Tehran, Iran",
    duration: { from: "01/2020", to: "11/2021" },
    highlights: [
      {
        text: "Joined as an intern and became a full-time developer within three months.",
      },
      {
        text: "Built responsive websites and progressive web apps for clients.",
      },
    ],
    stack: ["JavaScript", "React", "PWA", "SEO"],
    companyLogo: { url: "/Images/logo.svg", width: 66, height: 55 },
  },
];
