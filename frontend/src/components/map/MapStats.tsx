interface Props {
  total: number;
  totalOk: number;
}

export default function MapStats({
  total,
  totalOk,
}: Props) {
  return (
    <div
      style={{
        padding: "18px 22px",
        borderTop:
          "1px solid rgba(139,92,246,0.18)",
        background:
          "rgba(124,58,237,0.06)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: 12,
        }}
      >
        <StatCard
          value={total}
          label="Forages totaux"
          color="#fff"
        />

        <StatCard
          value={totalOk}
          label="Fonctionnels"
          color="#22c55e"
        />
      </div>
    </div>
  );
}

function StatCard({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: string;
}) {
  return (
    <div
      style={{
        background:
          "rgba(255,255,255,0.04)",
        border:
          "1px solid rgba(139,92,246,0.18)",
        borderRadius: 10,
        padding: "10px 12px",
      }}
    >
      <div
        style={{
          fontWeight: 800,
          fontSize: "1.3rem",
          color,
        }}
      >
        {value}
      </div>

      <div
        style={{
          fontSize: ".68rem",
          color:
            "rgba(226,232,240,0.55)",
        }}
      >
        {label}
      </div>
    </div>
  );
}