
function LayerBadge({ color, label, depth }: { color: string; label: string; depth: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10,
      padding: "8px 12px", borderRadius: 10,
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.07)" }}>
      <div style={{ width: 10, height: 10, borderRadius: 3, background: color, flexShrink: 0 }} />
      <span style={{ flex: 1, fontSize: "0.82rem", color: "rgba(226,232,240,0.8)" }}>{label}</span>
      <span style={{ fontSize: "0.75rem", fontFamily: "monospace",
        color: "rgba(148,163,184,0.7)" }}>{depth}</span>
    </div>
  );
}

export default LayerBadge;