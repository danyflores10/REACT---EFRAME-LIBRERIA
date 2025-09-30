type Props = {
  rotY: number;
  setRotY: React.Dispatch<React.SetStateAction<number>>;
};

export default function Controls({ rotY, setRotY }: Props) {
  return (
    <div className="controls">
      <button className="btn" onClick={() => setRotY((y) => (y - 15 + 360) % 360)} title="← 15°">
        ⟲
      </button>
      <button className="btn" onClick={() => setRotY(0)} title="Centrar">
        ⊙
      </button>
      <button className="btn" onClick={() => setRotY((y) => (y + 15) % 360)} title="→ 15°">
        ⟳
      </button>
      <span className="angle">Ángulo: {Math.round(rotY)}°</span>
    </div>
  );
}
