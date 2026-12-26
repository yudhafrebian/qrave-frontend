export interface LoginUser {
  id: string;
  email: string;
  name: string;
  role: string;
  deletionCancelled: boolean;
}

export interface Me {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  role: "USER" | "SUPER_ADMIN";
  emailVerified: boolean;
  hasPassword: boolean;
  providers: string[];
  createdAt: string;
}