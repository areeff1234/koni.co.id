import { useMemo } from "react";
import { useSports } from "../context/SportsContext";
import { useAthlete } from "../context/AthleteContext";

// ─── useFilteredSports ────────────────────────────────────────────────────────
export function useFilteredSports() {
  const { state } = useSports();
  const { searchQuery, filterStatus, sortBy, sports } = state;

  return useMemo(() => {
    let list = [...sports];

    if (filterStatus !== "semua") {
      list = list.filter((s) => s.status === filterStatus);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.federation.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "medals":
        list.sort((a, b) => b.stats.medalsOlimpiade + b.stats.medalsAsianGames - (a.stats.medalsOlimpiade + a.stats.medalsAsianGames));
        break;
      case "athletes":
        list.sort((a, b) => b.stats.totalAthletes - a.stats.totalAthletes);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "worldRank":
        list.sort((a, b) => a.stats.worldRankTop10 - b.stats.worldRankTop10);
        break;
    }

    return list;
  }, [sports, searchQuery, filterStatus, sortBy]);
}

// ─── useSportById ─────────────────────────────────────────────────────────────
export function useSportById(id) {
  const { state } = useSports();
  return useMemo(
    () => state.sports.find((s) => s.id === id),
    [state.sports, id]
  );
}

// ─── useSportsBySlug ──────────────────────────────────────────────────────────
export function useSportBySlug(slug) {
  const { state } = useSports();
  return useMemo(
    () => state.sports.find((s) => s.slug === slug),
    [state.sports, slug]
  );
}

// ─── useSportAthletes - sync with AthleteContext ───────────────────────────────
export function useSportAthletes(sportName) {
  const { state: athleteState } = useAthlete();
  return useMemo(
    () => athleteState.athletes.filter(
      (a) => a.sport.toLowerCase() === sportName.toLowerCase()
    ),
    [athleteState.athletes, sportName]
  );
}

// ─── useSportsRanking ─────────────────────────────────────────────────────────
export function useSportsRanking() {
  const { state } = useSports();
  return useMemo(
    () =>
      [...state.sports]
        .map((s) => ({
          ...s,
          totalMedals: s.stats.medalsOlimpiade + s.stats.medalsAsianGames + s.stats.medalsSEAGames,
        }))
        .sort((a, b) => b.totalMedals - a.totalMedals),
    [state.sports]
  );
}
