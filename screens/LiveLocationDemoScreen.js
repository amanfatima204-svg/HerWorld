
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import MapView, { Marker, Polyline } from 'react-native-maps';

const demoLocations = [
  { latitude: 31.5204, longitude: 74.3587 },
  { latitude: 31.5210, longitude: 74.3595 },
  { latitude: 31.5217, longitude: 74.3602 },
  { latitude: 31.5223, longitude: 74.3594 },
];

export default function LiveLocationDemoScreen({ navigation, route }) {
  const {
    source = 'sos',
    locationName,
    contactsCount = 0,
  } = route.params || {};

  const [isSharing, setIsSharing] = useState(true);
  const [locationIndex, setLocationIndex] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(null);

  const currentLocation = demoLocations[locationIndex];

  const activationMethod =
    source === 'shake' ? 'Shake Activation' : 'SOS Button';

  useEffect(() => {
    if (!isSharing) return;

    setLastUpdated(new Date().toLocaleTimeString());

    const interval = setInterval(() => {
      setLocationIndex((previousIndex) =>
        (previousIndex + 1) % demoLocations.length
      );

      setLastUpdated(new Date().toLocaleTimeString());
    }, 5000);

    return () => clearInterval(interval);
  }, [isSharing]);

  const startSharing = () => {
    setLocationIndex(0);
    setLastUpdated(new Date().toLocaleTimeString());
    setIsSharing(true);
  };

  const stopSharing = () => {
    setIsSharing(false);
    setLastUpdated(null);
    setLocationIndex(0);
  };

  const smsLocation = locationName || 'Location unavailable';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <Text style={styles.eyebrow}>HERWORLD SAFETY</Text>

      <Text style={styles.title}>Live Location ♡</Text>

      <Text style={styles.subtitle}>
        Demonstration of location sharing with trusted contacts.
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoHeading}>✧ Activation Details</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Activated Through</Text>
          <Text style={styles.infoValue}>{activationMethod}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Trusted Contacts</Text>
          <Text style={styles.infoValue}>{contactsCount}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Retrieved Location</Text>
          <Text style={styles.infoValue}>
            {locationName || 'Unavailable'}
          </Text>
        </View>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.statusRow}>
          <Text style={styles.statusTitle}>Location Sharing</Text>

          <Text
            style={[
              styles.statusBadge,
              isSharing ? styles.activeBadge : styles.inactiveBadge,
            ]}
          >
            {isSharing ? 'ACTIVE' : 'STOPPED'}
          </Text>
        </View>

        <Text style={styles.statusDescription}>
          {isSharing
            ? 'Sample map movement is updating every 5 seconds.'
            : 'Demo sharing has been stopped.'}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Location Map</Text>

      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 31.5204,
            longitude: 74.3587,
            latitudeDelta: 0.012,
            longitudeDelta: 0.012,
          }}
          region={{
            ...currentLocation,
            latitudeDelta: 0.012,
            longitudeDelta: 0.012,
          }}
        >
          <Polyline
            coordinates={demoLocations.slice(0, locationIndex + 1)}
            strokeColor="#C77DA9"
            strokeWidth={4}
          />

          <Marker
            coordinate={currentLocation}
            title="Demo User"
            description="Simulated sample movement"
          >
            <View style={styles.marker}>
              <Text style={styles.markerText}>♡</Text>
            </View>
          </Marker>
        </MapView>
      </View>

      <View style={styles.locationCard}>
        <Text style={styles.locationHeading}>📍 Retrieved Location</Text>

        <Text style={styles.locationName}>
          {locationName || 'Location unavailable'}
        </Text>

        <Text style={styles.sampleNote}>
          The map marker uses sample coordinates and does not represent
          the retrieved device location.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.updateText}>
          Map Last Updated: {lastUpdated || 'Sharing stopped'}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.actionButton,
          isSharing ? styles.stopButton : styles.startButton,
        ]}
        onPress={isSharing ? stopSharing : startSharing}
      >
        <Text style={styles.actionButtonText}>
          {isSharing ? 'Stop Demo Sharing' : 'Start Demo Sharing'}
        </Text>
      </TouchableOpacity>

      <View style={styles.messageCard}>
        <Text style={styles.messageTitle}>
          ✉ Simulated SMS Preview
        </Text>

        <View style={styles.smsBubble}>
          <Text style={styles.smsText}>
            HERWORLD DEMO ALERT ♡

            {'\n\n'}A demo alert was activated through: {activationMethod}.

            {'\n\n'}Retrieved location: {smsLocation}.

            {'\n\n'}Trusted contacts registered: {contactsCount}.

            {'\n\n'}This is a demonstration message. No real notification
            or location-sharing link has been sent.
          </Text>
        </View>

        <Text style={styles.demoNote}>
          Preview only • No SMS sent • No external sharing
        </Text>
      </View>

      <Text style={styles.footer}>
        HERWORLD ♡ YOUR SAFETY MATTERS
      </Text>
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
    paddingBottom: 35,
  },
  back: {
    color: '#A65D88',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 28,
  },
  eyebrow: {
    color: '#B477A0',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    color: '#513B52',
    fontSize: 29,
    fontWeight: 'bold',
    marginTop: 8,
  },
  subtitle: {
    color: '#8E7C8E',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 22,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#F0DCEB',
  },
  infoHeading: {
    color: '#795477',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 13,
  },
  infoRow: {
    marginTop: 10,
  },
  infoLabel: {
    color: '#A18FA1',
    fontSize: 11,
  },
  infoValue: {
    color: '#513B52',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 3,
  },
  statusCard: {
    backgroundColor: '#F3EAF8',
    padding: 17,
    borderRadius: 18,
    marginBottom: 22,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTitle: {
    color: '#513B52',
    fontSize: 15,
    fontWeight: 'bold',
  },
  statusBadge: {
    overflow: 'hidden',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    fontSize: 10,
    fontWeight: 'bold',
  },
  activeBadge: {
    backgroundColor: '#DDEFE1',
    color: '#477C55',
  },
  inactiveBadge: {
    backgroundColor: '#F4E0EB',
    color: '#A65D88',
  },
  statusDescription: {
    color: '#8E7C8E',
    fontSize: 12,
    marginTop: 10,
    lineHeight: 18,
  },
  sectionTitle: {
    color: '#513B52',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  mapContainer: {
    height: 290,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8D8EE',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  marker: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#C77DA9',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  markerText: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  locationCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 18,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#F0DCEB',
  },
  locationHeading: {
    color: '#795477',
    fontSize: 13,
    fontWeight: 'bold',
  },
  locationName: {
    color: '#513B52',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  sampleNote: {
    color: '#A18FA1',
    fontSize: 10,
    lineHeight: 16,
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#F2E7EF',
    marginVertical: 12,
  },
  updateText: {
    color: '#8E7C8E',
    fontSize: 12,
  },
  actionButton: {
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  startButton: {
    backgroundColor: '#C77DA9',
  },
  stopButton: {
    backgroundColor: '#9277A9',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  messageCard: {
    backgroundColor: '#F3EAF8',
    padding: 17,
    borderRadius: 18,
    marginTop: 18,
  },
  messageTitle: {
    color: '#795477',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  smsBubble: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E8D8EE',
  },
  smsText: {
    color: '#725E75',
    fontSize: 12,
    lineHeight: 20,
  },
  demoNote: {
    color: '#A18FA1',
    fontSize: 10,
    marginTop: 10,
  },
  footer: {
    color: '#B477A0',
    fontSize: 10,
    textAlign: 'center',
    letterSpacing: 1.5,
    marginTop: 28,
  },
});
