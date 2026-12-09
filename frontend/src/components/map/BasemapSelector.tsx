import type {
  BasemapKey,
} from "../../types/forage.types";

interface Props {
  basemap: BasemapKey;
  onChange: (
    key: BasemapKey
  ) => void;
}

export default function BasemapSelector({
  basemap,
  onChange,
}: Props) {
  return (
    <>
      <button
        onClick={() => onChange("dark")}
      >
        Dark
      </button>

      <button
        onClick={() => onChange("osm")}
      >
        OSM
      </button>
    </>
  );
}