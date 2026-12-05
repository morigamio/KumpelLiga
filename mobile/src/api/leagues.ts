import {getJson, send} from './client';

export type Participant = {
  id: number;
  name: string;
  status: string;
  balance: number;
  avgWinRate: number;
  highestWin: number;
};

export type League = {
  id: number;
  name: string;
  admin: string;
  participants: Participant[];
};

export const getMyLeagues = (): Promise<League[]> => getJson<League[]>('/account/leagues');

export const getLeague = (id: string): Promise<League> => getJson<League>(`/leagues/${id}`);

export type RankingSort = 'total' | 'average';

export const getRanking = (leagueId: string, sortBy: RankingSort): Promise<Participant[]> =>
  getJson<Participant[]>(`/leagues/${leagueId}/ranking?sortBy=${sortBy}`);

export type RankingHistoryLine = {
  participantId: number;
  name: string;
  values: number[];
};

export const getRankingHistory = (leagueId: string, metric: RankingSort): Promise<RankingHistoryLine[]> =>
  getJson<RankingHistoryLine[]>(`/leagues/${leagueId}/ranking-history?metric=${metric}`);

export const joinLeague = async (name: string, password: string): Promise<void> => {
  const found = await getJson<League[]>(`/leagues?name=${encodeURIComponent(name)}`);
  const league = found.find(l => l.name.toLowerCase() === name.toLowerCase());
  if (!league) {
    throw new Error(`Keine Liga namens „${name}“ gefunden.`);
  }
  const response = await send('POST', `/leagues/${league.id}/participants`, {password});
  if (response.status === 403) {
    throw new Error('Das Liga-Passwort stimmt nicht.');
  }
  if (response.status === 409) {
    throw new Error('Da bist du schon dabei.');
  }
  if (!response.ok) {
    throw new Error('Beitreten hat nicht geklappt. Versuch es später nochmal.');
  }
};

export const createLeague = async (name: string, password: string): Promise<void> => {
  const response = await send('POST', '/leagues', {name, password});
  if (response.status === 409) {
    throw new Error('Den Liga-Namen gibt es schon.');
  }
  if (!response.ok) {
    throw new Error('Gründen hat nicht geklappt. Versuch es später nochmal.');
  }
};
