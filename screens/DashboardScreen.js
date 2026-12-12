import { supabase } from '../lib/supabase';
import React, { useState, useEffect, useRef } from 'react';
import * as Location from 'expo-location';
import { Accelerometer } from 'expo-sensors';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  Alert,

} from 'react-native';

export default function DashboardScreen({ navigation }) {
  const [locationEnabled] = useState(false);
  const [shakeEnabled, setShakeEnabled] = useState(false);

  const lastShakeTime = useRef(0);
  const previousMagnitude = useRef(0);

const runDemoSOS = async (source) => {
  try {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      Alert.alert(
        'Login Required',
        'Please log in again to save this demo event.'
      );
      return;
    }

    let latitude = null;
    let longitude = null;
    let locationName = null;
    let locationStatus = 'not_available';

    const { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status === 'granted') {
      try {
        const currentLocation =
          await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });

        latitude = currentLocation.coords.latitude;
        longitude = currentLocation.coords.longitude;
        locationStatus = 'captured';

        try {
          const addresses = await Location.reverseGeocodeAsync({
            latitude,
            longitude,
          });

          if (addresses.length > 0) {
            const address = addresses[0];

            const area =
              address.district ||
              address.subregion ||
              address.city ||
              address.region;

            const city = address.city;

            locationName = [
              area,
              city && city !== area ? city : null,
              address.country,
            ].filter(Boolean).join(', ');
          }
        } catch (geocodeError) {
          console.log('Address conversion error:', geocodeError);
        }
      } catch (locationError) {
        console.log('Location retrieval error:', locationError);
        locationStatus = 'unavailable';
      }
    } else {
      locationStatus = 'permission_denied';
    }

    const { error } = await supabase
      .from('alert_history')
      .insert({
        user_id: user.id,
        title: source === 'shake'
          ? 'Shake Demo Test'
          : 'SOS Demo Test',
        status: 'Test Completed',
        latitude,
        longitude,
        location_status: locationStatus,
        location_name: locationName,
      });

    if (error) throw error;

    const { count, error: contactsError } = await supabase
      .from('trusted_contacts')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id);

    if (contactsError) {
      console.log('Contact lookup error:', contactsError);
    }

    navigation.navigate('LiveLocationDemo', {
      source,
      locationName,
      contactsCount: contactsError ? 0 : count || 0,
    });

  } catch (error) {
    console.log('Demo alert error:', error);

    Alert.alert(
      'Saving Error',
      'The demo event could not be saved. Please try again.'
    );
  }
};

const handleSOS = () => {
  Alert.alert(
    'Demo SOS',
    'This is a test alert. No emergency contacts or services will be notified.',
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Confirm Demo',
        onPress: () => runDemoSOS('sos'),
      },
    ]
  );
};

