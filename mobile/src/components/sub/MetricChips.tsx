import {Pressable, StyleSheet, View} from 'react-native';
import {RankingSort} from '../../api/leagues';
import HandText from './HandText';
import SketchFrame from './SketchFrame';

type Props = {
  selected: RankingSort;
  onSelect: (metric: RankingSort) => void;
};

const CHIPS: {metric: RankingSort; label: string}[] = [
  {metric: 'total', label: 'Punkte'},
  {metric: 'average', label: 'Ø Punkte'},
];

// The two chips Punkte / Ø Punkte above the Tabelle and the Verlauf; the chosen one gets a hand-drawn frame.
const MetricChips = ({selected, onSelect}: Props) => (
  <View style={styles.chips}>
    {CHIPS.map(chip => (
      <Pressable key={chip.metric} style={styles.chip} onPress={() => onSelect(chip.metric)}>
        {selected === chip.metric && <SketchFrame />}
        <HandText style={[styles.chipText, selected === chip.metric && styles.activeChipText]}>{chip.label}</HandText>
      </Pressable>
    ))}
  </View>
);

const styles = StyleSheet.create({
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
});

export default MetricChips;
