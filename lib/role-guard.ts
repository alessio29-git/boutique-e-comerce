import { auth } from "@/lib/auth";

export async function requireRole(roles: Array<"COMPANY" | "FREELANCER" | "ADMIN">) {
  const session = await auth();
  if (!session?.user || !roles.includes(session.user.role)) {
    throw new Error("Forbidden");
  }
  return session;
}
