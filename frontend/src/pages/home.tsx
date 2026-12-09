
import "../assets/css/home.css";

import Navbar from "../components/common/Navbar";
import GeoBg from "../components/common/GeoBg";
import Footer from "../components/common/Footer";

import HeroSection from "../components/home/HeroSection";
import KpiSection from "../components/home/KpiSection";
import LayersSection from "../components/home/LayersSection";
import ProjectsSection from "../components/home/ProjectsSection";

// import DrillCanvas from "../components/home/DrillCanvas";
// import KpiCard from "../components/home/KpiCard";
// import LayerBadge from "../components/home/LayerBadge";
// import ProjectCard from "../components/home/ProjectCard";


import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/* ─── Main Home ─── */
export default function Home() {
  const { authUser, setAuthUser } = useAuth() as any;
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuthUser(null);
    navigate("/login");
  };

  console.log("USER =", authUser);
console.log("TOKEN =", localStorage.getItem("token"));

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        
      `}</style>

      {/* Geometric background */}
      <GeoBg fullPage={true} />

      {/* Navbar */}
      <Navbar nom={authUser?.nom} onLogout={handleLogout} />

      {/* ══ HERO ══ */}
      <HeroSection authUser={authUser} />

      {/* ══ KPI STRIP ══ */}
      <KpiSection />

      {/* ══ LAYERS PANEL ══ */}
      <LayersSection />

      {/* ══ PROJECTS PREVIEW ══ */}
      <ProjectsSection />

      {/* ══ FOOTER ══ */}
      <Footer />
    </>
  );
}

/* ─── Project Card ─── */

