import { NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json(demoStore.contracts);
}

export async function POST(req: Request) {
  const body = await req.json();
  const contract = {
    id: demoStore.id(),
    jobId: body.jobId,
    freelancerId: body.freelancerId,
    companyId: body.companyId || "u_company",
    amount: Number(body.amount || 0),
    createdAt: demoStore.now(),
  };
  demoStore.contracts.unshift(contract);
  return NextResponse.json(contract, { status: 201 });
}
