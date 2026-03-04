import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  name: string;
  role: "admin" | "patient";
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  loginAsAdmin: () => void;
  loginAsPatient: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const loginAsAdmin = () => setUser({ name: "Dr. Chimwemwe", role: "admin" });
  const loginAsPatient = () => setUser({ name: "Grace Banda", role: "patient" });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, loginAsAdmin, loginAsPatient, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
