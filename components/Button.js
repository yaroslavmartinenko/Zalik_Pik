import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const BUTTON_COLORS = {
  number:   { bg: '#3B3B3B', text: '#FFFFFF' },
  function: { bg: '#2B2B2B', text: '#FFFFFF' },
  operator: { bg: '#313131', text: '#93C8FF' },
  equals:   { bg: '#0067C0', text: '#FFFFFF' },
};

export default function Button({ label, type = 'number', onPress }) {
  const colors = BUTTON_COLORS[type] ?? BUTTON_COLORS.number;

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: colors.bg }]}
      onPress={() => onPress(label)}
      activeOpacity={0.7}
    >
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    margin: 2,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    height: 68,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.35,
    shadowRadius: 2,
    elevation: 3,
  },
  label: {
    fontSize: 18,
    fontWeight: '400',
  },
});
