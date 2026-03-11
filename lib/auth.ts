import { NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export const handlers = {
  GET: async () => NextResponse.json({ provider: "demo-auth", status: "ok" }),
  POST: async () => NextResponse.json({ provider: "demo-auth", status: "ok" }),
};

export async function auth() {
  return {
    user: {
      id: demoStore.users[2].id,
      role: demoStore.users[2].role,
      email: demoStore.users[2].email,
      name: demoStore.users[2].name,
    },
  };
}

export async function signIn() {
  return { ok: true };
}

export async function signOut() {
  return { ok: true };
}
