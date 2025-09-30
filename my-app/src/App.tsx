import "aframe";
import { useEffect, useState } from "react";
import "./App.css";

type CardId = "paris" | "machu" | null;

export default function App() {
  // Ángulo horizontal del fondo (en grados). Si “se ve a 340”, empieza en 340.
  const [rotY, setRotY] = useState<number>(340);
  const [open, setOpen] = useState<CardId>(null);

  // Soporte con flechas del teclado
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setRotY((y) => (y - 15 + 360) % 360);
      if (e.key === "ArrowRight") setRotY((y) => (y + 15) % 360);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      {/* ===== Fondo 360° ===== */}
      <a-scene
        renderer="antialias: true"
        vr-mode-ui="enabled: false"
        embedded
        style={{ position: "fixed", inset: 0, zIndex: -1 }}
      >
        <a-assets>
          <img id="bg" src="/imagenReact.jpg" crossOrigin="anonymous" />
        </a-assets>

        {/* Ajusta el ángulo con el estado rotY */}
        <a-sky src="#bg" rotation={`0 ${rotY} 0`}></a-sky>

        {/* Cámara (puedes mover con el mouse si quieres) */}
        <a-entity camera look-controls position="0 1.6 0"></a-entity>
      </a-scene>

      {/* ===== Controles para girar el fondo ===== */}
      <div className="controls">
        <button
          className="btn"
          onClick={() => setRotY((y) => (y - 15 + 360) % 360)}
          title="Girar 15° a la izquierda (←)"
        >
          ⟲
        </button>
        <button
          className="btn"
          onClick={() => setRotY(0)}
          title="Centrar (0°)"
        >
          ⊙
        </button>
        <button
          className="btn"
          onClick={() => setRotY((y) => (y + 15) % 360)}
          title="Girar 15° a la derecha (→)"
        >
          ⟳
        </button>
        <span className="angle">Ángulo: {Math.round(rotY)}°</span>
      </div>

      {/* ===== Imágenes pequeñas al centro ===== */}
      <div className="overlay-center">
        {/* París */}
        <div
          className={`card ${open === "paris" ? "open" : ""}`}
          onClick={() => setOpen(open === "paris" ? null : "paris")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setOpen(open === "paris" ? null : "paris")}
        >
          <img src="/paris.jpg" alt="París, Francia" className="card__img" />
          {open === "paris" && (
            <div className="card__desc">
              <h3>París, Francia</h3>
              <p>
                Ciudad de la Luz: Torre Eiffel, el Sena y bulevares históricos con
                una atmósfera romántica inconfundible.
              </p>
              <span className="hint">Click para cerrar</span>
            </div>
          )}
        </div>

        {/* Machu Picchu */}
        <div
          className={`card ${open === "machu" ? "open" : ""}`}
          onClick={() => setOpen(open === "machu" ? null : "machu")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setOpen(open === "machu" ? null : "machu")}
        >
          <img src="/machupicho.jpg" alt="Machu Picchu, Perú" className="card__img" />
          {open === "machu" && (
            <div className="card__desc">
              <h3>Machu Picchu, Perú</h3>
              <p>
                Maravilla del mundo y santuario inca entre montañas andinas, envuelto
                en historia y paisajes espectaculares.
              </p>
              <span className="hint">Click para cerrar</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
