import "server-only";
import { cache } from "react";
import type { Project, ProjectSummary } from "@/lib/types";

//   {
//     slug: "",
//     title: "",
//     tagline: "",
//     role: "",
//     tech: [],
//     track: "data-ml",
//     status: "in-progress",
//     startYear: 0,
//     repository: "",
//     content: {},
//     featured: false,
//     published: false,
//     sortOrder: 1,
//   },

const projects: Project[] = [
  {
    slug: "portfolio",
    title: "My Portfolio Site",
    tagline:
      "A centralised portfolio to showcase functional and complete projects",
    role: "Solo",
    tech: ["typescript", "react", "next-js"],
    track: "web",
    status: "in-progress",
    startYear: 2026,
    repository: "https://github.com/Jason17401/Portfolio",
    content: {},
    featured: false,
    published: true,
    sortOrder: 1,
  },
  {
    slug: "book-selling-pipeline",
    title: "Book Selling Pipeline",
    tagline:
      "Capturing photos of books to automate online marketplace listings",
    role: "Solo",
    tech: ["data-processing", "pyqt", "python"],
    track: "data-ml",
    status: "in-progress",
    startYear: 2026,
    repository: "https://github.com/Jason17401/Book-Selling-Pipeline",
    content: {},
    featured: false,
    published: true,
    sortOrder: 2,
  },
  {
    slug: "chess-app-project",
    title: "Chess App",
    tagline: "A Java chess app with beginner-level engines",
    role: "Solo",
    tech: ["java"],
    track: "java",
    status: "in-progress",
    startYear: 2025,
    repository: "https://github.com/Friend-Projects/Chess-App-Project",
    content: {},
    featured: false,
    published: true,
    sortOrder: 3,
  },
  {
    slug: "protag-bite-count",
    title: "ProTag BiteCount",
    tagline: "A Repetitive Action Counting Dataset for Cow Bites",
    role: "Team of 2",
    tech: ["computer-vision", "data-processing", "python", "pyqt"],
    track: "data-ml",
    status: "completed",
    startYear: 2024,
    repository: "https://github.com/orgs/prototaip-134/repositories",
    content: {},
    featured: false,
    published: true,
    sortOrder: 4,
  },
  {
    slug: "quiz-app",
    title: "Quiz App",
    tagline: "A hub for playing and producing quizzes",
    role: "Solo",
    tech: ["typescript", "react", "nosql"],
    track: "web",
    status: "completed",
    startYear: 2024,
    repository: "https://github.com/Jason17401/Quiz-App",
    content: {},
    featured: false,
    published: true,
    sortOrder: 5,
  },
  {
    slug: "vapor",
    title: "Vapor - Game Showcase",
    tagline: "Showcasing the next generation of games via an android app",
    role: "Team of 3",
    tech: ["android-java", "java", "nosql"],
    track: "java",
    status: "completed",
    startYear: 2023,
    repository: "",
    content: {},
    featured: false,
    published: true,
    sortOrder: 6,
  },
];

const bySortOrder = (a: Project, b: Project) => a.sortOrder - b.sortOrder;
const isPublished = (p: Project) => p.published;

const toSummary = ({
  slug,
  title,
  tagline,
  role,
  tech,
  track,
  status,
  startYear,
  published,
}: Project) => {
  return {
    slug,
    title,
    tagline,
    role,
    tech,
    track,
    status,
    startYear,
    published,
  };
};

const getPublishedProjects = cache(async (): Promise<readonly Project[]> =>
  projects.filter(isPublished).sort(bySortOrder),
);

export const getProjectSummaries = cache(
  async (): Promise<readonly ProjectSummary[]> =>
    (await getPublishedProjects()).map(toSummary),
);

export const getFeaturedProject = cache(
  async (): Promise<Project | undefined> =>
    (await getPublishedProjects()).find((project) => project.featured),
);

export const getProjectBySlug = cache(
  async (slug: string): Promise<Project | undefined> =>
    (await getPublishedProjects()).find((project) => project.slug === slug),
);
