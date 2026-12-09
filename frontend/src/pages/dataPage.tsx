import { useState } from "react";
import Navbar from "../components/common/Navbar";
import GeoBg from "../components/common/GeoBg";
import AdminSidebar  from "../components/data/AdminSidebar";
import ForageTable   from "../components/data/forages/ForageTable";
import VillageTable  from "../components/data/villages/VillageTable";
import FokotanyTable from "../components/data/fokotany/FokotanyTable";
import AhpTable      from "../components/data/ahp/AhpTable";
import StatutTable   from "../components/data/statuts/StatutTable";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

type Entity = "forages" | "villages" | "fokotany" | "ahp" | "statuts";

export default function DataPage() {
  const { authUser, setAuthUser } = useAuth();
  const navigate = useNavigate();
  const [active, setActive] = useState<Entity>("forages");
  const [counts, setCounts] = useState({
    forages: 0, villages: 0, fokotany: 0, ahp: 0, statuts: 0,
  });

  const handleLogout = () => { setAuthUser(null); navigate("/login"); };
  const updateCount = (entity: Entity) => (n: number) =>
    setCounts(p => ({ ...p, [entity]: n }));

  const TITLES: Record<Entity, string> = {
    forages:  "Gestion des Forages",
    villages: "Gestion des Villages",
    fokotany: "Gestion des Fokotany",
    ahp:      "Table AHP",
    statuts:  "Table Statuts",
  };

  return (
    <div style={{
      margin: 0, background: "#060514", color: "#e2e8f0",
      fontFamily: "'Space Grotesk', sans-serif",
      height: "100vh", overflow: "hidden",
    }}>
      <GeoBg />
      <Navbar nom={authUser?.nom} onLogout={handleLogout} activeLink="Données" />

      <div style={{ display: "flex", height: "100vh", paddingTop: 62 }}>

        <AdminSidebar active={active} onChange={setActive} counts={counts} />

        <main style={{
          flex: 1, padding: "32px 36px", overflowY: "auto",
          display: "flex", flexDirection: "column", gap: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h1 style={{
                margin: 0, fontSize: "1.6rem", fontWeight: 800,
                fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#e2e8f0",
              }}>
                {TITLES[active]}
              </h1>
              <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
                Base de données · topo
              </p>
            </div>
          </div>

          {active === "forages"  && <ForageTable   onCountChange={updateCount("forages")}  />}
          {active === "villages" && <VillageTable  onCountChange={updateCount("villages")} />}
          {active === "fokotany" && <FokotanyTable onCountChange={updateCount("fokotany")} />}
          {active === "ahp"      && <AhpTable      onCountChange={updateCount("ahp")}      />}
          {active === "statuts"  && <StatutTable   onCountChange={updateCount("statuts")}  />}
        </main>

      </div>
    </div>
  );
}