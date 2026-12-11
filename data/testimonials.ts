import type { Testimonial } from "../interfaces/Interfaces";
import { jobs } from "./jobs";

export const testimonials: Testimonial[] = [
  {
    id: 3,
    name: "Ankit Garg",
    avatar: "/Images/Ankit.jpg",
    description:
      "It has been a pleasure to work with Ali. Extremely talented, professional, trustworthy and going out of the way to solve problems. He successfully delivered a complex frontend product development project for our portfolio company Celsius, a LLM production pipeline management platform. Wish him lots of success in his career.",
    role: "CEO",
    company: "Silver Brain AI",
    // The Team Lead role, where the first bullet is the Celsius delivery this
    // vouches for.
    pinnedTo: {
      jobId: 3,
      excerpt:
        "Extremely talented, professional, trustworthy and going out of the way to solve problems. He successfully delivered a complex frontend product development project for our portfolio company Celsius, a LLM production pipeline management platform.",
    },
  },
  {
    id: 6,
    name: "Charles Guinand",
    avatar: "/Images/Charles.jpg",
    description:
      "Working with Ali has been a fantastic experience! He’s a motivated, thoughtful developer who always brings valuable knowledge to the table. Eager to learn and quick to find solutions, Ali consistently delivers high-quality results. When the opportunity to lead came up, he embraced it, stepping into the frontend lead role effortlessly. He not only delivered on his own tasks but also mentored interns and helped the team succeed.",
    role: "Former COO",
    company: "Silver Brain AI",
    // The Frontend Developer role, beside its "Promoted to Frontend Team Lead
    // after four months" bullet: the promotion, told by the person above it.
    pinnedTo: {
      jobId: 2,
      excerpt:
        "When the opportunity to lead came up, he embraced it, stepping into the frontend lead role effortlessly. He not only delivered on his own tasks but also mentored interns and helped the team succeed.",
    },
  },
  {
    id: 0,
    name: "Aygen Yucel",
    avatar: "/Images/Aygen.jpg",
    description:
      "Working alongside Ali was a privilege. I can confidently say that he's an outstanding frontend developer and leader. Throughout our time working together, I've consistently admired Ali's technical expertise, as well as his ability to connect with others on a personal level. With his clear communication and strategic mindset, I'm confident he will excel in any team dynamic.",
    role: "Software Engineer",
    company: "Silver Brain AI",
  },
  {
    id: 4,
    name: "Sagita IP",
    avatar: "/Images/Sagita.jpg",
    description:
      "Ali is a highly skilled Front End Lead with a strong technical background. He consistently delivers quality work on time and is meticulous in maintaining the system's integrity. I should say, a respected team player, he collaborates effectively across divisions and fosters a positive team environment.",
    role: "UI/UX Designer",
    company: "Silver Brain AI",
  },
  {
    id: 1,
    name: "Manuel Andaluz",
    avatar: "/Images/Manu.jpg",
    description:
      "Any company lucky enough to discover him will be getting a potential team leader. Generous with his knowledge and selfless in his efforts for his team. It was a pleasure to work alongside him, and I hope to work with him again because he is a great developer and person.",
    role: "Frontend Developer",
    company: "Silver Brain AI",
  },
  {
    id: 2,
    name: "Gabriele Callegari",
    avatar: "/Images/Calle.jpg",
    description:
      "Beyond his technical skills, Ali brings a contagious positive energy to the workplace. His optimistic outlook and passion for his work are evident in every interaction, and he is always willing to lend a helping hand or share his insights. This attitude not only boosts team morale but also fosters a collaborative and supportive environment where everyone can thrive.",
    role: "Frontend Developer",
    company: "Silver Brain AI",
  },
  {
    id: 5,
    name: "Ashen Jayarathne",
    avatar: "/Images/Ashen.jpg",
    description:
      "I had the pleasure of working with Mr. Ali Navidi during my time at Silver Brain AI AG, where he served as the frontend team lead. His technical expertise, problem-solving skills, and dedication to the team's success make him one of the most talented professionals I have encountered in my career. I highly recommend Ali for any software development role. His leadership and knowledge are truly outstanding.",
    role: "Software Engineer",
    company: "Silver Brain AI",
  },
  {
    id: 7,
    name: "Soroush Moradpour",
    avatar: "/Images/Soroush.jpg",
    description:
      "I had the pleasure of working with Ali as part of the frontend team, and I can confidently say he is an exceptionally skilled developer. What truly sets him apart is his consistently positive attitude — he's always working with a smile and bringing good energy to the team. I highly recommend Ali for any role that values strong technical ability and an excellent team spirit.",
    role: "Software Engineer",
    company: "Bime Bazar",
  },
  {
    id: 8,
    name: "Mahnaz Sedighi",
    avatar: "/Images/Mahnaz.jpg",
    description:
      "One of the qualities I appreciate most about Ali is his strong sense of ownership — when a bug or technical issue comes up, he doesn't just stick to his own area, he investigates, understands the problem, and helps find a solution. From a QA perspective, having a developer with this mindset makes collaboration far more effective. Ali is a dependable, professional teammate, and I'm very happy to have had the opportunity to work with him.",
    role: "QA Specialist",
    company: "Bime Bazar",
    // The Bime Bazar role, whose bullets claim end-to-end ownership; this is
    // that ownership seen from QA.
    pinnedTo: {
      jobId: 4,
      excerpt:
        "One of the qualities I appreciate most about Ali is his strong sense of ownership — when a bug or technical issue comes up, he doesn't just stick to his own area, he investigates, understands the problem, and helps find a solution.",
    },
  },
];

// A pinned excerpt is a quote attributed to a named person, so it is checked
// against what they actually wrote. A wrong job id would otherwise just make
// the quote vanish from Experience without a word.
for (const { name, description, pinnedTo } of testimonials) {
  if (!pinnedTo) continue;

  if (!description.includes(pinnedTo.excerpt)) {
    throw new Error(
      `The excerpt pinned for ${name} is not in their recommendation word for word.`,
    );
  }
  if (!jobs.some((job) => job.id === pinnedTo.jobId)) {
    throw new Error(`${name}'s quote is pinned to job ${pinnedTo.jobId}, which doesn't exist.`);
  }
}

/** Quotes shown under a role in Experience, keyed by job id. */
export const quotesByJob = new Map(
  testimonials.flatMap((testimonial) =>
    testimonial.pinnedTo
      ? [[testimonial.pinnedTo.jobId, { ...testimonial, excerpt: testimonial.pinnedTo.excerpt }] as const]
      : [],
  ),
);
