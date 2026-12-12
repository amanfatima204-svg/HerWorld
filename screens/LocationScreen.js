
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import MapView, { Marker } from 'react-native-maps';

export default function LocationScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState('Not requested');
  const [lastUpdated, setLastUpdated] = useState(null);

  const getLocation = async () => {
    try {
      setLoading(true);

      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);

      if (status !== 'granted') {
        Alert.alert(
          'Permission required',
          'Please allow location access in your phone settings to use this feature.'
        );
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

    setLocation(currentLocation.coords);
setLastUpdated(new Date().toLocaleString());
    } catch (error) {
      Alert.alert('Location Error', 'Unable to get your location. Please try again.');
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
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <Text style={styles.eyebrow}>YOUR LOCATION</Text>
      <Text style={styles.title}>Location Safety</Text>
      <Text style={styles.subtitle}>
        Check your current device location whenever you choose.
      </Text>

      <View style={styles.locationCard}>
        <Text style={styles.pin}>📍</Text>
        <Text style={styles.cardTitle}>Current Location</Text>
        <Text style={styles.cardSubtitle}>
          {location ? 'Location retrieved successfully' : 'Your location has not been retrieved yet.'}
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color="#C77DA9" />
        ) : (
          <TouchableOpacity style={styles.button} onPress={getLocation}>
            <Text style={styles.buttonText}>
              {location ? 'Refresh Location' : 'Get My Location'}
            </Text>
          </TouchableOpacity>
        )}

        {location && (
          <View style={styles.coordinates}>
            <Text style={styles.coordinateLabel}>LATITUDE</Text>
            <Text style={styles.coordinateValue}>
              {location.latitude.toFixed(6)}
            </Text>

            <Text style={styles.coordinateLabel}>LONGITUDE</Text>
            <Text style={styles.coordinateValue}>
              {location.longitude.toFixed(6)}
            </Text>
            {location && (
  <View style={styles.mapContainer}>
    <Text style={styles.mapTitle}>Your Location on Map</Text>

    <MapView
      style={styles.map}
      initialRegion={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
      region={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Marker
        coordinate={{
          latitude: location.latitude,
          longitude: location.longitude,
        }}
        title="Your Current Location"
        description="Location retrieved by HerWorld"
      />
    </MapView>
  </View>
)}

           <Text style={styles.accuracy}>
  Accuracy: approximately {Math.round(location.accuracy || 0)} metres
</Text>

<Text style={styles.accuracy}>
  Last updated: {lastUpdated}
</Text>
          </View>
        )}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Privacy First ♡</Text>
        <Text style={styles.infoText}>
          Location is requested only when you press the button. This demo
          displays coordinates on your device and does not share them.
        </Text>
        <Text style={styles.permission}>
          Permission status: {permissionStatus}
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
  padding: 24,
  paddingTop: 55,
  paddingBottom: 45,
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
    marginBottom: 25,
  },
  locationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 23,
    alignItems: 'center',
  },
  pin: {
    fontSize: 38,
    marginBottom: 10,
  },
  cardTitle: {
    color: '#513B52',
    fontSize: 19,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    color: '#968596',
    textAlign: 'center',
    fontSize: 13,
    marginTop: 8,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#C77DA9',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  coordinates: {
    width: '100%',
    backgroundColor: '#FFF5FA',
    padding: 15,
    borderRadius: 14,
    marginTop: 22,
  },
  coordinateLabel: {
    color: '#A65D88',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 8,
  },
  coordinateValue: {
    color: '#513B52',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 4,
  },
  accuracy: {
    color: '#968596',
    fontSize: 11,
    marginTop: 15,
  },
  infoCard: {
    backgroundColor: '#F5EAF4',
    padding: 18,
    borderRadius: 18,
    marginTop: 22,
  },
  infoTitle: {
    color: '#795477',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 8,
  },
  infoText: {
    color: '#8E7C8E',
    fontSize: 12,
    lineHeight: 19,
  },
  permission: {
    color: '#A65D88',
    fontSize: 11,
    marginTop: 12,
    fontWeight: '600',
  },
 mapContainer: {
  backgroundColor: '#FFFFFF',
  padding: 15,
  borderRadius: 20,
  marginTop: 20,
  width: '100%',
},

mapTitle: {
  color: '#513B52',
  fontSize: 16,
  fontWeight: 'bold',
  marginBottom: 12,
},

map: {
  width: '100%',
  height: 350,
  borderRadius: 15,
},
});
