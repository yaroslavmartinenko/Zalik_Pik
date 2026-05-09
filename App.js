import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView, Text, Modal, TouchableOpacity } from 'react-native';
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

      <View style={styles.header}>
        <Text style={styles.title}>Calculator</Text>
        <TouchableOpacity onPress={() => setShowHistory(true)} style={styles.historyBtn}>
          <Text style={styles.historyIcon}>⏱</Text>
        </TouchableOpacity>
      </View>

      {/* flex: 1 — займає весь залишок екрана, дисплей прилипає до низу */}
      <View style={styles.displayArea}>
        <Display value={display} expression={expression} />
      </View>

      <View style={styles.divider} />

      {/* Кнопки завжди знизу з фіксованою висотою рядів */}
      <ButtonGrid onPress={handlePress} />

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
    backgroundColor: '#202020',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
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
    color: '#FFFFFF',
    fontSize: 20,
  },
  displayArea: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  divider: {
    height: 1,
    backgroundColor: '#2E2E2E',
    marginHorizontal: 8,
    marginBottom: 6,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  sheet: {
    height: '60%',
  },
});
