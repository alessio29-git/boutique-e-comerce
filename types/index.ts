export type UserRole = "COMPANY" | "FREELANCER" | "ADMIN";

export interface Job {
  id: string;
  title: string;
  category: string;
  budgetMin: number;
  budgetMax: number;
  description: string;
  companyName: string;
  skills: string[];
}

export interface Freelancer {
  id: string;
  fullName: string;
  title: string;
  hourlyRate: number;
  skills: string[];
  availability: string;
  rating: number;
}
