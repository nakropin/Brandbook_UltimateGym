import Image from "next/image";
import FloorplanInfo from "@/components/FloorplanInfo";

const FLOORPLAN_URL = "/floorplan/barbellou.html";

export default function FloorplanBarbellou() {
  const headline = "font-akzidenz-condensed font-bold text-2xl";

  return (
    <div>
      <h1 className={headline}>Floorplan: Barbellou</h1>
      <div className="flex flex-row gap-4 items-center">
        <div>
          <a href={FLOORPLAN_URL} target="_blank" rel="noopener noreferrer">
            <Image
              src="/floorplan/barbellou_draufsicht.png"
              alt="Floorplan Barbellou, Draufsicht"
              width={800}
              height={676}
              className="flex-1"
            />
          </a>
        </div>
        <div className="flex-2 flex flex-col gap-4">
          <FloorplanInfo name="Deckenhöhe" height="ca. 3,2m (geschätzt)" />
          <FloorplanInfo name="Grundfläche" height="ca. 16m × 13m (geschätzt)" />
          <div>
            <h2 className={headline}>3D-Ansicht</h2>
            <p>
              Drehplanung mit Kameras, Brennweiten und Messwerkzeug. Maße aus
              Fotos geschätzt, vor dem Dreh nachmessen.
            </p>
            <a
              href={FLOORPLAN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 underline font-bold"
            >
              3D-Floorplan öffnen
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
