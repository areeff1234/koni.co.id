import { createContext, useContext, useReducer } from "react";
import { eventsData, officialsData } from "../data/eventData";

const initialState = {
  events:    eventsData,
  officials: officialsData,
  searchQuery: "",
  filterCategory: "semua",
  filterStatus:   "semua",
  filterSport:    "semua",
  sortBy: "date",
  liveScores: {},   // eventId -> { matchId -> live update }
};

function eventReducer(state, action) {
  switch (action.type) {

    // ── FILTERS ────────────────────────────────────────────
    case "SET_SEARCH":   return { ...state, searchQuery: action.query };
    case "SET_FILTER_CATEGORY": return { ...state, filterCategory: action.category };
    case "SET_FILTER_STATUS":   return { ...state, filterStatus: action.status };
    case "SET_FILTER_SPORT":    return { ...state, filterSport: action.sport };
    case "SET_SORT":     return { ...state, sortBy: action.sortBy };

    // ── EVENT CRUD ─────────────────────────────────────────
    case "ADD_EVENT":
      return {
        ...state,
        events: [
          {
            ...action.event,
            id:           Date.now(),
            status:       "upcoming",
            stats:        { totalParticipants: 0, totalMatches: 0, matchesCompleted: 0, countries: 1, registeredTickets: 0, maxTickets: action.event.capacity || 1000 },
            participants: [],
            schedule:     [],
            bracket:      null,
            results:      [],
            officials:    [],
            tickets:      action.event.tickets || [],
          },
          ...state.events,
        ],
      };

    case "UPDATE_EVENT":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.id ? { ...e, ...action.updates } : e
        ),
      };

    case "DELETE_EVENT":
      return { ...state, events: state.events.filter(e => e.id !== action.id) };

    case "SET_EVENT_STATUS":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.id ? { ...e, status: action.status } : e
        ),
      };

    // ── PARTICIPANTS ───────────────────────────────────────
    case "REGISTER_PARTICIPANT":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.eventId
            ? {
                ...e,
                participants: [
                  ...e.participants,
                  { ...action.participant, id: Date.now(), status: "pending" },
                ],
                stats: { ...e.stats, totalParticipants: e.stats.totalParticipants + 1 },
              }
            : e
        ),
      };

    case "UPDATE_PARTICIPANT_STATUS":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.eventId
            ? {
                ...e,
                participants: e.participants.map(p =>
                  p.id === action.participantId ? { ...p, status: action.status } : p
                ),
              }
            : e
        ),
      };

    // ── TICKETS ────────────────────────────────────────────
    case "BUY_TICKET":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.eventId
            ? {
                ...e,
                tickets: e.tickets.map(t =>
                  t.id === action.ticketId
                    ? { ...t, available: Math.max(0, t.available - action.qty) }
                    : t
                ),
                stats: { ...e.stats, registeredTickets: e.stats.registeredTickets + action.qty },
              }
            : e
        ),
      };

    // ── LIVE SCORE ─────────────────────────────────────────
    case "UPDATE_LIVE_SCORE":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.eventId
            ? {
                ...e,
                schedule: e.schedule.map(day => ({
                  ...day,
                  sessions: day.sessions.map(s =>
                    s.id === action.matchId
                      ? { ...s, ...action.updates }
                      : s
                  ),
                })),
              }
            : e
        ),
      };

    case "SET_MATCH_RESULT":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.eventId
            ? {
                ...e,
                schedule: e.schedule.map(day => ({
                  ...day,
                  sessions: day.sessions.map(s =>
                    s.id === action.matchId
                      ? { ...s, status: "completed", winner: action.winner, scoreA: action.score }
                      : s
                  ),
                })),
                stats: {
                  ...e.stats,
                  matchesCompleted: e.stats.matchesCompleted + 1,
                },
              }
            : e
        ),
      };

    // ── OFFICIALS ──────────────────────────────────────────
    case "ASSIGN_OFFICIAL":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.eventId && !e.officials.includes(action.officialId)
            ? { ...e, officials: [...e.officials, action.officialId] }
            : e
        ),
      };

    case "REMOVE_OFFICIAL":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.eventId
            ? { ...e, officials: e.officials.filter(id => id !== action.officialId) }
            : e
        ),
      };

    case "ADD_OFFICIAL":
      return {
        ...state,
        officials: [
          { ...action.official, id: Date.now(), status: "aktif" },
          ...state.officials,
        ],
      };

    // ── RESULTS ────────────────────────────────────────────
    case "UPLOAD_RESULT":
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.eventId
            ? {
                ...e,
                results: e.results.some(r => r.discipline === action.result.discipline)
                  ? e.results.map(r => r.discipline === action.result.discipline ? { ...r, ...action.result } : r)
                  : [...e.results, action.result],
              }
            : e
        ),
      };

    default:
      return state;
  }
}

const EventContext = createContext(null);

export function EventProvider({ children }) {
  const [state, dispatch] = useReducer(eventReducer, initialState);
  return (
    <EventContext.Provider value={{ state, dispatch }}>
      {children}
    </EventContext.Provider>
  );
}

export const useEvent = () => {
  const ctx = useContext(EventContext);
  if (!ctx) throw new Error("useEvent must be inside EventProvider");
  return ctx;
};
