import { useRef } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';

const BUTTON_COLORS = {
  number:   { bg: '#3B3B3B', text: '#FFFFFF' },
  function: { bg: '#2D2D2D', text: '#FFFFFF' },
  operator: { bg: '#2D2D2D', text: '#60CDFF' },
  equals:   { bg: '#0067C0', text: '#FFFFFF' },
};

export default function Button({ label, type = 'number', onPress }) {
  const colors = BUTTON_COLORS[type] ?? BUTTON_COLORS.number;
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () =>
    Animated.spring(scale, { toValue: 0.92, useNativeDriver: true, speed: 60 }).start();

  const onPressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 60 }).start();

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.bg }]}
        onPress={() => onPress(label)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={0.85}
      >
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    margin: 3,
  },
  button: {
    flex: 1,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 4,
  },
  label: {
    fontSize: 18,
    fontWeight: '400',
  },
});
