import {
  STATUS_COLORS,
  STATUS_LABELS,
} from "../../types/forage.types";

export default function MapLegend() {
  return (
    <div style={{ padding: "14px 22px" }}>
      {Object.entries(
        STATUS_LABELS
      ).map(([key, label]) => (
        <div
          key={key}
          style={{
            display: "flex",
            gap: 10,
            marginBottom: 8,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background:
                STATUS_COLORS[
                  key as keyof typeof STATUS_COLORS
                ],
            }}
          />

          {label}
        </div>
      ))}
    </div>
  );
}