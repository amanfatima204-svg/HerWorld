
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { supabase } from '../lib/supabase';

export default function AlertHistoryScreen({ navigation }) {
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadAlerts = async () => {
        try {
          setIsLoading(true);

          const {
            data: { user },
            error: userError,
          } = await supabase.auth.getUser();

          if (userError || !user) {
            navigation.replace('Login');
            return;
          }

          const { data, error } = await supabase
            .from('alert_history')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

          if (error) throw error;

          if (isActive) {
            setAlerts(data || []);
          }
        } catch (error) {
          console.log('Could not load alert history:', error);
          if (isActive) setAlerts([]);
        } finally {
          if (isActive) setIsLoading(false);
        }
      };

      loadAlerts();

      return () => {
        isActive = false;
      };
    }, [navigation])
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <Text style={styles.eyebrow}>YOUR ACTIVITY</Text>
      <Text style={styles.title}>Alert History ✧</Text>
      <Text style={styles.subtitle}>
        Review your previous HerWorld demonstration events.
      </Text>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>{alerts.length}</Text>
        <Text style={styles.summaryLabel}>Demo Events Recorded</Text>
      </View>

      <Text style={styles.sectionTitle}>Recent Activity</Text>

      {isLoading ? (
        <View style={styles.alertCard}>
          <ActivityIndicator size="large" color="#A66F91" />
          <Text style={styles.emptyText}>Loading your activity...</Text>
        </View>
      ) : alerts.length === 0 ? (
        <View style={styles.alertCard}>
          <Text style={styles.emptyTitle}>No Events Yet ♡</Text>
          <Text style={styles.emptyText}>
            Your demo SOS activity will appear here when you test it.
          </Text>
        </View>
      ) : (
        alerts.map((alert) => {
          const eventDate = new Date(alert.created_at);

          return (
            <View key={alert.id} style={styles.alertCard}>
              <View style={styles.alertHeader}>
                <View style={styles.iconCircle}>
                  <Text style={styles.alertIcon}>♡</Text>
                </View>

                <View style={styles.alertInfo}>
                  <Text style={styles.alertTitle}>{alert.title}</Text>
                  <Text style={styles.alertStatus}>{alert.status}</Text>
                </View>

                <Text style={styles.check}>✓</Text>
              </View>

              <View style={styles.divider} />

             
<Text style={styles.date}>
  📅 {eventDate.toLocaleDateString()}
</Text>

<Text style={styles.date}>
  🕒 {eventDate.toLocaleTimeString()}
</Text>


<View style={styles.locationBox}>
  <Text style={styles.locationTitle}>📍 Location</Text>

  {alert.location_status === 'captured' && alert.location_name ? (
    <Text style={styles.locationText}>
      {alert.location_name}
    </Text>
  ) : (
    <Text style={styles.locationText}>
      {alert.location_status === 'permission_denied'
        ? 'Location permission was denied.'
        : alert.location_status === 'unavailable'
        ? 'Location could not be retrieved.'
        : 'Place name not available.'}
    </Text>
  )}
</View>


            </View>
          );
        })
      )}

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Demo Information ♡</Text>
        <Text style={styles.noteText}>
          These records represent demonstration events only.
          No emergency contacts or services are notified.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7FB',
  },
  content: {
    padding: 22,
    paddingTop: 55,
  },
  back: {
    color: '#A65D88',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 30,
  },
  eyebrow: {
    color: '#B477A0',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    color: '#513B52',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 8,
  },
  subtitle: {
    color: '#8E7C8E',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 22,
  },
  summaryCard: {
    backgroundColor: '#F3EAF8',
    padding: 23,
    borderRadius: 20,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#A66F91',
  },
  summaryLabel: {
    color: '#94739E',
    fontSize: 13,
    marginTop: 5,
  },
  sectionTitle: {
    color: '#513B52',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 27,
    marginBottom: 15,
  },
  alertCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 19,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0DCEB',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#F8EAF3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertIcon: {
    color: '#C77DA9',
    fontSize: 23,
  },
  alertInfo: {
    flex: 1,
    marginLeft: 12,
  },
  alertTitle: {
    color: '#513B52',
    fontSize: 14,
    fontWeight: 'bold',
  },
  alertStatus: {
    color: '#9B8B9B',
    fontSize: 11,
    marginTop: 4,
  },
  check: {
    color: '#8DAD91',
    fontSize: 20,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#F2E7EF',
    marginVertical: 13,
  },
  date: {
    color: '#8E7C8E',
    fontSize: 12,
    marginTop: 5,
  },
  emptyTitle: {
    color: '#795477',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  emptyText: {
    color: '#8E7C8E',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 8,
  },
  noteCard: {
    backgroundColor: '#F3EAF8',
    padding: 18,
    borderRadius: 18,
    marginTop: 10,
    marginBottom: 30,
  },
  noteTitle: {
    color: '#795477',
    fontWeight: 'bold',
    fontSize: 15,
  },
  noteText: {
    color: '#8E7C8E',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },

locationBox: {
  backgroundColor: '#FFF7FB',
  padding: 12,
  borderRadius: 13,
  marginTop: 13,
  borderWidth: 1,
  borderColor: '#F0DCEB',
},
locationTitle: {
  color: '#795477',
  fontSize: 13,
  fontWeight: 'bold',
  marginBottom: 8,
},
locationText: {
  color: '#8E7C8E',
  fontSize: 12,
  marginTop: 4,
},
locationSuccess: {
  color: '#6D9877',
  fontSize: 11,
  marginTop: 8,
  fontWeight: '600',
},

});
