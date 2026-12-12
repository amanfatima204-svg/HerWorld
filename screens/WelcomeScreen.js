
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Pressable,
  SafeAreaView,
} from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF7FA" />

      <View style={styles.topDecoration}>
        <Text style={styles.bow}>🎀</Text>
        <Text style={styles.sparkle}>✧</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.flower}>✿</Text>
        <Text style={styles.title}>HerWorld</Text>
        <Text style={styles.tagline}>
          Your World. Your Safety. Your Freedom.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.description}>
          A little more confidence, a little more freedom,
          and support whenever you need it.
        </Text>

        <View style={styles.illustration}>
          <Text style={styles.illustrationIcon}>🌷</Text>
          <Text style={styles.illustrationText}>Your safety matters.</Text>
          <Text style={styles.illustrationSubtext}>
            Feel confident wherever life takes you.
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.buttonText}>Get Started →</Text>
        </Pressable>

        <Text style={styles.footer}>
          MADE WITH CARE ♡ FOR EVERY WOMAN
        </Text>
      </View>

      <View style={styles.bottomDecoration}>
        <Text style={styles.sparkle}>✧</Text>
        <Text style={styles.bow}>🎀</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF7FA' },
  topDecoration: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingTop: 15,
  },
  bottomDecoration: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingBottom: 15,
  },
  bow: { fontSize: 32 },
  sparkle: { fontSize: 32, color: '#B49ACD' },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  flower: { fontSize: 48, color: '#C78FAF', marginBottom: 8 },
  title: {
    fontSize: 48,
    fontWeight: '600',
    fontFamily: 'serif',
    color: '#A66F91',
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 13,
    color: '#94758D',
    marginTop: 12,
    textAlign: 'center',
  },
  divider: {
    width: 65,
    height: 2,
    backgroundColor: '#DCC8E8',
    marginVertical: 25,
  },
  description: {
    fontSize: 16,
    lineHeight: 25,
    color: '#756579',
    textAlign: 'center',
  },
  illustration: {
    width: '100%',
    backgroundColor: '#F3EAF8',
    borderRadius: 28,
    paddingVertical: 30,
    paddingHorizontal: 15,
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#E8D8EE',
  },
  illustrationIcon: { fontSize: 45, marginBottom: 12 },
  illustrationText: {
    fontSize: 19,
    fontWeight: '600',
    color: '#94739E',
  },
  illustrationSubtext: {
    fontSize: 13,
    color: '#947F9B',
    marginTop: 8,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#C78FAF',
    width: '100%',
    paddingVertical: 17,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  footer: {
    fontSize: 10,
    letterSpacing: 1.5,
    color: '#B49AAF',
    marginTop: 28,
  },
});
