import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isLoggedIn, loading } = useAuth();
  
  if (loading) return <div className="spinner-container" style={{display:'flex', justifyContent:'center', marginTop:'50px'}}><div className="spinner"></div></div>;
  if (!isLoggedIn) return <Navigate to="/admin/login" replace />;
  return children;
}
