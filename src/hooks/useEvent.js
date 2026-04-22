import { useMemo } from "react";
import { useEvent } from "../context/EventContext";

export function useFilteredEvents() {
  const { state } = useEvent();
  const { events, searchQuery, filterCategory, filterStatus, filterSport, sortBy } = state;

  return useMemo(() => {
    let list = [...events];

    if (filterCategory !== "semua")
      list = list.filter(e => e.category === filterCategory);

    if (filterStatus !== "semua")
      list = list.filter(e => e.status === filterStatus);

    if (filterSport !== "semua")
      list = list.filter(e => e.sport.toLowerCase().includes(filterSport.toLowerCase()));

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(e =>
        e.name.toLowerCase().includes(q) ||
        e.sport.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "date":        list.sort((a, b) => new Date(a.startDate) - new Date(b.startDate)); break;
      case "name":        list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "participants":list.sort((a, b) => b.stats.totalParticipants - a.stats.totalParticipants); break;
    }

    return list;
  }, [events, searchQuery, filterCategory, filterStatus, filterSport, sortBy]);
}

export function useEventById(id) {
  const { state } = useEvent();
  return useMemo(() => state.events.find(e => e.id === id), [state.events, id]);
}

export function useLiveEvents() {
  const { state } = useEvent();
  return useMemo(() => state.events.filter(e => e.status === "ongoing"), [state.events]);
}

export function useUpcomingEvents(limit = 5) {
  const { state } = useEvent();
  return useMemo(
    () => [...state.events]
      .filter(e => e.status === "upcoming")
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
      .slice(0, limit),
    [state.events, limit]
  );
}

export function useAllLiveMatches() {
  const { state } = useEvent();
  return useMemo(() => {
    const live = [];
    state.events.forEach(ev => {
      ev.schedule?.forEach(day => {
        day.sessions?.forEach(s => {
          if (s.status === "live") live.push({ ...s, eventName: ev.name, eventId: ev.id, eventColor: ev.color });
        });
      });
    });
    return live;
  }, [state.events]);
}

export function useEventSportsList() {
  const { state } = useEvent();
  return useMemo(
    () => ["semua", ...new Set(state.events.map(e => e.sport))],
    [state.events]
  );
}
