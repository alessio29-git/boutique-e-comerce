import { Freelancer, Job } from "@/types";

export const featuredJobs: Job[] = [
  {
    id: "job_1",
    title: "Senior Next.js Engineer",
    category: "Development",
    budgetMin: 4000,
    budgetMax: 7000,
    description: "Build and optimize a SaaS dashboard with Next.js, Prisma, and Stripe integration.",
    companyName: "LaunchLayer",
    skills: ["Next.js", "TypeScript", "Prisma", "Stripe"],
  },
  {
    id: "job_2",
    title: "B2B Product Designer",
    category: "Design",
    budgetMin: 2500,
    budgetMax: 5000,
    description: "Design onboarding and project collaboration flows for a freelancer marketplace.",
    companyName: "FlowPilot",
    skills: ["Figma", "UX", "SaaS", "Design Systems"],
  },
];

export const featuredFreelancers: Freelancer[] = [
  {
    id: "fr_1",
    fullName: "Maya Chen",
    title: "Full-Stack SaaS Engineer",
    hourlyRate: 85,
    skills: ["React", "Node.js", "PostgreSQL"],
    availability: "20 hrs/week",
    rating: 4.9,
  },
  {
    id: "fr_2",
    fullName: "Amir Haddad",
    title: "Growth Marketing Specialist",
    hourlyRate: 65,
    skills: ["SEO", "Paid Ads", "Analytics"],
    availability: "30 hrs/week",
    rating: 4.8,
  },
];
