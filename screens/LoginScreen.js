
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { supabase } from '../lib/supabase';
import * as Linking from 'expo-linking';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        'Missing details',
        'Please enter your email and password.'
      );
      return;
    }

    try {
      setLoading(true);

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

      if (error) {
        Alert.alert('Login Failed', error.message);
        return;
      }

      if (data.session) {
        navigation.replace('Dashboard');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      Alert.alert(
        'Email Required',
        'Please enter your registered email address first.'
      );
      return;
    }

    try {
      setResetLoading(true);

      const redirectTo = Linking.createURL('reset-password');
      console.log('Password reset redirect:', redirectTo);

const { error } = await supabase.auth.resetPasswordForEmail(
  email.trim().toLowerCase(),
  {
    redirectTo: redirectTo,
  }
);
      if (error) {
        Alert.alert('Request Failed', error.message);
        return;
      }

      Alert.alert(
        'Check Your Email',
        'If your account is registered, you should receive a password reset email. Follow its instructions to reset your password.'
      );
    } catch (error) {
      Alert.alert(
        'Error',
        'Unable to send the reset request. Please try again.'
      );
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.bow}>🎀</Text>
        <Text style={styles.title}>Welcome Back</Text>

        <Text style={styles.subtitle}>
          Your HerWorld journey continues.
        </Text>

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
          placeholder="Enter your password"
          placeholderTextColor="#B49AAF"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          style={styles.forgotButton}
          onPress={handleForgotPassword}
          disabled={resetLoading || loading}
        >
          {resetLoading ? (
            <ActivityIndicator color="#A66F91" size="small" />
          ) : (
            <Text style={styles.forgotText}>
              Forgot Password?
            </Text>
          )}
        </Pressable>

        <Pressable
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleLogin}
          disabled={loading || resetLoading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </Pressable>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>New to HerWorld? </Text>

          <Pressable onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}>Create Account</Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7FA',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 28,
  },
  bow: {
    fontSize: 42,
    textAlign: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 34,
    fontFamily: 'serif',
    color: '#A66F91',
    textAlign: 'center',
    fontWeight: '600',
  },
  subtitle: {
    color: '#94758D',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 38,
  },
  label: {
    color: '#94758D',
    fontWeight: '600',
    marginBottom: 9,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#F3EAF8',
    borderWidth: 1,
    borderColor: '#E8D8EE',
    borderRadius: 16,
    padding: 16,
    color: '#66536F',
    fontSize: 15,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: 12,
    padding: 5,
  },
  forgotText: {
    color: '#A66F91',
    fontSize: 13,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#C78FAF',
    padding: 17,
    borderRadius: 28,
    alignItems: 'center',
    marginTop: 22,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },
  footerText: {
    color: '#94758D',
  },
  link: {
    color: '#A66F91',
    fontWeight: '700',
  },
  backButton: {
    alignSelf: 'center',
    marginTop: 30,
  },
  backText: {
    color: '#94758D',
    fontSize: 14,
  },
});
