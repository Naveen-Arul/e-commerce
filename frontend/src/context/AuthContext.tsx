import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "admin" | "customer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  isAdmin: boolean;
  isCustomer: boolean;
}

const DEMO_ACCOUNTS: { email: string; password: string; user: User }[] = [
  {
    email: "admin@stylebazaar.com",
    password: "admin123",
    user: { id: "admin-1", name: "Admin User", email: "admin@stylebazaar.com", role: "admin" },
  },
  {
    email: "customer@stylebazaar.com",
    password: "customer123",
    user: { id: "cust-1", name: "Rahul Sharma", email: "customer@stylebazaar.com", role: "customer" },
  },
];

// Registered customers stored in memory
let registeredUsers: { email: string; password: string; user: User }[] = [...DEMO_ACCOUNTS];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    const found = registeredUsers.find(
      (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password
    );
    if (found) {
      setUser(found.user);
      return { success: true };
    }
    return { success: false, error: "Invalid email or password" };
  };

  const signup = (name: string, email: string, password: string) => {
    const exists = registeredUsers.find((a) => a.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, error: "An account with this email already exists" };
    }
    const newUser: User = {
      id: `cust-${Date.now()}`,
      name,
      email,
      role: "customer",
    };
    registeredUsers.push({ email, password, user: newUser });
    setUser(newUser);
    return { success: true };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAdmin: user?.role === "admin",
        isCustomer: user?.role === "customer",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
