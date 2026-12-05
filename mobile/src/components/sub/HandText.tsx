import {Text, TextProps} from 'react-native';

type Props = TextProps & {
  weight?: 'bold' | 'medium';
};

const HandText = ({weight = 'bold', style, children, ...rest}: Props) => (
  <Text style={[{fontFamily: weight === 'bold' ? 'Caveat_700Bold' : 'Caveat_500Medium'}, style]} {...rest}>
    {children}{' '}
  </Text>
);

export default HandText;
