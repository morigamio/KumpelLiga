import {ScrollView, StyleSheet, View} from 'react-native';
import {Participant, RankingSort} from '../api/leagues';
import HandText from './sub/HandText';
import Highlighter from './sub/Highlighter';
import MetricChips from './sub/MetricChips';

type Props = {
  ranking: Participant[] | null;
  myName: string | null;
  sortBy: RankingSort;
  onSortChange: (sortBy: RankingSort) => void;
};

const valueOf = (participant: Participant, sortBy: RankingSort) =>
  sortBy === 'total' ? participant.balance : participant.avgWinRate;

const formatPoints = (points: number) => points.toFixed(2).replace('.', ',');

const rankAll = (ranking: Participant[], sortBy: RankingSort) => {
  const ranks: number[] = [];
  ranking.forEach((participant, index) => {
    const tiesWithPrevious = index > 0 && valueOf(participant, sortBy) === valueOf(ranking[index - 1], sortBy);
    ranks.push(tiesWithPrevious ? ranks[index - 1] : index + 1);
  });
  return ranks;
};

const Ranking = ({ranking, myName, sortBy, onSortChange}: Props) => {
  const ranks = ranking ? rankAll(ranking, sortBy) : [];

  return (
    <View style={styles.ranking}>
      <MetricChips selected={sortBy} onSelect={onSortChange} />

      {ranking !== null && (
        <ScrollView contentContainerStyle={styles.rows}>
          {ranking.map((participant, index) => (
            <View key={participant.id} style={styles.row}>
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
