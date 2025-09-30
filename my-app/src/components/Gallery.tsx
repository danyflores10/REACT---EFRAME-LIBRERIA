import DestinationCard from "./DestinationCard";

export type CardId = "paris" | "machu" | null;

type Props = {
  open: CardId;
  setOpen: (id: CardId) => void;
};

export default function Gallery({ open, setOpen }: Props) {
  return (
    <div className="overlay-center">
      <DestinationCard
        id="paris"
        title="París, Francia"
        img="/paris.jpg"
        open={open === "paris"}
        onToggle={() => setOpen(open === "paris" ? null : "paris")}
      />
      <DestinationCard
        id="machu"
        title="Machu Picchu, Perú"
        img="/machupicho.jpg"
        open={open === "machu"}
        onToggle={() => setOpen(open === "machu" ? null : "machu")}
      />
    </div>
  );
}
