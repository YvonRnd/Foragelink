type Entity = "forages" | "villages" | "fokotany" | "ahp" | "statuts";

interface Props {
  active: Entity;
  onChange: (e: Entity) => void;
  counts: Record<Entity, number>;
}

const ITEMS: { key: Entity; label: string; icon: string; color: string }[] = [
  { key: "forages",  label: "Forages",  icon: "⛏️",  color: "#7c3aed" },
  { key: "villages", label: "Villages", icon: "🏘️",  color: "#06b6d4" },
  { key: "fokotany", label: "Fokotany", icon: "🗺️",  color: "#10b981" },
  { key: "ahp",      label: "AHP",      icon: "📊",  color: "#f59e0b" },
  { key: "statuts",  label: "Statuts",  icon: "🏷️",  color: "#ec4899" },
];

export default function AdminSidebar({ active, onChange, counts }: Props) {
  return (
    <aside style={{
      width: 240, flexShrink: 0,
      background: "rgba(13,12,30,0.95)",
      borderRight: "1px solid rgba(139,92,246,0.15)",
      padding: "28px 16px",
      display: "flex", flexDirection: "column", gap: 6,
    }}>
      <p style={{
        margin: "0 0 18px 8px", fontSize: "0.7rem", fontWeight: 700,
        letterSpacing: "0.1em", color: "rgba(167,139,250,0.6)",
        textTransform: "uppercase",
      }}>
        Entités
      </p>

      {ITEMS.map(item => {
        const isActive = active === item.key;
        return (
          <button key={item.key} onClick={() => onChange(item.key)}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "11px 14px", borderRadius: 10, cursor: "pointer",
              border: isActive ? `1px solid ${item.color}40` : "1px solid transparent",
              background: isActive ? `${item.color}15` : "transparent",
              transition: "all 0.2s", textAlign: "left", width: "100%",
            }}
          >
            <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
            <span style={{
              flex: 1, fontSize: "0.88rem", fontWeight: isActive ? 600 : 500,
              color: isActive ? "#e2e8f0" : "rgba(226,232,240,0.55)",
              fontFamily: "'Space Grotesk', sans-serif",
            }}>
              {item.label}
            </span>
            <span style={{
              fontSize: "0.72rem", fontWeight: 700, padding: "2px 8px",
              borderRadius: 20, background: isActive ? `${item.color}30` : "rgba(255,255,255,0.06)",
              color: isActive ? item.color : "rgba(255,255,255,0.3)",
            }}>
              {counts[item.key] ?? 0}
            </span>
          </button>
        );
      })}
    </aside>
  );
}