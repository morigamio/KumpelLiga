import {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import Svg, {Path} from 'react-native-svg';

const SketchFrame = () => {
  const [size, setSize] = useState({width: 0, height: 0});
  const {width: w, height: h} = size;

  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      onLayout={e => setSize({width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height})}>
      {w > 0 && (
        <Svg width={w} height={h} fill="none" stroke="#26262b" strokeWidth={2.5} strokeLinecap="round">
          <Path d={`M 5 3 C ${w * 0.35} 1.5, ${w * 0.65} 4, ${w - 7} 2.5`} />
          <Path d={`M ${w - 2.5} 5 C ${w - 1.5} ${h * 0.4}, ${w - 3.5} ${h * 0.7}, ${w - 2} ${h - 1.5}`} />
          <Path d={`M ${w - 6} ${h - 3} C ${w * 0.6} ${h - 1.5}, ${w * 0.3} ${h - 4}, 7 ${h - 2.5}`} />
          <Path d={`M 2.5 ${h - 6} C 1.5 ${h * 0.6}, 3.5 ${h * 0.3}, 2 1.5`} />
        </Svg>
      )}
    </View>
  );
};

export default SketchFrame;
