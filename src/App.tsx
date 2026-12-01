import { useCallback, useEffect, useState } from "react";
import {
  IonApp,
  IonButton,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonLabel,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonToolbar,
  setupIonicReact
} from "@ionic/react";
import { calendarOutline, footballOutline } from "ionicons/icons";
import { API_URL } from "./config";
import { Team, TeamKey } from "./types";
import Pitch from "./components/Pitch";
import Matches from "./components/Matches";

setupIonicReact();

type View = "lineup" | "matches";

export default function App() {
  const [teamKey, setTeamKey] = useState<TeamKey>("men");
  const [view, setView] = useState<View>("lineup");
  const [team, setTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`${API_URL}/api/teams/${teamKey}`);
      if (!res.ok) throw new Error("HTTP " + res.status);
      setTeam((await res.json()) as Team);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [teamKey]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <IonApp>
      <IonPage>
        <IonHeader>
          <IonToolbar className="bar-blue">
            <div className="title">FC BARCELONA</div>
            <IonSegment
              className="seg"
              value={teamKey}
              onIonChange={(e) => e.detail.value && setTeamKey(e.detail.value as TeamKey)}
            >
              <IonSegmentButton value="men">
                <IonLabel>Masculino</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="women">
                <IonLabel>Femenino</IonLabel>
              </IonSegmentButton>
            </IonSegment>
          </IonToolbar>
        </IonHeader>

        <IonContent>
          {loading && (
            <div className="center">
              <IonSpinner />
              <p>Cargando… el servidor puede tardar hasta un minuto en despertar.</p>
            </div>
          )}

          {!loading && error && (
            <div className="center">
              <p>No se pudo conectar con la API.</p>
              <IonButton onClick={load}>Reintentar</IonButton>
            </div>
          )}

          {!loading && !error && team && (
            <>
              <div className="coach">
                DT: <b>{team.coach}</b>
              </div>
              {view === "lineup" ? (
                <Pitch key={team.key} players={team.players} storageKey={`barca-pos-${team.key}`} />
              ) : (
                <Matches key={team.key} matches={team.matches} />
              )}
            </>
          )}
        </IonContent>

        <IonFooter>
          <IonToolbar className="bar-red">
            <IonSegment
              className="seg"
              value={view}
              onIonChange={(e) => e.detail.value && setView(e.detail.value as View)}
            >
              <IonSegmentButton value="lineup">
                <IonIcon icon={footballOutline} />
                <IonLabel>Alineación</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="matches">
                <IonIcon icon={calendarOutline} />
                <IonLabel>Partidos</IonLabel>
              </IonSegmentButton>
            </IonSegment>
          </IonToolbar>
        </IonFooter>
      </IonPage>
    </IonApp>
  );
}
