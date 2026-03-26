export type UserRole = "user" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt?: string;
  isActive: boolean;
}

export interface Account {
  id: string;
  userId: string;

  accountNumber: string;
  balance: number;

  currency: "USD";

  createdAt: string;
  updatedAt?: string;
}
