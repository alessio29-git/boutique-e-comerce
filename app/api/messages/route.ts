import { NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json(demoStore.messages);
}

export async function POST(req: Request) {
  const body = await req.json();
  const message = {
    id: demoStore.id(),
    senderId: body.senderId || "u_company",
    receiverId: body.receiverId || "u_freelancer",
    content: body.content,
    createdAt: demoStore.now(),
  };
  demoStore.messages.unshift(message);
  return NextResponse.json(message, { status: 201 });
}
