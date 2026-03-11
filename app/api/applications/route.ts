import { NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json(demoStore.applications);
}

export async function POST(req: Request) {
  const body = await req.json();
  const application = {
    id: demoStore.id(),
    jobId: body.jobId,
    freelancerId: body.freelancerId || "u_freelancer",
    coverLetter: body.coverLetter,
    proposedRate: Number(body.proposedRate || 0),
    createdAt: demoStore.now(),
  };
  demoStore.applications.unshift(application);
  return NextResponse.json(application, { status: 201 });
}
