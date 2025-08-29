import React from 'react';
import { View, Text, Button, StyleSheet, ImageBackground } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <ImageBackground source={require('../assets/tieDyeBackground.png')} style={styles.bg}>
      <View style={styles.container}>
        <Text style={styles.title}>Drippin Dashboard</Text>
        <Button title="Log In & Get Drippy" onPress={() => navigation.navigate('Dashboard')} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, justifyContent: 'center' },
  container: { alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
});
