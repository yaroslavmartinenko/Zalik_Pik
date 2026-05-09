import { View, StyleSheet } from 'react-native';
import Button from './Button';
import { BUTTONS } from '../constants/buttons';

export default function ButtonGrid({ onPress }) {
  return (
    <View style={styles.grid}>
      {BUTTONS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((btn) => (
            <Button
              key={btn.label}
              label={btn.label}
              type={btn.type}
              onPress={onPress}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    paddingHorizontal: 4,
    paddingBottom: 12,
  },
  row: {
    flexDirection: 'row',
  },
});
