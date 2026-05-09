import { View, Text, StyleSheet } from 'react-native';

export default function Display({ value, expression }) {
  const valueFontSize = value.length > 12 ? 32 : value.length > 8 ? 42 : 56;

  return (
    <View style={styles.container}>
      <Text style={styles.expression} numberOfLines={2} ellipsizeMode="head">
        {expression || ' '}
      </Text>
      <Text
        style={[styles.value, { fontSize: valueFontSize }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.4}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
    alignItems: 'flex-end',
    minHeight: 150,
    justifyContent: 'flex-end',
  },
  expression: {
    fontSize: 16,
    color: '#8A8A8A',
    marginBottom: 4,
    textAlign: 'right',
    lineHeight: 22,
  },
  value: {
    color: '#FFFFFF',
    fontWeight: '300',
    letterSpacing: -1,
  },
});
