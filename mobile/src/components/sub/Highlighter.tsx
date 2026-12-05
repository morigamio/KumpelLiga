import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import Svg, {Path} from 'react-native-svg';

type Props = {
  color: string;
  style?: StyleProp<ViewStyle>;
};

const SWIPE =
  'M 6 9 C 30 5, 65 8, 95 4 L 97 12 L 94 20 L 98 29 C 70 34, 35 32, 4 36 L 2 27 L 6 19 L 3 11 Z';

const Highlighter = ({color, style}: Props) => (
  <View style={[StyleSheet.absoluteFill, style]}>
    <Svg width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="none">
      <Path d={SWIPE} fill={color} />
    </Svg>
  </View>
);

export default Highlighter;
