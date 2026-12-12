
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import * as Linking from 'expo-linking';

import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { supabase } from './lib/supabase';

import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import DashboardScreen from './screens/DashboardScreen';
import ContactsScreen from './screens/ContactsScreen';
import LocationScreen from './screens/LocationScreen';
import SafetyTipsScreen from './screens/SafetyTipsScreen';
import AlertHistoryScreen from './screens/AlertHistoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import ResetPasswordScreen from './screens/ResetPasswordScreen';
import LiveLocationDemoScreen from './screens/LiveLocationDemoScreen';
import SilentSignalScreen from './screens/SilentSignalScreen';
import HerWorldSenseScreen from './screens/HerWorldSenseScreen';
import PatternRecognitionScreen from './screens/PatternRecognitionScreen';
import PatternAnalysisScreen from './screens/PatternAnalysisScreen';

const Stack = createNativeStackNavigator();
const navigationRef = createNavigationContainerRef();

let pendingResetNavigation = false;

const handleIncomingUrl = async (url) => {
  try {
    const parsedUrl = new URL(url);

    const queryParams = parsedUrl.searchParams;
    const hashParams = new URLSearchParams(
      parsedUrl.hash.replace(/^#/, '')
    );

    const accessToken =
      hashParams.get('access_token') ||
      queryParams.get('access_token');

    const refreshToken =
      hashParams.get('refresh_token') ||
      queryParams.get('refresh_token');

    const code = queryParams.get('code');

    const isResetLink =
      url.includes('reset-password') ||
      hashParams.get('type') === 'recovery' ||
      queryParams.get('type') === 'recovery';

    if (!isResetLink) return;

    if (code) {
      const { error } =
        await supabase.auth.exchangeCodeForSession(code);

      if (error) throw error;
    } else if (accessToken && refreshToken) {
      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });

      if (error) throw error;
    } else {
      throw new Error('Recovery link is invalid or incomplete.');
    }

    if (navigationRef.isReady()) {
      navigationRef.navigate('ResetPassword');
    } else {
      pendingResetNavigation = true;
    }
  } catch (error) {
    console.log('Password recovery error:', error.message);
  }
};

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const subscription = Linking.addEventListener(
      'url',
      ({ url }) => handleIncomingUrl(url)
    );

    Linking.getInitialURL().then((url) => {
      if (url) handleIncomingUrl(url);
    });

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        setInitialRoute(
          data.session ? 'Dashboard' : 'Welcome'
        );
      } catch (error) {
        console.log('Session check error:', error);
        setInitialRoute('Welcome');
      }
    };

    checkSession();
  }, []);

  if (!initialRoute) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#A66F91" />
        <Text style={styles.loadingText}>
          Loading HerWorld ♡
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        if (pendingResetNavigation) {
          pendingResetNavigation = false;
          navigationRef.navigate('ResetPassword');
        }
      }}
    >
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Contacts" component={ContactsScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />
        <Stack.Screen name="SafetyTips" component={SafetyTipsScreen} />
        <Stack.Screen name="AlertHistory" component={AlertHistoryScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen}/>
        <Stack.Screen name="LiveLocationDemo" component={LiveLocationDemoScreen}/>
        <Stack.Screen name="SilentSignal" component={SilentSignalScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="HerWorldSense" component={HerWorldSenseScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="PatternRecognition" component={PatternRecognitionScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="PatternAnalysis" component={PatternAnalysisScreen} options={{ headerShown: false }}/>

      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#FFF7FB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#A66F91',
    marginTop: 12,
    fontSize: 14,
  },
});
