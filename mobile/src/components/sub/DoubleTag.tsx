import {Pressable, StyleProp, StyleSheet, ViewStyle} from 'react-native';
import HandText from './HandText';

type Props = {
  marked: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

const BLUE = '#2b4fb3';
const GRAY = '#8a877d';

const WIDTH = 48;
const HEIGHT = 31;

const DoubleTag = ({marked, onPress, style}: Props) => {
  const color = marked ? BLUE : GRAY;

  return (
    <Pressable style={[styles.tag, {borderColor: color}, style]} disabled={!onPress} onPress={onPress}>
      <HandText style={[styles.label, {color}]}>2x</HandText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tag: {
    width: WIDTH,
    height: HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: HEIGHT / 2,
    transform: [{rotate: '-5deg'}],
  },
  label: {
    fontSize: 20,
  },
});

export default DoubleTag;
