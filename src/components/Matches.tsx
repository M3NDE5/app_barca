import { useState } from "react";
import { IonDatetime, IonItem, IonLabel, IonList, IonListHeader, IonNote } from "@ionic/react";
import { Match } from "../types";
import { dayKey, formatDay, formatTime, hasTime } from "../utils";

const venue = (m: Match) => (m.home === null ? "" : m.home ? "Local" : "Visitante");

function MatchItem({ m }: { m: Match }) {
  return (
    <IonItem>
      <IonLabel>
        <h2>{m.opponent}</h2>
        <p>
          {formatDay(m.date)}
          {hasTime(m.date) ? ` · ${formatTime(m.date)}` : ""}
        </p>
        <p>
          {m.competition}
          {venue(m) ? ` · ${venue(m)}` : ""}
        </p>
      </IonLabel>
    </IonItem>
  );
}

export default function Matches({ matches }: { matches: Match[] }) {
  const [selected, setSelected] = useState<string | undefined>(
    matches[0] ? dayKey(matches[0].date) : undefined
  );

  const highlighted = matches.map((m) => ({
    date: dayKey(m.date),
    textColor: "#ffffff",
    backgroundColor: "#a50044"
  }));
  const ofDay = matches.filter((m) => dayKey(m.date) === selected);

  return (
    <>
      <IonDatetime
        presentation="date"
        locale="es-ES"
        firstDayOfWeek={1}
        value={selected}
        highlightedDates={highlighted}
        onIonChange={(e) => {
          const v = e.detail.value;
          if (typeof v === "string") setSelected(v.slice(0, 10));
        }}
        style={{ margin: "0 auto" }}
      />

      <IonList inset>
        <IonListHeader>
          <IonLabel>Partido del día</IonLabel>
        </IonListHeader>
        {ofDay.length > 0 ? (
          ofDay.map((m) => <MatchItem key={m.date + m.opponent} m={m} />)
        ) : (
          <IonItem>
            <IonNote>No hay partido este día</IonNote>
          </IonItem>
        )}
      </IonList>

      <IonList inset>
        <IonListHeader>
          <IonLabel>Próximos partidos</IonLabel>
        </IonListHeader>
        {matches.map((m) => (
          <MatchItem key={m.date + m.opponent} m={m} />
        ))}
      </IonList>
    </>
  );
}
