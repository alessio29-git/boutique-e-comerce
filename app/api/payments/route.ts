import { NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function POST(req: Request) {
  const body = await req.json();
  const payment = {
    id: demoStore.id(),
    contractId: body.contractId,
    amount: Number(body.amount || 0),
    status: "PENDING" as const,
    stripePaymentIntentId: `pi_demo_${demoStore.id().slice(0, 8)}`,
    createdAt: demoStore.now(),
  };
  demoStore.payments.unshift(payment);

  return NextResponse.json({
    clientSecret: `demo_secret_${payment.stripePaymentIntentId}`,
    payment,
  });
}
