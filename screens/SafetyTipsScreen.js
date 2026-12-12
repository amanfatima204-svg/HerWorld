
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const tips = [
  {
    icon: '📍',
    title: 'Stay Aware of Your Surroundings',
    description:
      'Pay attention to your surroundings when travelling. Choose familiar, well-lit public areas whenever possible.',
  },
  {
    icon: '♡',
    title: 'Keep Trusted People Informed',
    description:
      'When appropriate, let someone you trust know your general plans and expected arrival time.',
  },
  {
    icon: '📱',
    title: 'Keep Your Phone Ready',
    description:
      'Keep your phone charged and know how to access its emergency features.',
  },
  {
    icon: '🚶‍♀️',
    title: 'Plan Your Journey',
    description:
      'Think ahead about your transport options and choose routes with accessible public places.',
  },
  {
    icon: '🌷',
    title: 'Trust Your Comfort Level',
    description:
      'You can leave an uncomfortable situation, decline unwanted interactions, and ask a trusted person for support.',
  },
  {
    icon: '🆘',
    title: 'Know Where to Get Help',
    description:
      'Learn about reliable local support services and emergency resources before you need them.',
  },
];

export default function SafetyTipsScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <Text style={styles.eyebrow}>HERWORLD CARE GUIDE</Text>
      <Text style={styles.title}>Safety Tips 🌷</Text>
      <Text style={styles.subtitle}>
        Small steps and thoughtful planning can help you feel more prepared.
      </Text>

      {tips.map((tip, index) => (
        <View key={index} style={styles.tipCard}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>{tip.icon}</Text>
          </View>

          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipDescription}>{tip.description}</Text>
          </View>
        </View>
      ))}

      <View style={styles.footerCard}>
        <Text style={styles.footerTitle}>Remember ♡</Text>
        <Text style={styles.footerText}>
          Your safety matters. These tips are general guidance, not a guarantee
          of safety. Seek help from trusted people or appropriate local services
          whenever needed.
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
    marginBottom: 24,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 19,
    marginBottom: 14,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#F0DCEB',
  },
  iconCircle: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#F8EAF3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 21,
  },
  tipContent: {
    flex: 1,
    marginLeft: 13,
  },
  tipTitle: {
    color: '#795477',
    fontSize: 15,
    fontWeight: 'bold',
  },
  tipDescription: {
    color: '#968596',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },
  footerCard: {
    backgroundColor: '#F3EAF8',
    padding: 19,
    borderRadius: 19,
    marginTop: 10,
    marginBottom: 30,
  },
  footerTitle: {
    color: '#795477',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerText: {
    color: '#8E7C8E',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },
});
