import { randomUUID } from "crypto";

export type DemoRole = "COMPANY" | "FREELANCER" | "ADMIN";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  role: DemoRole;
};

export type DemoJob = {
  id: string;
  companyId: string;
  title: string;
  description: string;
  category: string;
  skills: string[];
  budgetMin: number;
  budgetMax: number;
  createdAt: string;
};

export type DemoApplication = {
  id: string;
  jobId: string;
  freelancerId: string;
  coverLetter: string;
  proposedRate: number;
  createdAt: string;
};

export type DemoContract = {
  id: string;
  jobId: string;
  freelancerId: string;
  companyId: string;
  amount: number;
  createdAt: string;
};

export type DemoMessage = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
};

export type DemoReview = {
  id: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment?: string;
  createdAt: string;
};

export type DemoPayment = {
  id: string;
  contractId: string;
  amount: number;
  status: "PENDING" | "SUCCEEDED" | "FAILED";
  stripePaymentIntentId: string;
  createdAt: string;
};

const now = () => new Date().toISOString();

const users: DemoUser[] = [
  { id: "u_company", name: "LaunchLayer", email: "company@talentbridge.dev", role: "COMPANY" },
  { id: "u_freelancer", name: "Maya Chen", email: "freelancer@talentbridge.dev", role: "FREELANCER" },
  { id: "u_admin", name: "Admin", email: "admin@talentbridge.dev", role: "ADMIN" },
];

const jobs: DemoJob[] = [
  {
    id: "job_demo_1",
    companyId: "u_company",
    title: "Build SaaS Marketplace MVP",
    description: "Need a senior engineer to build app router marketplace",
    category: "Development",
    skills: ["Next.js", "PostgreSQL", "Stripe"],
    budgetMin: 4000,
    budgetMax: 8000,
    createdAt: now(),
  },
];

const applications: DemoApplication[] = [];
const contracts: DemoContract[] = [];
const messages: DemoMessage[] = [];
const reviews: DemoReview[] = [];
const payments: DemoPayment[] = [];

export const demoStore = {
  users,
  jobs,
  applications,
  contracts,
  messages,
  reviews,
  payments,
  id: () => randomUUID(),
  now,
};
