import { View, Text, StyleSheet } from 'react-native';

export default function Display({ value, expression }) {
  const isError = value.includes('Cannot') || value.includes('Invalid') || value === 'Error';

  const getFontSize = () => {
    if (isError) return 22;
    if (value.length > 15) return 28;
    if (value.length > 11) return 36;
    if (value.length > 8)  return 44;
    return 56;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.expression} numberOfLines={1} ellipsizeMode="head">
        {expression || ' '}
      </Text>
      <Text
        style={[
          styles.value,
          { fontSize: getFontSize(), color: isError ? '#FF6B6B' : '#FFFFFF' },
        ]}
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
    paddingBottom: 16,
    alignItems: 'flex-end',
  },
  expression: {
    fontSize: 16,
    color: '#8A8A8A',
    marginBottom: 6,
    textAlign: 'right',
  },
  value: {
    fontWeight: '300',
    letterSpacing: -1,
    textAlign: 'right',
  },
});
