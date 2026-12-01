import { useState } from "react";
import { IonIcon, IonModal } from "@ionic/react";
import { personCircleOutline } from "ionicons/icons";
import { Player } from "../types";
import { ageFrom, slug } from "../utils";

function Photo({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <IonIcon icon={personCircleOutline} className="photo-icon" />;
  return (
    <img
      className="photo"
      src={`/players/${slug(name)}.png`}
      alt={name}
      onError={() => setFailed(true)}
    />
  );
}

const show = (v: string | number | null) => (v === null || v === undefined ? "—" : String(v));

export default function PlayerModal({ player, onClose }: { player: Player | null; onClose: () => void }) {
  return (
    <IonModal
      isOpen={player !== null}
      onDidDismiss={onClose}
      initialBreakpoint={0.62}
      breakpoints={[0, 0.62, 0.9]}
    >
      {player && (
        <div className="pmodal">
          <Photo key={player.name} name={player.name} />
          <h2>{player.name}</h2>
          <p className="pmodal-sub">
            {player.position} · {player.role}
          </p>
          <div className="stats">
            <div className="stat">
              <span>{show(ageFrom(player.birthDate))}</span>
              <small>Edad</small>
            </div>
            <div className="stat">
              <span>{show(player.foot)}</span>
              <small>Pierna buena</small>
            </div>
            <div className="stat">
              <span>{show(player.goals)}</span>
              <small>Goles</small>
            </div>
            <div className="stat">
              <span>{show(player.assists)}</span>
              <small>Asistencias</small>
            </div>
          </div>
        </div>
      )}
    </IonModal>
  );
}
