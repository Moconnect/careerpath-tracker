import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const isAuthenticated = Boolean(user);

  const login = (data) => {
    const loggedInUser = {
      name: data?.name || "Demo User",
      email: data?.email || "demo@careertrack.dev",
    };

    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = (data) => {
    const newUser = {
      name: data?.name || "New User",
      email: data?.email || "new@careertrack.dev",
    };

    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
