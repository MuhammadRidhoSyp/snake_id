import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("admin_token"));
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      api.getAdminMe(token)
        .then(data => { 
          setAdmin(data); 
          setLoading(false); 
        })
        .catch(() => { 
          logout(); 
          setLoading(false); 
        });
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = (accessToken, adminData) => {
    localStorage.setItem("admin_token", accessToken);
    setToken(accessToken);
    setAdmin(adminData);
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    setToken(null);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ token, admin, loading, login, logout, isLoggedIn: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
