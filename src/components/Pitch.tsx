import { useEffect, useRef, useState } from "react";
import { IonButton, IonItem, IonLabel, IonList, IonListHeader } from "@ionic/react";
import { Player, Role } from "../types";
import { lastName } from "../utils";
import PlayerModal from "./PlayerModal";

interface Slot {
  id: string;
  accept: Role[];
  x: number;
  y: number;
}

// Formación 4-3-3. El orden del arreglo es el orden en que se llenan los puestos.
const FORMATION: Slot[] = [
  { id: "POR", accept: ["POR"], x: 50, y: 90 },
  { id: "DFC1", accept: ["DFC"], x: 38, y: 74 },
  { id: "DFC2", accept: ["DFC"], x: 62, y: 74 },
  { id: "LD", accept: ["LD", "DFC"], x: 86, y: 72 },
  { id: "LI", accept: ["LI", "DFC"], x: 14, y: 72 },
  { id: "EXI", accept: ["EXI", "EXD"], x: 18, y: 22 },
  { id: "EXD", accept: ["EXD", "EXI"], x: 82, y: 22 },
  { id: "DEL", accept: ["DEL", "MCO"], x: 50, y: 15 },
  { id: "MCD", accept: ["MCD", "MC"], x: 50, y: 57 },
  { id: "MC1", accept: ["MC", "MCO", "MCD"], x: 28, y: 43 },
  { id: "MC2", accept: ["MC", "MCO", "MCD"], x: 72, y: 43 }
];

function buildLineup(players: Player[]) {
  const used = new Set<string>();
  const placed = FORMATION.map((slot) => {
    let found: Player | undefined;
    for (const role of slot.accept) {
      found = players.find((p) => p.role === role && !used.has(p.name));
      if (found) break;
    }
    if (found) used.add(found.name);
    return { slot, player: found };
  });
  const bench = players.filter((p) => !used.has(p.name));
  return { placed, bench };
}

type Pos = { x: number; y: number };
type PosMap = Record<string, Pos>;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function loadPositions(key: string): PosMap {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "{}") as PosMap;
  } catch {
    return {};
  }
}

export default function Pitch({ players, storageKey }: { players: Player[]; storageKey: string }) {
  const { placed, bench } = buildLineup(players);
  const [selected, setSelected] = useState<Player | null>(null);
  const [custom, setCustom] = useState<PosMap>(() => loadPositions(storageKey));
  const pitchRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ name: string; sx: number; sy: number; moved: boolean } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(custom));
    } catch {
      /* sin almacenamiento: las posiciones no se guardan */
    }
  }, [custom, storageKey]);

  const onDown = (e: React.PointerEvent<HTMLDivElement>, p: Player) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { name: p.name, sx: e.clientX, sy: e.clientY, moved: false };
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = pitchRef.current;
    if (!d || !el) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
    d.moved = true;
    const r = el.getBoundingClientRect();
    const x = clamp(((e.clientX - r.left) / r.width) * 100, 5, 95);
    const y = clamp(((e.clientY - r.top) / r.height) * 100, 4, 96);
    setCustom((prev) => ({ ...prev, [d.name]: { x, y } }));
  };

  const onUp = (p: Player) => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) setSelected(p); // toque simple: abrir estadísticas
  };

  return (
    <>
      <div className="pitch" ref={pitchRef}>
        <div className="pitch-line-mid" />
        <div className="pitch-circle" />
        <div className="pitch-box pitch-box-top" />
        <div className="pitch-box pitch-box-bottom" />
        {placed.map(({ slot, player }) => {
          const pos = (player && custom[player.name]) || { x: slot.x, y: slot.y };
          return (
            <div
              key={slot.id}
              className={player ? "player player-click" : "player"}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              onPointerDown={(e) => player && onDown(e, player)}
              onPointerMove={onMove}
              onPointerUp={() => player && onUp(player)}
              onPointerCancel={() => (drag.current = null)}
            >
              <div className={player ? "dot" : "dot dot-empty"}>{player ? player.role : "?"}</div>
              <div className="player-name">{player ? lastName(player.name) : "Vacante"}</div>
            </div>
          );
        })}
      </div>

      <div className="pitch-help">
        <small>Arrastra a un jugador para moverlo. Toca para ver sus estadísticas.</small>
        <IonButton size="small" fill="outline" onClick={() => setCustom({})}>
          Restablecer posiciones
        </IonButton>
      </div>

      {bench.length > 0 && (
        <IonList inset>
          <IonListHeader>
            <IonLabel>Suplentes</IonLabel>
          </IonListHeader>
          {bench.map((p) => (
            <IonItem key={p.name} button onClick={() => setSelected(p)}>
              <IonLabel>{p.name}</IonLabel>
              <IonLabel slot="end" color="medium">{p.role}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      )}
      <PlayerModal player={selected} onClose={() => setSelected(null)} />
    </>
  );
}
