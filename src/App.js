import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import SECCIONS from "./config/seccions";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import DemoBanner from "./components/DemoBanner/DemoBanner";

import Home from "./pages/Home";
import QuiSom from "./pages/QuiSom";
import Historia from "./pages/Historia";
import Piro from "./pages/Piro";
import Fogosons from "./pages/Fogosons";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Merch from "./pages/Merch";
import Noticies from "./pages/Noticies";
import Drac from "./pages/Drac";
import Contacte from "./pages/Contacte";
import NoticiaDetall from "./pages/NoticiesDetall";
import Recursos from "./pages/Recursos";
import NotFound from "./pages/NotFound";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminAgenda from "./pages/AdminAgenda";
import AdminGallery from "./pages/AdminGallery";
import AdminNews from "./pages/AdminNews";
import AdminCollaborators from "./pages/AdminCollaborators";
import AdminMerch from "./pages/AdminMerch";

function Layout() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "auto",
  });
}, [location.pathname]);

  return (
    <>
      {!isAdminPage && <Navbar />}
      <div key={location.pathname} className="page-transition">
        <Routes>
          {/* WEB PÚBLICA */}
          <Route path="/" element={<Home />} />
          <Route path="/colla" element={<QuiSom />} />
          {/* Adreça antiga de Qui som: redirigeix a la pàgina nova */}
          <Route path="/qui-som" element={<Navigate to="/colla" replace />} />
          <Route path="/historia" element={<Historia />} />
          <Route path="/colla/piro" element={<Piro />} />
          <Route path="/colla/fogosons" element={<Fogosons />} />
          <Route path="/events" element={<Events />} />
          <Route path="/galeria" element={<Gallery />} />
          {SECCIONS.merch && <Route path="/merch" element={<Merch />} />}
          <Route path="/contacte" element={<Contacte />} />
          {SECCIONS.noticies && (
            <>
              <Route path="/noticies" element={<Noticies />} />
              <Route path="/noticies/:slug" element={<NoticiaDetall />} />
            </>
          )}
          <Route path="/drac" element={<Drac />} />
          <Route path="/recursos" element={<Recursos />} />
          {/* ADMIN */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/agenda"
            element={
              <ProtectedRoute>
                <AdminAgenda />
              </ProtectedRoute>
            }
          />
          {SECCIONS.adminGaleria && (
            <Route
              path="/admin/galeria"
              element={
                <ProtectedRoute>
                  <AdminGallery />
                </ProtectedRoute>
              }
            />
          )}
          {SECCIONS.noticies && (
            <Route
              path="/admin/noticies"
              element={
                <ProtectedRoute>
                  <AdminNews />
                </ProtectedRoute>
              }
            />
          )}
          {SECCIONS.collaboradors && (
            <Route
              path="/admin/collaboradors"
              element={
                <ProtectedRoute>
                  <AdminCollaborators />
                </ProtectedRoute>
              }
            />
          )}
          {SECCIONS.merch && (
            <Route
              path="/admin/merch"
              element={
                <ProtectedRoute>
                  <AdminMerch />
                </ProtectedRoute>
              }
            />
          )}

          {/* QUALSEVOL ALTRA ADREÇA */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {!isAdminPage && <DemoBanner />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </AuthProvider>
  );
}
export default App;