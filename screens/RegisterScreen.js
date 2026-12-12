
import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet,
  Pressable, SafeAreaView, Alert,
  ActivityIndicator,
} from 'react-native';

import { supabase } from '../lib/supabase';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Missing details', 'Please complete all fields.');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Password too short', 'Use at least 8 characters.');
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: name.trim(),
          },
        },
      });

      if (error) {
        Alert.alert('Registration Failed', error.message);
        return;
      }

      if (data.session) {
        Alert.alert(
          'Welcome to HerWorld!',
          'Your account has been created successfully.',
          [
            {
              text: 'Continue',
              onPress: () => navigation.replace('Dashboard'),
            },
          ]
        );
      } else {
        Alert.alert(
          'Check Your Email',
          'Your registration request was received. Please check your email for a confirmation link before logging in.'
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.bow}>🌷</Text>
        <Text style={styles.title}>Join HerWorld</Text>
        <Text style={styles.subtitle}>Create your personal account.</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#B49AAF"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#B49AAF"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Create a password"
          placeholderTextColor="#B49AAF"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Create Account</Text>
          )}
        </Pressable>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already registered? </Text>
          <Pressable onPress={() => navigation.navigate('Login')}>
            <Text style={styles.link}>Login</Text>
          </Pressable>
        </View>

        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF7FA' },
  content: { flex: 1, justifyContent: 'center', padding: 28 },
  bow: { fontSize: 42, textAlign: 'center', marginBottom: 15 },
  title: {
    fontSize: 34, fontFamily: 'serif',
    color: '#A66F91', textAlign: 'center', fontWeight: '600',
  },
  subtitle: {
    color: '#94758D', textAlign: 'center',
    marginTop: 10, marginBottom: 20,
  },
  label: { color: '#94758D', fontWeight: '600', marginBottom: 8, marginTop: 12 },
  input: {
    backgroundColor: '#F3EAF8', borderWidth: 1,
    borderColor: '#E8D8EE', borderRadius: 16,
    padding: 15, color: '#66536F', fontSize: 15,
  },
  button: {
    backgroundColor: '#C78FAF', padding: 17,
    borderRadius: 28, alignItems: 'center', marginTop: 25,
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '600' },
  footerRow: {
    flexDirection: 'row', justifyContent: 'center', marginTop: 25,
  },
  footerText: { color: '#94758D' },
  link: { color: '#A66F91', fontWeight: '700' },
  backButton: { alignSelf: 'center', marginTop: 25 },
  backText: { color: '#94758D', fontSize: 14 },
});
