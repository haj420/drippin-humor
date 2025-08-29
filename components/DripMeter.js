import { StyleSheet, Text, View } from 'react-native';
import { ProgressBar } from 'react-native-paper';

export default function DripMeter({ level }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Drip Level: {level}%</Text>
      <ProgressBar progress={level / 100} color="#00bfff" style={styles.bar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 8 },
  bar: { height: 10, borderRadius: 5 },
});