const handleLogout = async () => {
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

useEffect(() => {
  if (!shakeEnabled) return;

  Accelerometer.setUpdateInterval(250);

  const subscription = Accelerometer.addListener(({ x, y, z }) => {
    const magnitude = Math.sqrt(x * x + y * y + z * z);

    const movement = Math.abs(
      magnitude - previousMagnitude.current
    );

    previousMagnitude.current = magnitude;

    const now = Date.now();

    if (
      movement > 1.2 &&
      now - lastShakeTime.current > 3000
    ) {
      lastShakeTime.current = now;

     Alert.alert(
  'Shake Detected ♡',
  'HerWorld detected phone movement. Would you like to continue with the demo alert?',
  [
    {
      text: 'Cancel',
      style: 'cancel',
    },
    {
      text: 'Continue',
      onPress: () => runDemoSOS('shake'),
    },
  ]
);
    }
  });

  return () => subscription.remove();
}, [shakeEnabled]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
       <View style={styles.header}>
  <View>
    <Text style={styles.heading}>Hello, Beautiful! ♡</Text>
  </View>

  <View style={styles.headerActions}>
    <Text style={styles.headerIcon}>🎀</Text>

    <Pressable
      style={styles.settingsButton}
      onPress={() => navigation.navigate('Settings')}
    >
      <Text style={styles.settingsIcon}>⚙</Text>
    </Pressable>
  </View>
</View>
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Welcome to HerWorld</Text>
          <Text style={styles.welcomeText}>
            Your world. Your safety. Your freedom.
          </Text>
        </View>


        <Text style={styles.sectionTitle}>Emergency Assistance</Text>

        <View style={styles.sosContainer}>
          <Text style={styles.sosIcon}>♡</Text>
          <Text style={styles.sosTitle}>Need Help?</Text>
          <Text style={styles.sosDescription}>
            Tap below to test the emergency alert interface.
          </Text>

          

<View style={styles.safetyControls}>

  {/* SOS Button */}
  <Pressable
    style={styles.sosButton}
    onPress={handleSOS}
  >
    <Text style={styles.sosButtonText}>SOS</Text>
    <Text style={styles.sosSubText}>Demo Alert</Text>
  </Pressable>

  
<Pressable
  style={[
    styles.sosButton,
    styles.shakeSOSButton,
    shakeEnabled && styles.shakeSOSButtonActive,
  ]}
  onPress={() => setShakeEnabled(previous => !previous)}
>
  <Text style={styles.shakeButtonTitle}>
    ✧ SHAKE
  </Text>

  <Text style={styles.shakeButtonSubtitle}>
    {shakeEnabled ? 'ON' : 'OFF'}
  </Text>
</Pressable>


</View>


          <Text style={styles.sosNote}>
            Test only • No real alert will be sent
          </Text>
        </View>

      <Pressable
  style={styles.senseCard}
  onPress={() => navigation.navigate('HerWorldSense')}
>
  <View style={styles.senseIconContainer}>
    <Text style={styles.senseIcon}>✧</Text>
  </View>

  <View style={styles.senseInfo}>
    <Text style={styles.senseTitle}>HerWorld SENSE</Text>
    <Text style={styles.senseDescription}>
      Intelligent support and harassment pattern awareness
    </Text>
    <Text style={styles.senseExplore}>
      Explore SENSE  →
    </Text>
  </View>

  <Text style={styles.senseArrow}>›</Text>
</Pressable>

        <Text style={styles.sectionTitle}>Your Safety Tools</Text>

        <View style={styles.toolsGrid}>
          {/* Trusted Contacts */}
          <Pressable
            style={styles.toolCard}
            onPress={() => navigation.navigate('Contacts')}
          >
            <Text style={styles.toolIcon}>♡</Text>
            <Text style={styles.toolTitle}>Trusted Contacts</Text>
            <Text style={styles.toolDescription}>
              Manage your emergency contacts
            </Text>
          </Pressable>

          {/* Location */}
          <Pressable
            style={styles.toolCard}
            onPress={() => navigation.navigate('Location')}
          >
            <Text style={styles.toolIcon}>📍</Text>
            <Text style={styles.toolTitle}>Location</Text>
            <Text style={styles.toolDescription}>
              View your current location
            </Text>
          </Pressable>

                    {/* Safety Tips */}
          <Pressable
            style={styles.toolCard}
            onPress={() => navigation.navigate('SafetyTips')}
          >
            <Text style={styles.toolIcon}>🌷</Text>
            <Text style={styles.toolTitle}>Safety Tips</Text>
            <Text style={styles.toolDescription}>
              Helpful safety information
            </Text>
          </Pressable>

          {/* Alert History */}
          <Pressable
            style={styles.toolCard}
            onPress={() => navigation.navigate('AlertHistory')}
          >
            <Text style={styles.toolIcon}>✧</Text>
            <Text style={styles.toolTitle}>Alert History</Text>
            <Text style={styles.toolDescription}>
              Review previous demo alerts
            </Text>
          </Pressable>
          <Pressable
  style={styles.toolCard}
  onPress={() => navigation.navigate('Profile')}
>
  <Text style={styles.toolIcon}>♡</Text>
  <Text style={styles.toolTitle}>My Profile</Text>
  <Text style={styles.toolDescription}>
    View your account information
  </Text>
</Pressable>

        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>Your Safety Status</Text>
          <Text style={styles.statusText}>
            Location sharing is currently inactive.
          </Text>
          <Text style={styles.statusNote}>
            Location is retrieved only when you request it on the Location screen.
          </Text>
        </View>

       <Pressable
  style={styles.logoutButton}
  onPress={handleLogout}
>
  <Text style={styles.logoutText}>Log Out</Text>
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
  header: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  smallText: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: '#B49AAF',
  },
  heading: {
    fontSize: 25,
    fontWeight: '600',
    fontFamily: 'serif',
    color: '#A66F91',
    marginTop: 7,
  },
  headerIcon: {
    fontSize: 36,
  },
  headerActions: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
},

