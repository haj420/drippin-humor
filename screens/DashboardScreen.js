import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';
import DripMeter from '../components/DripMeter';
import MetricCard from '../components/MetricCard';
import { fetchEngagementData, fetchFinancialData } from '../utils/api';

export default function DashboardScreen({ navigation }) {
  const [engagement, setEngagement] = useState(null);
  const [financial, setFinancial] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const engagementRes = await fetchEngagementData();
      const financialRes = await fetchFinancialData();
      setEngagement(engagementRes);
      setFinancial(financialRes);
    };
    loadData();
  }, []);

  if (!engagement || !financial) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#00bfff" />
        <Text style={styles.loadingText}>Loading your drip stats...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Daily Drip 💧</Text>
      <DripMeter level={Math.min(100, engagement.likes / 20)} />
      <MetricCard title="Likes" value={engagement.likes} />
      <MetricCard title="Comments" value={engagement.comments} />
      <MetricCard title="Shares" value={engagement.shares} />
      <MetricCard title="Revenue" value={financial.revenue} />
      <MetricCard title="Expenses" value={financial.expenses} />
      <Button title="Settings" onPress={() => navigation.navigate('Settings')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f8ff' },
  header: { fontSize: 24, fontWeight: '600', marginBottom: 20 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, fontSize: 16, color: '#555' },
});
