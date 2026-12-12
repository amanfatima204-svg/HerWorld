
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
} from 'react-native';

export default function HerWorldSenseScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <Text style={styles.headerIcon}>✧</Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.tag}>HERWORLD INTELLIGENCE</Text>
          <Text style={styles.title}>HerWorld SENSE</Text>
          <Text style={styles.subtitle}>
            Awareness, support and smarter responses
            to harassment and unusual activities.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Explore SENSE
        </Text>

        <Pressable
          style={styles.signalCard}
          onPress={() => navigation.navigate('SilentSignal')}
        >
          <Text style={styles.cardIcon}>♡</Text>
          <Text style={styles.cardTitle}>Silent Signal</Text>
          <Text style={styles.cardDescription}>
            A discreet support feature for physical
            harassment situations.
          </Text>
          <Text style={styles.openText}>
            Explore feature  →
          </Text>
        </Pressable>

        <Pressable
          style={styles.patternCard}
          onPress={() => navigation.navigate('PatternRecognition')}
        >
          <Text style={styles.cardIcon}>✧</Text>
          <Text style={styles.cardTitle}>
            Pattern Recognition
          </Text>
          <Text style={styles.cardDescription}>
            Identify recurring patterns in online
            harassment using evidence you provide.
          </Text>
          <Text style={styles.openText}>
            Explore feature  →
          </Text>
        </Pressable>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>
            A smarter approach to safety ♡
          </Text>
          <Text style={styles.noteText}>
            SENSE brings together discreet support
            and evidence-based pattern awareness.
            Its features assist users but cannot
            guarantee protection or establish someone's guilt.
          </Text>
        </View>

        <Text style={styles.footer}>
          HERWORLD SENSE ♡
        </Text>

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
    paddingTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#F3EAF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 32,
    color: '#94739E',
    marginTop: -5,
  },
  headerIcon: {
    fontSize: 35,
    color: '#B47DA8',
  },
  intro: {
    paddingHorizontal: 23,
    paddingTop: 30,
    paddingBottom: 25,
  },
  tag: {
    fontSize: 10,
    letterSpacing: 2,
    color: '#B18AA8',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 31,
    fontFamily: 'serif',
    fontWeight: 'bold',
    color: '#A66F91',
    marginTop: 9,
  },
  subtitle: {
    fontSize: 13,
    color: '#94758D',
    lineHeight: 21,
    marginTop: 9,
  },
  sectionTitle: {
    fontSize: 19,
    fontFamily: 'serif',
    color: '#A66F91',
    fontWeight: '600',
    marginHorizontal: 22,
    marginBottom: 14,
  },
  signalCard: {
    backgroundColor: '#F7EAF3',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 22,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#EED6E5',
  },
  patternCard: {
    backgroundColor: '#F0EAF7',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 22,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#E2D7ED',
  },
  cardIcon: {
    fontSize: 29,
    color: '#A66F91',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#94739E',
  },
  cardDescription: {
    fontSize: 12,
    color: '#806F83',
    lineHeight: 19,
    marginTop: 8,
  },
  openText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#A66F91',
    marginTop: 17,
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 10,
    padding: 18,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#F0DCE8',
  },
  noteTitle: {
    fontSize: 15,
    color: '#A66F91',
    fontWeight: '600',
  },
  noteText: {
    fontSize: 11,
    color: '#94758D',
    lineHeight: 18,
    marginTop: 8,
  },
  footer: {
    textAlign: 'center',
    color: '#B49AAF',
    fontSize: 10,
    letterSpacing: 2,
    marginVertical: 25,
  },
});
