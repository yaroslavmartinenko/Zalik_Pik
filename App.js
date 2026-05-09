import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView, Text } from 'react-native';
import Display from './components/Display';
import ButtonGrid from './components/ButtonGrid';
import useCalculator from './hooks/useCalculator';

export default function App() {
  const { display, expression, handlePress } = useCalculator();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Text style={styles.title}>Calculator</Text>
        <View style={styles.calcBody}>
          <Display value={display} expression={expression} />
          <ButtonGrid onPress={handlePress} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#1C1C1C',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '400',
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  calcBody: {
    backgroundColor: '#1C1C1C',
  },
});
