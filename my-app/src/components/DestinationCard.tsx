type CardId = "paris" | "machu";

type Props = {
  id: CardId;
  title: string;
  img: string;
  open: boolean;
  onToggle: () => void;
};

export default function DestinationCard({ title, img, open, onToggle }: Props) {
  return (
    <div
      className={`card ${open ? "open" : ""}`}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onToggle()}
    >
      <img src={img} alt={title} className="card__img" />
      {open && (
        <div className="card__desc">
          <h3>{title}</h3>
          <p>
            {title.startsWith("París")
              ? "Ciudad de la Luz: Torre Eiffel, el Sena y bulevares históricos con una atmósfera romántica."
              : "Maravilla del mundo y santuario inca entre montañas andinas, lleno de historia y paisajes espectaculares."}
          </p>
          <span className="hint">Click para cerrar</span>
        </div>
      )}
    </div>
  );
}
