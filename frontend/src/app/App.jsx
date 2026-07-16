import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

// Public Pages
import Home from "./pages/Home";
import Identifikasi from "./pages/Identifikasi";
import Hasil from "./pages/Hasil";
import DaftarUlar from "./pages/DaftarUlar";

// Admin Pages
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import ManajemenUlar from "./pages/admin/ManajemenUlar";
import ManajemenCiri from "./pages/admin/ManajemenCiri";
import ManajemenRule from "./pages/admin/ManajemenRule";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes with Navbar and Footer */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/identifikasi" element={<Identifikasi />} />
            <Route path="/hasil" element={<Hasil />} />
            <Route path="/daftar-ular" element={<DaftarUlar />} />
          </Route>
          
          {/* Login Admin (No Nav/Footer needed, or can use Public, but let's keep it clean without layout) */}
          <Route path="/admin/login" element={<Login />} />

          {/* Admin Routes with Admin Navbar ONLY */}
          <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/ular" element={<ManajemenUlar />} />
            <Route path="/admin/ciri" element={<ManajemenCiri />} />
            <Route path="/admin/rule" element={<ManajemenRule />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