settingsButton: {
  width: 42,
  height: 42,
  borderRadius: 15,
  backgroundColor: '#F3EAF8',
  borderWidth: 1,
  borderColor: '#E8D8EE',
  justifyContent: 'center',
  alignItems: 'center',
},

settingsIcon: {
  fontSize: 23,
  color: '#94739E',
},
  welcomeCard: {
    backgroundColor: '#F3EAF8',
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E8D8EE',
  },
  welcomeTitle: {
    fontSize: 19,
    fontWeight: '600',
    color: '#94739E',
  },
  welcomeText: {
    fontSize: 13,
    color: '#947F9B',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '600',
    fontFamily: 'serif',
    color: '#A66F91',
    marginHorizontal: 22,
    marginTop: 27,
    marginBottom: 15,
  },
  sosContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 25,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0DCE8',
  },
  sosIcon: {
    fontSize: 30,
    color: '#C78FAF',
  },
  sosTitle: {
    fontSize: 21,
    color: '#A66F91',
    fontWeight: '600',
    marginTop: 5,
  },
  sosDescription: {
    fontSize: 12,
    color: '#94758D',
    textAlign: 'center',
    marginTop: 8,
  },
  sosButton: {
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: '#D76D91',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    elevation: 5,
    borderWidth: 5,
    borderColor: '#F8DCE8',
    flex: 1,
  },
  sosButtonText: {
    color: '#FFFFFF',
    fontSize: 37,
    fontWeight: 'bold',
  },
  sosSubText: {
    color: '#FFFFFF',
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 2,
  },
  sosNote: {
    fontSize: 10,
    color: '#B49AAF',
    marginTop: 15,
  },
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },
 toolCard: {
  width: '48%',
  height: 145,
  backgroundColor: '#F3EAF8',
  padding: 17,
  borderRadius: 20,
  marginBottom: 13,
  borderWidth: 1,
  borderColor: '#E8D8EE',
  justifyContent: 'center',
},
  toolIcon: {
    fontSize: 27,
    marginBottom: 12,
  },
  toolTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94739E',
  },
  toolDescription: {
    fontSize: 11,
    color: '#947F9B',
    marginTop: 6,
    lineHeight: 16,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 12,
    padding: 19,
    borderRadius: 20,
    borderColor: '#F0DCE8',
    borderWidth: 1,
  },
  statusTitle: {
    fontSize: 17,
    color: '#A66F91',
    fontWeight: '600',
  },
  statusText: {
    fontSize: 13,
    color: '#94758D',
    marginTop: 9,
  },
  statusNote: {
    fontSize: 10,
    color: '#B49AAF',
    marginTop: 7,
  },
  logoutButton: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 15,
    alignItems: 'center',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#DCC8E8',
  },
  logoutText: {
    color: '#94739E',
    fontWeight: '600',
  },
  footer: {
    textAlign: 'center',
    color: '#B49AAF',
    fontSize: 10,
    letterSpacing: 1.5,
    marginVertical: 25,
  },



shakeCard: {
  backgroundColor: '#FFF9FC',
  borderRadius: 18,
  padding: 15,
  marginBottom: 20,
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#EEDDEB',
},

