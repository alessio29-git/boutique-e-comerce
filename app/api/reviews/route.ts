import { NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json(demoStore.reviews);
}

export async function POST(req: Request) {
  const body = await req.json();
  const review = {
    id: demoStore.id(),
    reviewerId: body.reviewerId,
    revieweeId: body.revieweeId,
    rating: Number(body.rating || 5),
    comment: body.comment,
    createdAt: demoStore.now(),
  };
  demoStore.reviews.unshift(review);
  return NextResponse.json(review, { status: 201 });
}
