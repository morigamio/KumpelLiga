import {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import Svg, {Circle, Line, Polyline, Text as SvgText} from 'react-native-svg';
import {RankingHistoryLine, RankingSort} from '../api/leagues';
import HandText from './sub/HandText';
import MetricChips from './sub/MetricChips';

type Props = {
  lines: RankingHistoryLine[] | null;
  myName: string | null;
  metric: RankingSort;
  onMetricChange: (metric: RankingSort) => void;
};

const LINE_COLORS = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#008300', '#4a3aa7', '#e34948'];
const OTHER_COLOR = '#9a958a';

const CHART_HEIGHT = 240;
const MARGIN = {left: 36, right: 12, top: 14, bottom: 26};
const EMPTY_MAX = 100;

const colorAt = (index: number) => (index < LINE_COLORS.length ? LINE_COLORS[index] : OTHER_COLOR);

const niceTicks = (max: number) => {
  const raw = max / 4;
  const power = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map(factor => factor * power).find(candidate => candidate >= raw) ?? raw;
  const ticks: number[] = [];
  for (let value = 0; value < max + step; value += step) {
    ticks.push(Number(value.toFixed(6)));
  }
  return ticks;
};

const formatTick = (value: number) => String(Number(value.toFixed(2))).replace('.', ',');

const RankingHistory = ({lines, myName, metric, onMetricChange}: Props) => {
  const [width, setWidth] = useState(0);

  return (
    <View style={styles.history}>
      <MetricChips selected={metric} onSelect={onMetricChange} />

      {lines !== null && (
        <ScrollView contentContainerStyle={styles.content}>
          <View onLayout={event => setWidth(event.nativeEvent.layout.width)}>
            {width > 0 && <Chart lines={lines} myName={myName} width={width} />}
          </View>
          <View style={styles.legend}>
            {lines.map((line, index) => (
              <View key={line.participantId} style={styles.legendEntry}>
                <View style={[styles.legendKey, {backgroundColor: colorAt(index)}, line.name === myName && styles.myLegendKey]} />
                <HandText style={styles.legendName}>{line.name}</HandText>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

type ChartProps = {
  lines: RankingHistoryLine[];
  myName: string | null;
  width: number;
};

const Chart = ({lines, myName, width}: ChartProps) => {
  const plotWidth = width - MARGIN.left - MARGIN.right;
  const plotHeight = CHART_HEIGHT - MARGIN.top - MARGIN.bottom;
  const bottom = MARGIN.top + plotHeight;
  const gamedayCount = lines.length > 0 ? lines[0].values.length : 0;

  const highest = Math.max(0, ...lines.flatMap(line => line.values));
  const ticks = niceTicks(highest > 0 ? highest : EMPTY_MAX);
  const top = ticks[ticks.length - 1];

  const xAt = (index: number) => MARGIN.left + (gamedayCount === 1 ? plotWidth / 2 : (index * plotWidth) / (gamedayCount - 1));
  const yAt = (value: number) => bottom - (value / top) * plotHeight;

  const labelEvery = gamedayCount > 1 ? Math.max(1, Math.ceil(22 / (plotWidth / (gamedayCount - 1)))) : 1;

  const ordered = lines.map((line, index) => ({line, color: colorAt(index), isMine: line.name === myName}))
    .sort((a, b) => Number(a.isMine) - Number(b.isMine));

  return (
    <Svg width={width} height={CHART_HEIGHT}>
      {ticks.map(tick => (
        <Line key={`grid-${tick}`} x1={MARGIN.left} x2={width - MARGIN.right} y1={yAt(tick)} y2={yAt(tick)} stroke="#e4dfc4" strokeWidth={1} />
      ))}
      {ticks.map(tick => (
        <SvgText key={`tick-${tick}`} x={MARGIN.left - 8} y={yAt(tick) + 5} textAnchor="end" fontFamily="Caveat_700Bold" fontSize={16} fill="#5a5850">
          {formatTick(tick)}
        </SvgText>
      ))}
      {Array.from({length: gamedayCount}, (_, index) => index)
        .filter(index => index % labelEvery === 0)
        .map(index => (
          <SvgText key={`gameday-${index}`} x={xAt(index)} y={CHART_HEIGHT - 6} textAnchor="middle" fontFamily="Caveat_700Bold" fontSize={16} fill="#5a5850">
            {index + 1}
          </SvgText>
        ))}
      <Line x1={MARGIN.left} x2={width - MARGIN.right} y1={bottom} y2={bottom} stroke="#26262b" strokeWidth={1.5} />

      {ordered.map(({line, color, isMine}) =>
        gamedayCount === 0 ? (
          <Line key={line.participantId} x1={MARGIN.left} x2={width - MARGIN.right} y1={bottom} y2={bottom} stroke={color} strokeWidth={isMine ? 3.5 : 2} />
        ) : (
          <Polyline
            key={line.participantId}
            points={line.values.map((value, index) => `${xAt(index)},${yAt(value)}`).join(' ')}
            fill="none"
            stroke={color}
            strokeWidth={isMine ? 3.5 : 2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ),
      )}
      {gamedayCount > 0 && ordered.map(({line, color, isMine}) => (
        <Circle key={`end-${line.participantId}`} cx={xAt(gamedayCount - 1)} cy={yAt(line.values[gamedayCount - 1])} r={isMine ? 4.5 : 3.5} fill={color} />
      ))}
    </Svg>
  );
};

const styles = StyleSheet.create({
  history: {
    flex: 1,
  },
  content: {
    paddingTop: 16,
    paddingBottom: 32,
  },
  legend: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 16,
    rowGap: 4,
  },
  legendEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendKey: {
    width: 16,
    height: 3,
    borderRadius: 1.5,
  },
  myLegendKey: {
    height: 5,
    borderRadius: 2.5,
  },
  legendName: {
    fontSize: 21,
    color: '#26262b',
  },
});

export default RankingHistory;