shakeIcon: {
  width: 46,
  height: 46,
  borderRadius: 15,
  backgroundColor: '#F0E5F4',
  justifyContent: 'center',
  alignItems: 'center',
  marginRight: 12,
},

shakeEmoji: {
  fontSize: 25,
  color: '#986B91',
},

shakeInfo: {
  flex: 1,
},

shakeTitle: {
  fontSize: 15,
  fontWeight: 'bold',
  color: '#80536F',
},

shakeDescription: {
  fontSize: 11,
  color: '#987D91',
  marginTop: 4,
},

shakeStatus: {
  fontSize: 11,
  color: '#A66F91',
  marginTop: 6,
  fontWeight: '600',
},

shakeButton: {
  backgroundColor: '#D9C4DE',
  paddingVertical: 9,
  paddingHorizontal: 14,
  borderRadius: 10,
  marginLeft: 8,
},

shakeButtonActive: {
  backgroundColor: '#A66F91',
},

shakeButtonText: {
  color: '#FFFFFF',
  fontWeight: 'bold',
  fontSize: 12,
},

safetyControls: {
  flexDirection: 'row',
  alignItems: 'stretch',
  justifyContent: 'space-between',
  gap: 12,
  marginBottom: 20,
},

shakeCard: {
  flex: 1,
  backgroundColor: '#FFF9FC',
  borderRadius: 20,
  padding: 14,
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 1,
  borderColor: '#EEDDEB',
},

shakeEmoji: {
  fontSize: 25,
  color: '#986B91',
  marginBottom: 5,
},

shakeTitle: {
  fontSize: 13,
  fontWeight: 'bold',
  color: '#80536F',
  textAlign: 'center',
},

shakeStatus: {
  fontSize: 11,
  color: '#A66F91',
  marginVertical: 7,
  fontWeight: '600',
},

shakeButton: {
  backgroundColor: '#D9C4DE',
  paddingVertical: 8,
  paddingHorizontal: 13,
  borderRadius: 10,
},

shakeButtonActive: {
  backgroundColor: '#A66F91',
},

shakeButtonText: {
  color: '#FFFFFF',
  fontWeight: 'bold',
  fontSize: 11,
},

safetyControls: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'stretch',
  gap: 12,
  marginBottom: 20,
},

shakeSOSButton: {
  backgroundColor: '#A887B9',
},

shakeSOSButtonActive: {
  backgroundColor: '#805B99',
},


shakeButtonTitle: {
  color: '#FFFFFF',
  fontSize: 17,
  fontWeight: 'bold',
  textAlign: 'center',
  width: '100%',
  includeFontPadding: false,
},

shakeButtonSubtitle: {
  color: '#FFFFFF',
  fontSize: 12,
  fontWeight: '600',
  textAlign: 'center',
  marginTop: 5,
  width: '100%',
},
senseCard: {
  marginHorizontal: 20,
  marginTop: 25,
  marginBottom: 5,
  padding: 18,
  borderRadius: 22,
  backgroundColor: '#F3EAF8',
  borderWidth: 1,
  borderColor: '#E3D3EB',
  flexDirection: 'row',
  alignItems: 'center',
},

senseIconContainer: {
  width: 52,
  height: 52,
  borderRadius: 17,
  backgroundColor: '#FFFFFF',
  justifyContent: 'center',
  alignItems: 'center',
  marginRight: 14,
},

senseIcon: {
  fontSize: 30,
  color: '#A66F91',
},

senseInfo: {
  flex: 1,
},

senseTitle: {
  fontSize: 17,
  fontWeight: 'bold',
  color: '#94739E',
},

senseDescription: {
  fontSize: 11,
  color: '#947F9B',
  marginTop: 5,
  lineHeight: 16,
},

senseExplore: {
  fontSize: 11,
  color: '#A66F91',
  fontWeight: 'bold',
  marginTop: 9,
},

senseArrow: {
  fontSize: 28,
  color: '#A66F91',
  marginLeft: 5,
},

});
