
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { supabase } from '../lib/supabase';
import * as Location from 'expo-location';

const signals = [
  {
    id: 'check_on_me',
    title: 'Check on me',
    description: 'I would appreciate a private check-in.',
    icon: '💬',
    color: '#F8EAF3',
  },
  {
    id: 'stay_available',
    title: 'Stay available',
    description: 'I may need your support.',
    icon: '🔔',
    color: '#EEEAF9',
  },
  {
    id: 'need_assistance',
    title: 'I need assistance',
    description: 'I would like help contacting someone.',
    icon: '🤍',
    color: '#F8EAF3',
  },
];

export default function SilentSignalScreen({ navigation }) {
  const [selectedSignal, setSelectedSignal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [includeLocation, setIncludeLocation] = useState(false);

 
const createSignal = async () => {
  if (!selectedSignal) {
    Alert.alert('Select a signal', 'Please choose a support signal first.');
    return;
  }

  setLoading(true);

  try {
    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError || !user) {
      Alert.alert('Login required', 'Please log in to continue.');
      return;
    }

    let locationName = 'Not included';

    if (includeLocation) {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status === 'granted') {
        const currentLocation =
          await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });

        const address = await Location.reverseGeocodeAsync({
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
        });

        if (address.length > 0) {
          const place = address[0];

          locationName = [
            place.name,
            place.street,
            place.district,
            place.city,
          ].filter(Boolean).join(', ');
        } else {
          locationName =
            `${currentLocation.coords.latitude.toFixed(4)}, ${currentLocation.coords.longitude.toFixed(4)}`;
        }
      } else {
        Alert.alert(
          'Location unavailable',
          'Location permission was not granted. Your signal can still be created without location.'
        );
      }
    }

    const { error } = await supabase
      .from('silent_signal_events')
      .insert([
        {
          user_id: user.id,
          signal_type: selectedSignal,
          scenario: 'physical_harassment',
          delivery_status: 'simulated',
        },
      ]);

    if (error) throw error;

    const chosen = signals.find(
      signal => signal.id === selectedSignal
    );

    const message =
      `Hello! I have requested a private check-in through HerWorld.\n\n` +
      `Signal: ${chosen.title}\n` +
      `Location: ${locationName}\n\n` +
      `Please check in with me when possible.`;

    setSelectedSignal(null);
    setIncludeLocation(false);

    Alert.alert(
      'Demo signal created ♡',
      `${message}\n\nThis is a preview only. No message was sent and no contact was notified.`,
      [{ text: 'OK' }]
    );

  } catch (error) {
    Alert.alert('Unable to create signal', error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>‹  Back</Text>
      </Pressable>

      <Text style={styles.eyebrow}>HERWORLD SENSE</Text>
      <Text style={styles.heading}>Silent Signal ♡</Text>
      <Text style={styles.subtitle}>
        A discreet way to prepare a message when you
        need support during an uncomfortable situation.
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoIcon}>🌷</Text>
        <Text style={styles.infoText}>
          Choose the signal that best communicates
          the kind of support you would like.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Choose your signal</Text>

      <Pressable
  style={styles.locationOption}
  onPress={() => setIncludeLocation(!includeLocation)}
>
  <Text style={styles.locationOptionText}>
    {includeLocation ? '☑' : '□'} Include my current location
  </Text>
  <Text style={styles.locationDescription}>
    Location will only be retrieved after you confirm the demo signal.
  </Text>
</Pressable>

      {signals.map(signal => {
        const selected = selectedSignal === signal.id;

        return (
          <Pressable
            key={signal.id}
            style={[
              styles.signalCard,
              { backgroundColor: signal.color },
              selected && styles.selectedCard,
            ]}
            onPress={() => setSelectedSignal(signal.id)}
          >
            <View style={styles.signalIcon}>
              <Text style={styles.iconText}>{signal.icon}</Text>
            </View>

            <View style={styles.signalDetails}>
              <Text style={styles.signalTitle}>
                {signal.title}
              </Text>
              <Text style={styles.signalDescription}>
                {signal.description}
              </Text>
            </View>

            <Text style={styles.radio}>
              {selected ? '◉' : '○'}
            </Text>
          </Pressable>
        );
      })}

      {selectedSignal && (
        <View style={styles.previewCard}>
          <Text style={styles.previewHeading}>
            MESSAGE PREVIEW
          </Text>

          <Text style={styles.previewText}>
            {signals.find(
              signal => signal.id === selectedSignal
            ).description}
          </Text>

          <Text style={styles.previewNote}>
            This message is only a preview. No recipient
            will receive it.
          </Text>
        </View>
      )}

      <Pressable
        style={[
          styles.actionButton,
          (!selectedSignal || loading) && styles.disabledButton,
        ]}
        onPress={createSignal}
        disabled={!selectedSignal || loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.actionText}>
            Create Demo Signal ♡
          </Text>
        )}
      </Pressable>

      <Text style={styles.disclaimer}>
        DEMONSTRATION MODE · No emergency services,
        messages or trusted contacts are contacted.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9FC',
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 22,
  },
  backText: {
    color: '#A45C91',
    fontSize: 16,
    fontWeight: '600',
  },
  eyebrow: {
    color: '#B477A5',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#49354B',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#817184',
    lineHeight: 22,
    marginBottom: 22,
  },
  infoCard: {
    backgroundColor: '#F7EDF7',
    borderRadius: 18,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  infoIcon: {
    fontSize: 27,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    color: '#725B76',
    fontSize: 13,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#49354B',
    marginBottom: 14,
  },
  signalCard: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    borderColor: '#B477A5',
  },
  signalIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  iconText: {
    fontSize: 21,
  },
  signalDetails: {
    flex: 1,
  },
  signalTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#49354B',
    marginBottom: 5,
  },
  signalDescription: {
    fontSize: 12,
    color: '#806F82',
    lineHeight: 18,
  },
  radio: {
    fontSize: 23,
    color: '#A45C91',
    marginLeft: 8,
  },
  previewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 17,
    borderWidth: 1,
    borderColor: '#EBDCEB',
    marginTop: 10,
    marginBottom: 20,
  },
  previewHeading: {
    color: '#A45C91',
    fontWeight: 'bold',
    fontSize: 11,
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  previewText: {
    fontSize: 15,
    color: '#49354B',
    lineHeight: 23,
  },
  previewNote: {
    fontSize: 11,
    color: '#9A8B9B',
    marginTop: 10,
  },
  actionButton: {
    backgroundColor: '#B477A5',
    padding: 17,
    borderRadius: 17,
    alignItems: 'center',
    marginTop: 5,
  },
  disabledButton: {
    opacity: 0.45,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  disclaimer: {
    color: '#A294A3',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 18,
  },
  locationOption: {
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#EBDCEB',
  borderRadius: 15,
  padding: 15,
  marginBottom: 18,
},

locationOptionText: {
  color: '#49354B',
  fontSize: 14,
  fontWeight: 'bold',
},

locationDescription: {
  color: '#8B7B8D',
  fontSize: 12,
  marginTop: 7,
  lineHeight: 18,
},
});
