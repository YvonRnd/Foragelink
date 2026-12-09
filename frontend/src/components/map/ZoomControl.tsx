interface Props {
  zoomIn: () => void;
  zoomOut: () => void;
}

export default function ZoomControl({
  zoomIn,
  zoomOut
}: Props) {
  return (
    <div className="zoom-control">
      <button onClick={zoomIn}>+</button>
      <button onClick={zoomOut}>−</button>
    </div>
  );
}