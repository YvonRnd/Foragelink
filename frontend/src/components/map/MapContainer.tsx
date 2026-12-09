import React from "react";

interface Props {
  mapRef: React.RefObject<HTMLDivElement>;
}

export default function MapContainer({
  mapRef,
}: Props) {
  return (
    <div
      ref={mapRef}
      style={{
        flex: 1,
        height: "100%",
      }}
    />
  );
}