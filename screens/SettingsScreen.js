
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

import { supabase } from '../lib/supabase';

export default function SettingsScreen({ navigation }) {

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase.auth.signOut();

            if (error) {
              Alert.alert('Logout Error', error.message);
              return;
            }

            navigation.replace('Welcome');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Text style={styles.heading}>Settings ⚙</Text>
        <Text style={styles.subtitle}>
          Manage your HerWorld experience
        </Text>

        {/* Account Settings */}
        <Text style={styles.sectionTitle}>ACCOUNT</Text>

        <Pressable
          style={styles.settingCard}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.icon}>♡</Text>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>My Profile</Text>
            <Text style={styles.description}>
              View your account information
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <Pressable
          style={styles.settingCard}
          onPress={() => navigation.navigate('Contacts')}
        >
          <Text style={styles.icon}>✧</Text>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Trusted Contacts</Text>
            <Text style={styles.description}>
              Manage your saved contacts
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

        {/* Privacy */}
        <Text style={styles.sectionTitle}>PRIVACY & SAFETY</Text>

        <View style={styles.infoCard}>
          <Text style={styles.settingTitle}>Location Privacy</Text>
          <Text style={styles.description}>
            Your location is accessed only when you request it
            from the Location screen.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.settingTitle}>Demo Mode</Text>
          <Text style={styles.description}>
            SOS events are currently demonstration events.
            No real emergency alerts are sent.
          </Text>
        </View>

        {/* App Information */}
        <Text style={styles.sectionTitle}>ABOUT THE APP</Text>

        <View style={styles.infoCard}>
          <Text style={styles.settingTitle}>HerWorld</Text>
          <Text style={styles.description}>
            Your World. Your Safety. Your Freedom.
          </Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>

        {/* Logout */}
        <Pressable
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>Back to Dashboard</Text>
        </Pressable>

        <Text style={styles.footer}>HERWORLD ♡ MADE WITH CARE</Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7FA',
  },
  heading: {
    fontSize: 30,
    fontWeight: '600',
    fontFamily: 'serif',
    color: '#A66F91',
    marginHorizontal: 22,
    marginTop: 30,
  },
  subtitle: {
    fontSize: 13,
    color: '#947F9B',
    marginHorizontal: 22,
    marginTop: 7,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#B49AAF',
    marginHorizontal: 22,
    marginTop: 22,
    marginBottom: 12,
  },
  settingCard: {
    backgroundColor: '#F3EAF8',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 18,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8D8EE',
  },
  icon: {
    fontSize: 25,
    color: '#A66F91',
    marginRight: 15,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#94739E',
  },
  description: {
    fontSize: 12,
    color: '#947F9B',
    marginTop: 6,
    lineHeight: 19,
  },
  arrow: {
    fontSize: 25,
    color: '#A66F91',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0DCE8',
  },
  version: {
    fontSize: 11,
    color: '#B49AAF',
    marginTop: 12,
  },
  logoutButton: {
    backgroundColor: '#F3EAF8',
    marginHorizontal: 20,
    marginTop: 25,
    padding: 16,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8D8EE',
  },
  logoutText: {
    color: '#A66F91',
    fontSize: 15,
    fontWeight: 'bold',
  },
  backButton: {
    marginHorizontal: 20,
    marginTop: 12,
    padding: 15,
    alignItems: 'center',
  },
  backText: {
    color: '#94739E',
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    textAlign: 'center',
    color: '#B49AAF',
    fontSize: 10,
    letterSpacing: 1.5,
    marginVertical: 25,
  },
});
