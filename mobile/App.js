import React, { useState } from 'react';
import { SafeAreaView, View, Text, Button, TextInput, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login, registerPatient, registerDoctor } from './api/api';

export default function App() {
  const [role, setRole] = useState(null); // 'patient' or 'doctor'
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [extra, setExtra] = useState('');
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    setLoading(true);
    try {
      const token = await login(username, password);
      await AsyncStorage.setItem('access', token.access);
      await AsyncStorage.setItem('refresh', token.refresh);
      Alert.alert('Logged in', `Welcome ${username} as ${role}`);
    } catch (err) {
      Alert.alert('Login failed', err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const onRegister = async () => {
    setLoading(true);
    try {
      if (role === 'patient') {
        await registerPatient({ username, password, name, age: 18, gender: 'N', phone: extra });
        Alert.alert('Registered', 'Patient account created — please login');
      } else {
        await registerDoctor({ username, password, name, specialization: extra, experience: 0 });
        Alert.alert('Registered', 'Doctor account created — please login');
      }
      setIsRegister(false);
    } catch (err) {
      Alert.alert('Registration failed', err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  if (!role) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Medi Track</Text>
        <View style={styles.buttons}>
          <Button title="Doctor Login" onPress={() => setRole('doctor')} />
          <View style={{ height: 12 }} />
          <Button title="Patient Login" onPress={() => setRole('patient')} />
        </View>
      </SafeAreaView>
    );
  }
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{isRegister ? (role === 'doctor' ? 'Doctor Register' : 'Patient Register') : (role === 'doctor' ? 'Doctor Login' : 'Patient Login')}</Text>

      <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} autoCapitalize="none" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />

      {isRegister && (
        <>
          <TextInput placeholder="Full name" value={name} onChangeText={setName} style={styles.input} />
          <TextInput placeholder={role === 'patient' ? 'Phone' : 'Specialization'} value={extra} onChangeText={setExtra} style={styles.input} />
        </>
      )}

      <Button title={loading ? (isRegister ? 'Registering...' : 'Signing in...') : (isRegister ? 'Register' : 'Sign In')} onPress={isRegister ? onRegister : onLogin} disabled={loading} />

      <View style={{ height: 12 }} />
      <Button title={isRegister ? 'Back to Login' : 'Register'} onPress={() => setIsRegister(s => !s)} />

      <View style={{ height: 12 }} />
      <Button title="Back" onPress={() => setRole(null)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 24 },
  buttons: { width: '100%', maxWidth: 320 },
  input: { width: '100%', maxWidth: 320, padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, marginBottom: 12 },
});
