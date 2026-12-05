import {useEffect, useState} from 'react';
import {getRanking, getRankingHistory, Participant, RankingHistoryLine, RankingSort} from '../api/leagues';
import {Game, getGamesByGameday} from '../api/games';
import {getMyName} from '../api/account';

const useLeagueData = (leagueId: string, activeTab: string, gameday: number | null, metric: RankingSort) => {
  const [gamesByGameday, setGamesByGameday] = useState<Record<number, Game[]>>({});
  const [rankings, setRankings] = useState<Partial<Record<RankingSort, Participant[]>>>({});
  const [histories, setHistories] = useState<Partial<Record<RankingSort, RankingHistoryLine[]>>>({});
  const [myName, setMyName] = useState<string | null>(null);

  useEffect(() => {
    loadRanking('total');
    loadRanking('average');
    loadHistory('total');
    loadHistory('average');
    getMyName().then(setMyName).catch(() => setMyName(null));
  }, [leagueId]);

  useEffect(() => {
    if (activeTab === 'Tabelle') {
      loadRanking(metric);
    } else if (activeTab === 'Verlauf') {
      loadHistory(metric);
    }
  }, [activeTab, metric]);

  useEffect(() => {
    if (activeTab !== 'Spiele' || gameday === null) {
      return;
    }
    const timer = setTimeout(() => loadGames(gameday), 150);
    return () => clearTimeout(timer);
  }, [activeTab, gameday]);

  const loadGames = (day: number) =>
    getGamesByGameday(day)
      .then(loaded => setGamesByGameday(current => ({...current, [day]: loaded})))
      .catch(() => {});

  const loadRanking = (sortBy: RankingSort) =>
    getRanking(leagueId, sortBy)
      .then(loaded => setRankings(current => ({...current, [sortBy]: loaded})))
      .catch(() => {});

  const loadHistory = (chip: RankingSort) =>
    getRankingHistory(leagueId, chip)
      .then(loaded => setHistories(current => ({...current, [chip]: loaded})))
      .catch(() => {});

  return {
    games: gameday === null ? null : gamesByGameday[gameday] ?? null,
    ranking: rankings[metric] ?? null,
    history: histories[metric] ?? null,
    myName,
  };
};

export default useLeagueData;
