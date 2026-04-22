import { useMemo } from "react";
import { useAthlete } from "../context/AthleteContext";

export function useFilteredAthletes() {
  const { state } = useAthlete();
  const { athletes, searchQuery, filterSport, filterStatus, sortBy } = state;

  return useMemo(() => {
    let list = [...athletes];

    if (filterSport !== "semua") {
      list = list.filter((a) => a.sport.toLowerCase() === filterSport.toLowerCase());
    }

    if (filterStatus !== "semua") {
      if (filterStatus === "pelatnas") list = list.filter((a) => a.pelatnas);
      else if (filterStatus === "verified") list = list.filter((a) => a.verified);
      else list = list.filter((a) => a.status === filterStatus);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.sport.toLowerCase().includes(q) ||
          a.discipline.toLowerCase().includes(q) ||
          a.province.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "rank":       list.sort((a, b) => a.worldRank - b.worldRank); break;
      case "name":       list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "wins":       list.sort((a, b) => b.stats.wins - a.stats.wins); break;
      case "winRate":    list.sort((a, b) => b.stats.winRate - a.stats.winRate); break;
      case "titles":     list.sort((a, b) => b.stats.titlesWon - a.stats.titlesWon); break;
    }

    return list;
  }, [athletes, searchQuery, filterSport, filterStatus, sortBy]);
}

export function useAthleteById(id) {
  const { state } = useAthlete();
  return useMemo(
    () => state.athletes.find((a) => a.id === Number(id)),
    [state.athletes, id]
  );
}

export function useAthleteRanking(limit = 10) {
  const { state } = useAthlete();
  return useMemo(
    () => [...state.athletes].sort((a, b) => a.worldRank - b.worldRank).slice(0, limit),
    [state.athletes, limit]
  );
}

export function useSportsList() {
  const { state } = useAthlete();
  return useMemo(
    () => ["semua", ...new Set(state.athletes.map((a) => a.sport))],
    [state.athletes]
  );
}
