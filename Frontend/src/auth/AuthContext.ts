import { createContext } from "react";
import { type RegisterForm } from "../types/auth/RegisterForm";
import { type User } from "../types/users/User";

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  register: (formData: RegisterForm) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);