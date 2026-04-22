import { createContext, useContext, useReducer } from "react";
import { athletesData, scoutingData } from "../data/athleteData";

const initialState = {
  athletes: athletesData,
  scouting: scoutingData,
  searchQuery: "",
  filterSport: "semua",
  filterStatus: "semua",
  sortBy: "rank",
  selectedAthlete: null,
};

function athleteReducer(state, action) {
  switch (action.type) {

    case "SET_SEARCH":
      return { ...state, searchQuery: action.query };

    case "SET_FILTER_SPORT":
      return { ...state, filterSport: action.sport };

    case "SET_FILTER_STATUS":
      return { ...state, filterStatus: action.status };

    case "SET_SORT":
      return { ...state, sortBy: action.sortBy };

    case "SELECT_ATHLETE":
      return { ...state, selectedAthlete: action.id };

    case "DESELECT_ATHLETE":
      return { ...state, selectedAthlete: null };

    case "VERIFY_ATHLETE":
      return {
        ...state,
        athletes: state.athletes.map((a) =>
          a.id === action.id ? { ...a, verified: true } : a
        ),
      };

    case "UPDATE_ATHLETE":
      return {
        ...state,
        athletes: state.athletes.map((a) =>
          a.id === action.id ? { ...a, ...action.updates } : a
        ),
      };

    case "ADD_ATHLETE":
      return {
        ...state,
        athletes: [
          {
            ...action.athlete,
            id: Date.now(),
            verified: false,
            pelatnas: false,
            badges: ["debut_nasional"],
            performanceChart: [],
            rankHistory: [],
            matchHistory: [],
            injuries: [],
            trainingSchedule: [],
            documents: [],
            stats: { totalMatches: 0, wins: 0, losses: 0, winRate: 0, titlesWon: 0 },
          },
          ...state.athletes,
        ],
      };

    case "DELETE_ATHLETE":
      return {
        ...state,
        athletes: state.athletes.filter((a) => a.id !== action.id),
      };

    case "ADD_INJURY":
      return {
        ...state,
        athletes: state.athletes.map((a) =>
          a.id === action.athleteId
            ? { ...a, injuries: [...a.injuries, { ...action.injury, id: Date.now() }] }
            : a
        ),
      };

    case "RESOLVE_INJURY":
      return {
        ...state,
        athletes: state.athletes.map((a) =>
          a.id === action.athleteId
            ? {
                ...a,
                injuries: a.injuries.map((inj) =>
                  inj.id === action.injuryId ? { ...inj, status: "sembuh" } : inj
                ),
              }
            : a
        ),
      };

    case "UPLOAD_DOCUMENT":
      return {
        ...state,
        athletes: state.athletes.map((a) =>
          a.id === action.athleteId
            ? {
                ...a,
                documents: [
                  ...a.documents,
                  { ...action.doc, id: Date.now(), status: "pending", date: new Date().toISOString().split("T")[0] },
                ],
              }
            : a
        ),
      };

    case "VERIFY_DOCUMENT":
      return {
        ...state,
        athletes: state.athletes.map((a) =>
          a.id === action.athleteId
            ? {
                ...a,
                documents: a.documents.map((d) =>
                  d.id === action.docId ? { ...d, status: "verified" } : d
                ),
              }
            : a
        ),
      };

    case "UPDATE_SCOUTING_STATUS":
      return {
        ...state,
        scouting: state.scouting.map((s) =>
          s.id === action.id ? { ...s, status: action.status } : s
        ),
      };

    case "ADD_SCOUTING":
      return {
        ...state,
        scouting: [
          { ...action.scout, id: Date.now(), status: "pending", scoutDate: new Date().toISOString().split("T")[0] },
          ...state.scouting,
        ],
      };

    default:
      return state;
  }
}

const AthleteContext = createContext(null);

export function AthleteProvider({ children }) {
  const [state, dispatch] = useReducer(athleteReducer, initialState);
  return (
    <AthleteContext.Provider value={{ state, dispatch }}>
      {children}
    </AthleteContext.Provider>
  );
}

export const useAthlete = () => {
  const ctx = useContext(AthleteContext);
  if (!ctx) throw new Error("useAthlete must be used inside AthleteProvider");
  return ctx;
};
