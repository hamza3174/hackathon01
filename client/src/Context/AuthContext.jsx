import { createContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{  logout }}>
      {children}
    </AuthContext.Provider>
  );
};
