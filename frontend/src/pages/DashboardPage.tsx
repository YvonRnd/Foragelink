import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/home.css";
import "../assets/css/dashboard.css";

import Navbar from "../components/common/Navbar";
import GeoBg from "../components/common/GeoBg";
import Footer from "../components/common/Footer";
import { useAuth } from "../context/AuthContext";
import { FORAGES } from "../data/forages";
import { forageService } from "../services/forageService";
import type { Forage } from "../types/forage.types";
import { normalizeStatus } from "../types/forage.types";

function fmt(value: number, digits = 0) {
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(Number.isFinite(value) ? value : 0);
}

export default function DashboardPage() {
  const { authUser, setAuthUser } = useAuth();
  const navigate = useNavigate();
  const [forages, setForages] = useState<Forage[]>(FORAGES);
  const [source, setSource] = useState("Mode demonstration");

  useEffect(() => {
    let mounted = true;

    forageService
      .getAll()
      .then((data: Forage[]) => {
        if (!mounted || !Array.isArray(data) || data.length === 0) return;
        setForages(data);
        setSource("Base topo connectee");
      })
      .catch(() => setSource("Mode demonstration"));

    return () => {
      mounted = false;
    };
  }, []);

  const stats = useMemo(() => {
    const total = forages.length;
    const ok = forages.filter((f) => normalizeStatus(f.statut) === "ok").length;
    const warn = forages.filter((f) => normalizeStatus(f.statut) === "warn").length;
    const bad = forages.filter((f) => normalizeStatus(f.statut) === "bad").length;
    const debit = forages.reduce((s, f) => s + Number(f.debit || 0), 0);
    const depth = total
      ? forages.reduce((s, f) => s + Number(f.profondeur || 0), 0) / total
      : 0;
    const villages = new Set(forages.map((f) => f.nom_village).filter(Boolean));
    const health = total ? Math.round((ok / total) * 100) : 0;

    const priority = [...forages]
      .sort((a, b) => Number(b.ahp_valeur || 0) - Number(a.ahp_valeur || 0))
      .slice(0, 5);

    const recent = [...forages]
      .sort(
        (a, b) =>
          new Date(b.date_insertion).getTime() -
          new Date(a.date_insertion).getTime()
      )
      .slice(0, 4);

    const villageStats = Array.from(villages)
      .map((name) => {
        const items = forages.filter((f) => f.nom_village === name);
        return {
          name,
          count: items.length,
          debit: items.reduce((s, f) => s + Number(f.debit || 0), 0),
        };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);

    return { total, ok, warn, bad, debit, depth, villages, health, priority, recent, villageStats };
  }, [forages]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthUser(null);
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <GeoBg fullPage />
      <Navbar nom={authUser?.nom} onLogout={logout} activeLink="Tableau de Bord" />

      <main className="dashboard-shell">
        <section className="dashboard-hero">
          <div>
            <div className="dashboard-eyebrow">
              <span />
              {source}
            </div>

            <h1>Tableau de bord forage et decision territoriale</h1>

            <p>
              Suivez les forages, les debits, les statuts terrain et les priorites
              AHP dans une vue claire, professionnelle et compatible avec votre SIG.
            </p>

            <div className="dashboard-actions">
              <button onClick={() => navigate("/map")}>Ouvrir la carte</button>
              <button className="secondary" onClick={() => navigate("/data")}>
                Gerer les donnees
              </button>
            </div>
          </div>

          <aside className="dashboard-health">
            <span>Etat global</span>
            <strong>{stats.health}%</strong>
            <div
              className="health-ring"
              style={{
                background: `conic-gradient(#10b981 ${stats.health * 3.6}deg, rgba(255,255,255,0.08) 0deg)`,
              }}
            >
              <div>
                <b>{stats.ok}</b>
                <small>sites OK</small>
              </div>
            </div>

            <div className="status-grid">
              <span><i className="ok" /> Fonctionnels {stats.ok}</span>
              <span><i className="warn" /> Construction {stats.warn}</span>
              <span><i className="bad" /> En panne {stats.bad}</span>
            </div>
          </aside>
        </section>

        <section className="dashboard-kpis">
          <article>
            <span>Forages suivis</span>
            <strong>{stats.total}</strong>
            <small>{stats.villages.size} villages couverts</small>
          </article>

          <article>
            <span>Debit cumule</span>
            <strong>{fmt(stats.debit, 1)} m3/h</strong>
            <small>Capacite estimee du reseau</small>
          </article>

          <article>
            <span>Profondeur moyenne</span>
            <strong>{fmt(stats.depth, 1)} m</strong>
            <small>Base sur les forages actifs</small>
          </article>

          <article>
            <span>Disponibilite</span>
            <strong>{stats.health}%</strong>
            <small>{stats.bad} site(s) a surveiller</small>
          </article>
        </section>

        <section className="dashboard-grid">
          <article className="dashboard-card">
            <div className="card-title">
              <span>Priorite AHP</span>
              <h2>Sites a suivre</h2>
            </div>

            <div className="priority-list">
              {stats.priority.map((site, index) => (
                <div className="priority-row" key={site.id_forage}>
                  <b>{index + 1}</b>
                  <div>
                    <strong>{site.nom_forage}</strong>
                    <span>{site.nom_village}</span>
                  </div>
                  <em>{site.ahp_classe || "-"} / {fmt(Number(site.ahp_valeur || 0), 1)}</em>
                </div>
              ))}
            </div>
          </article>

          <article className="dashboard-card">
            <div className="card-title">
              <span>Territoire</span>
              <h2>Villages les plus couverts</h2>
            </div>

            <div className="bar-list">
              {stats.villageStats.map((village) => (
                <div className="bar-row" key={village.name}>
                  <div>
                    <strong>{village.name}</strong>
                    <span>{fmt(village.debit, 1)} m3/h</span>
                  </div>
                  <em>{village.count}</em>
                </div>
              ))}
            </div>
          </article>

          <article className="dashboard-card wide">
            <div className="card-title">
              <span>Activite recente</span>
              <h2>Derniers forages enregistres</h2>
            </div>

            <div className="recent-list">
              {stats.recent.map((site) => (
                <div className="recent-row" key={site.id_forage}>
                  <i className={normalizeStatus(site.statut)} />
                  <div>
                    <strong>{site.nom_forage}</strong>
                    <span>{site.nom_village} - {site.date_insertion}</span>
                  </div>
                  <em>{fmt(Number(site.profondeur || 0))} m</em>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
}