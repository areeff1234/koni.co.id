import { createContext, useContext, useReducer } from "react";
import { sportsData } from "../data/sportsData";

const initialState = {
  sports: sportsData,
  searchQuery: "",
  filterStatus: "semua",
  sortBy: "medals",
  selectedSport: null,
};

function sportsReducer(state, action) {
  switch (action.type) {

    case "SET_SEARCH":
      return { ...state, searchQuery: action.query };

    case "SET_FILTER_STATUS":
      return { ...state, filterStatus: action.status };

    case "SET_SORT":
      return { ...state, sortBy: action.sortBy };

    case "SELECT_SPORT":
      return { ...state, selectedSport: action.id };

    case "DESELECT_SPORT":
      return { ...state, selectedSport: null };

    case "UPDATE_SPORT":
      return {
        ...state,
        sports: state.sports.map((s) =>
          s.id === action.id ? { ...s, ...action.updates } : s
        ),
      };

    case "ADD_EVENT_TO_SPORT":
      return {
        ...state,
        sports: state.sports.map((s) =>
          s.id === action.sportId
            ? {
                ...s,
                recentEvents: [
                  ...s.recentEvents,
                  { ...action.event, id: Date.now(), status: "upcoming", medalsWon: null },
                ],
              }
            : s
        ),
      };

    default:
      return state;
  }
}

const SportsContext = createContext(null);

export function SportsProvider({ children }) {
  const [state, dispatch] = useReducer(sportsReducer, initialState);
  return (
    <SportsContext.Provider value={{ state, dispatch }}>
      {children}
    </SportsContext.Provider>
  );
}

export const useSports = () => {
  const ctx = useContext(SportsContext);
  if (!ctx) throw new Error("useSports must be used inside SportsProvider");
  return ctx;
};
