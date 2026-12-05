import {StyleSheet, TextInput, View} from 'react-native';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secure?: boolean;
};

const SketchField = ({value, onChangeText, placeholder, secure = false}: Props) => {
  return (
    <View style={styles.field}>
      <TextInput
        style={[styles.input, value === '' && styles.placeholder]}
        placeholder={placeholder}
        autoCapitalize="none"
        secureTextEntry={secure}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  field: {
    marginTop: 24,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#fffdf8',
    borderWidth: 2,
    borderColor: '#26262b',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 14,
  },
  input: {
    height: 46,
    fontFamily: 'Nunito_400Regular',
    fontSize: 17,
    color: '#26262b',
  },
  placeholder: {
    fontFamily: 'Caveat_700Bold',
    fontSize: 22,
  },
});

export default SketchField;
