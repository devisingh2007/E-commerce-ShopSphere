import { auth } from "@/auth";
import type { SessionUser } from "@/types/auth";

export type { SessionUser };

export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }
  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: session.user.role,
  };
}

export async function isAdminRequest(): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === "ADMIN";
}
