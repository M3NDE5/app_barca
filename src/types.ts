export type TeamKey = "men" | "women";
export type Role = "POR" | "LD" | "DFC" | "LI" | "MCD" | "MC" | "MCO" | "EXD" | "EXI" | "DEL";

export interface Player {
  name: string;
  position: "Portero" | "Defensa" | "Centrocampista" | "Delantero";
  role: Role;
  birthDate: string | null;
  foot: "Derecha" | "Izquierda" | "Ambas" | null;
  goals: number | null;
  assists: number | null;
}

export interface Match {
  date: string;
  opponent: string;
  competition: string;
  home: boolean | null;
}

export interface Team {
  key: TeamKey;
  name: string;
  coach: string;
  players: Player[];
  matches: Match[];
}
