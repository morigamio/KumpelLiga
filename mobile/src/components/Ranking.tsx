import {useEffect, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {getRanking, Participant, RankingSort} from '../api/leagues';
import {getMyName} from '../api/account';
import HandText from './sub/HandText';
import SketchFrame from './sub/SketchFrame';
import Highlighter from './sub/Highlighter';

type Props = {
  leagueId: string;
  // Kept by the league screen, so the chosen chip survives switching tabs.
  sortBy: RankingSort;
  onSortChange: (sortBy: RankingSort) => void;
};

const CHIPS: {sortBy: RankingSort; label: string}[] = [
  {sortBy: 'total', label: 'Punkte'},
  {sortBy: 'average', label: 'Ø Punkte'},
];

const valueOf = (participant: Participant, sortBy: RankingSort) =>
  sortBy === 'total' ? participant.balance : participant.avgWinRate;

const formatPoints = (points: number) => points.toFixed(2).replace('.', ',');

// The list comes sorted from the server. Members with the same value share a rank, the next one skips ahead (1, 2, 2, 4).
const rankAll = (ranking: Participant[], sortBy: RankingSort) => {
  const ranks: number[] = [];
  ranking.forEach((participant, index) => {
    const tiesWithPrevious = index > 0 && valueOf(participant, sortBy) === valueOf(ranking[index - 1], sortBy);
    ranks.push(tiesWithPrevious ? ranks[index - 1] : index + 1);
  });
  return ranks;
};

// The Tabelle tab: two chips to choose the metric, then one row per member with rank, name and value.
// It loads the ranking itself, every time it appears and every time the chip changes; nothing is kept in memory.
const Ranking = ({leagueId, sortBy, onSortChange}: Props) => {
  // null while the ranking is still loading.
  const [ranking, setRanking] = useState<Participant[] | null>(null);
  const [myName, setMyName] = useState<string | null>(null);

  // A response that arrives after the chip has changed again is ignored, so only the chosen order is shown.
  useEffect(() => {
    setRanking(null);
    let isCurrent = true;
    getRanking(leagueId, sortBy)
      .then(loaded => {
        if (isCurrent) {
          setRanking(loaded);
        }
      })
      .catch(() => {});
    return () => {
      isCurrent = false;
    };
  }, [leagueId, sortBy]);

  // Needed to find my own row.
  useEffect(() => {
    getMyName().then(setMyName).catch(() => setMyName(null));
  }, []);

  const ranks = ranking ? rankAll(ranking, sortBy) : [];

  return (
    <View style={styles.ranking}>
      <View style={styles.chips}>
        {CHIPS.map(chip => (
          <Pressable key={chip.sortBy} style={styles.chip} onPress={() => onSortChange(chip.sortBy)}>
            {sortBy === chip.sortBy && <SketchFrame />}
            <HandText style={[styles.chipText, sortBy === chip.sortBy && styles.activeChipText]}>{chip.label}</HandText>
          </Pressable>
        ))}
      </View>

      {ranking === null ? (
        <View style={styles.loading}>
          <HandText style={styles.loadingText}>Lade Tabelle…</HandText>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.rows}>
          {ranking.map((participant, index) => (
            <View key={participant.id} style={styles.row}>
              {/* My own row gets the green highlighter swipe from the design. */}
              {participant.name === myName && <Highlighter color="rgba(186, 224, 140, 0.75)" />}
              <HandText style={styles.rank}>{ranks[index]}.</HandText>
              <HandText style={styles.name} numberOfLines={1}>{participant.name}</HandText>
              <HandText style={styles.value}>{formatPoints(valueOf(participant, sortBy))}</HandText>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  ranking: {
    flex: 1,
  },
  chips: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 10,
  },
  chip: {
    height: 38,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 21,
    color: '#9a978d',
  },
  activeChipText: {
    color: '#26262b',
  },
  loading: {
    position: 'absolute',
    top: '25%',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 24,
    color: '#5a5850',
  },
  rows: {
    paddingTop: 12,
    paddingBottom: 32,
  },
  row: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    gap: 10,
  },
  rank: {
    width: 36,
    fontSize: 24,
    color: '#26262b',
  },
  name: {
    flex: 1,
    fontSize: 24,
    color: '#26262b',
  },
  value: {
    fontSize: 24,
    color: '#26262b',
  },
});

export default Ranking;
