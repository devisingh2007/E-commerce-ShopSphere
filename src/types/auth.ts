export type UserRole = "USER" | "ADMIN";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AppSession {
  user: SessionUser;
}
