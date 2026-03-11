import { NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json(demoStore.jobs);
}

export async function POST(req: Request) {
  const body = await req.json();
  const job = {
    id: demoStore.id(),
    companyId: body.companyId || "u_company",
    title: body.title,
    description: body.description,
    category: body.category,
    skills: Array.isArray(body.skills) ? body.skills : String(body.skills || "").split(",").map((s) => s.trim()).filter(Boolean),
    budgetMin: Number(body.budgetMin || 0),
    budgetMax: Number(body.budgetMax || 0),
    createdAt: demoStore.now(),
  };
  demoStore.jobs.unshift(job);
  return NextResponse.json(job, { status: 201 });
}
