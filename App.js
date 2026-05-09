import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet, View, SafeAreaView, Text,
  Modal, TouchableOpacity,
} from 'react-native';
import Display from './components/Display';
import ButtonGrid from './components/ButtonGrid';
import History from './components/History';
import useCalculator from './hooks/useCalculator';

export default function App() {
  const { display, expression, history, handlePress } = useCalculator();
  const [showHistory, setShowHistory] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Calculator</Text>
          <TouchableOpacity onPress={() => setShowHistory(true)} style={styles.historyBtn}>
            <Text style={styles.historyIcon}>⏱</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.calcBody}>
          <Display value={display} expression={expression} />
          <ButtonGrid onPress={handlePress} />
        </View>
      </View>

      <Modal
        visible={showHistory}
        animationType="slide"
        transparent
        onRequestClose={() => setShowHistory(false)}
      >
        <View style={styles.overlay}>
          <TouchableOpacity style={styles.backdrop} onPress={() => setShowHistory(false)} />
          <View style={styles.sheet}>
            <History history={history} onClose={() => setShowHistory(false)} />
          </View>
        </View>
      </Modal>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '400',
  },
  historyBtn: {
    padding: 8,
  },
  historyIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  calcBody: {
    backgroundColor: '#1C1C1C',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  sheet: {
    height: '60%',
  },
});
