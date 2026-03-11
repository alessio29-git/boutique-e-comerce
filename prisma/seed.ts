import { PrismaClient, UserRole } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("Password123!", 10);

  const companyUser = await prisma.user.create({
    data: {
      name: "LaunchLayer Admin",
      email: "company@talentbridge.dev",
      role: UserRole.COMPANY,
      passwordHash,
      company: {
        create: { name: "LaunchLayer", website: "https://launchlayer.dev", description: "SaaS tools company" },
      },
    },
    include: { company: true },
  });

  const freelancerUser = await prisma.user.create({
    data: {
      name: "Maya Chen",
      email: "freelancer@talentbridge.dev",
      role: UserRole.FREELANCER,
      passwordHash,
      freelancer: {
        create: {
          title: "Full-Stack Engineer",
          skills: ["Next.js", "TypeScript", "Prisma"],
          hourlyRate: 85,
          availability: "20 hrs/week",
        },
      },
    },
    include: { freelancer: true },
  });

  await prisma.job.create({
    data: {
      companyId: companyUser.company!.id,
      title: "Build SaaS Marketplace MVP",
      description: "Need a senior engineer to build app router marketplace",
      category: "Development",
      skills: ["Next.js", "PostgreSQL", "Stripe"],
      budgetMin: 4000,
      budgetMax: 8000,
      applications: {
        create: {
          freelancerId: freelancerUser.freelancer!.id,
          coverLetter: "I have built similar marketplaces and can deliver in 6 weeks.",
          proposedRate: 80,
        },
      },
    },
  });
}

main().finally(async () => prisma.$disconnect());
