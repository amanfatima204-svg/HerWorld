
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { supabase } from '../lib/supabase';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        navigation.replace('Login');
      } else {
        setUser(data.user);
      }

      setLoading(false);
    };

    loadProfile();
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#C27BA0" />
      </View>
    );
  }

  const fullName =
    user?.user_metadata?.full_name || 'HerWorld User';

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>My Profile</Text>
      <Text style={styles.subtitle}>
        Your personal HerWorld account
      </Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {fullName.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>About HerWorld</Text>
        <Text style={styles.infoText}>
          Your World. Your Safety. Your Freedom.
        </Text>
        <Text style={styles.infoText}>
          HerWorld is a women’s safety project designed to
          support awareness, trusted contacts, and safety tools.
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <Text style={styles.infoText}>
          Your account information is managed through Supabase.
          Location is accessed only when you request it from
          the Location screen.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Back to Dashboard</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7FB',
    padding: 24,
    paddingTop: 55,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF7FB',
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#8E5575',
  },
  subtitle: {
    fontSize: 14,
    color: '#987D8D',
    marginTop: 6,
    marginBottom: 25,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: '#F1D9E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    color: '#8E5575',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#70435D',
  },
  email: {
    fontSize: 14,
    color: '#987D8D',
    marginTop: 6,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#8E5575',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#765F6D',
    lineHeight: 22,
    marginBottom: 5,
  },
  backButton: {
    backgroundColor: '#C27BA0',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
