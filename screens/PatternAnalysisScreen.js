
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { supabase } from '../lib/supabase';

const stopWords = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were',
  'to', 'of', 'and', 'or', 'in', 'on', 'at',
  'for', 'with', 'this', 'that', 'it', 'i',
  'me', 'my', 'he', 'she', 'they', 'you',
  'we', 'has', 'have', 'had', 'from', 'as',
]);

const tokenize = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2 && !stopWords.has(word));
};

const calculateSimilarity = (textA, textB, allTexts) => {
  const documents = allTexts.map(tokenize);
  const tokensA = tokenize(textA);
  const tokensB = tokenize(textB);

  const vocabulary = [...new Set(documents.flat())];

  const vectorize = (tokens) => {
    return vocabulary.map(word => {
      const termCount = tokens.filter(
        token => token === word
      ).length;

      const tf = termCount / (tokens.length || 1);

      const documentFrequency = documents.filter(
        doc => doc.includes(word)
      ).length;

      const idf =
        Math.log(
          (documents.length + 1) /
          (documentFrequency + 1)
        ) + 1;

      return tf * idf;
    });
  };

  const vectorA = vectorize(tokensA);
  const vectorB = vectorize(tokensB);

  const dotProduct = vectorA.reduce(
    (sum, value, index) =>
      sum + value * vectorB[index],
    0
  );

  const magnitudeA = Math.sqrt(
    vectorA.reduce((sum, value) => sum + value * value, 0)
  );

  const magnitudeB = Math.sqrt(
    vectorB.reduce((sum, value) => sum + value * value, 0)
  );

  if (!magnitudeA || !magnitudeB) return 0;

  return dotProduct / (magnitudeA * magnitudeB);
};

export default function PatternAnalysisScreen({ navigation }) {
  const [incidents, setIncidents] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadIncidents = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error('Please log in again.');
      }

      const { data, error } = await supabase
        .from('harassment_incidents')
        .select(
          'id, platform, account_label, incident_category, incident_date, description, created_at'
        )
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setIncidents(data || []);
      setAnalysis(null);
    } catch (error) {
      console.log('Incident retrieval error:', error);
      Alert.alert('Loading Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIncidents();
  }, []);

  const runAnalysis = () => {
    if (incidents.length < 2) {
      Alert.alert(
        'More Incidents Needed',
        'Add at least two incidents before comparing patterns.'
      );
      return;
    }

    const findings = [];

    const accountGroups = {};

    incidents.forEach(incident => {
      const label = incident.account_label
        ?.trim()
        .toLowerCase();

      if (label) {
        if (!accountGroups[label]) {
          accountGroups[label] = 0;
        }

        accountGroups[label]++;
      }
    });

    Object.entries(accountGroups).forEach(([label, count]) => {
      if (count >= 2) {
        findings.push({
          title: 'Repeated Account Label',
          description:
            `The label "${label}" appears in ${count} saved incidents.`,
        });
      }
    });

    const categoryGroups = {};

    incidents.forEach(incident => {
      const category = incident.incident_category;

      categoryGroups[category] =
        (categoryGroups[category] || 0) + 1;
    });

    Object.entries(categoryGroups).forEach(([category, count]) => {
      if (count >= 2) {
        findings.push({
          title: 'Recurring Incident Category',
          description:
            `"${category}" appears in ${count} saved incidents.`,
        });
      }
    });

    const descriptions = incidents.map(
      incident => incident.description || ''
    );

    const similarPairs = [];

    for (let i = 0; i < incidents.length; i++) {
      for (let j = i + 1; j < incidents.length; j++) {
        const similarity = calculateSimilarity(
          descriptions[i],
          descriptions[j],
          descriptions
        );

        if (similarity >= 0.30) {
          similarPairs.push({
            first: i,
            second: j,
            score: Math.round(similarity * 100),
          });
        }
      }
    }

    similarPairs.sort((a, b) => b.score - a.score);

    similarPairs.forEach(pair => {
      findings.push({
        title: 'Similar Incident Descriptions',
        description:
          `Incidents ${pair.first + 1} and ${pair.second + 1} have ${pair.score}% text similarity.`,
      });
    });

    setAnalysis({
      total: incidents.length,
      findings,
      similarPairs,
    });
  };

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
          <Text style={styles.tag}>HERWORLD SENSE</Text>
          <Text style={styles.title}>Pattern Analysis</Text>
          <Text style={styles.subtitle}>
            Review your saved incidents and discover
            possible recurring patterns.
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>
            SAVED INCIDENTS
          </Text>

          {loading ? (
            <ActivityIndicator color="#A66F91" />
          ) : (
            <Text style={styles.summaryNumber}>
              {incidents.length}
            </Text>
          )}

          <Text style={styles.summaryDescription}>
            Your privately recorded incidents
          </Text>
        </View>

        <Pressable
          style={styles.analyzeButton}
          onPress={runAnalysis}
          disabled={loading}
        >
          <Text style={styles.analyzeButtonText}>
            ✧ Analyze My Patterns
          </Text>
        </Pressable>

        <Pressable
          style={styles.refreshButton}
          onPress={loadIncidents}
          disabled={loading}
        >
          <Text style={styles.refreshText}>
            Refresh Incidents
          </Text>
        </Pressable>

        {analysis && (
          <View style={styles.resultsContainer}>
            <Text style={styles.sectionTitle}>
              Analysis Results
            </Text>

            <View style={styles.resultCard}>
              <Text style={styles.resultHeading}>
                Analysis Summary
              </Text>

              <Text style={styles.resultText}>
                {analysis.total} incidents were compared.
              </Text>

              <Text style={styles.resultText}>
                {analysis.findings.length} possible patterns
                or similarities were identified.
              </Text>
            </View>

            {analysis.findings.length === 0 ? (
              <View style={styles.resultCard}>
                <Text style={styles.resultHeading}>
                  No Recurring Patterns Detected
                </Text>

                <Text style={styles.resultText}>
                  The current records did not meet the
                  analysis criteria. This does not mean
                  harassment did not occur.
                </Text>
              </View>
            ) : (
              analysis.findings.map((finding, index) => (
                <View
                  key={index}
                  style={styles.findingCard}
                >
                  <Text style={styles.findingNumber}>
                    FINDING {index + 1}
                  </Text>

                  <Text style={styles.findingTitle}>
                    {finding.title}
                  </Text>

                  <Text style={styles.findingDescription}>
                    {finding.description}
                  </Text>
                </View>
              ))
            )}

            <Text style={styles.disclaimer}>
              These are possible patterns based on saved
              information, not proof of identity, intent
              or wrongdoing.
            </Text>
          </View>
        )}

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
    justifyContent: 'center',
    alignItems: 'center',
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
    paddingTop: 27,
    paddingBottom: 20,
  },
  tag: {
    fontSize: 10,
    letterSpacing: 2,
    color: '#B18AA8',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontFamily: 'serif',
    fontWeight: 'bold',
    color: '#A66F91',
    marginTop: 9,
  },
  subtitle: {
    fontSize: 12,
    color: '#94758D',
    lineHeight: 20,
    marginTop: 9,
  },
  summaryCard: {
    backgroundColor: '#F0EAF7',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 10,
    letterSpacing: 2,
    color: '#94739E',
    fontWeight: 'bold',
  },
  summaryNumber: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#A66F91',
    marginTop: 7,
  },
  summaryDescription: {
    fontSize: 11,
    color: '#806F83',
    marginTop: 4,
  },
  analyzeButton: {
    backgroundColor: '#A66F91',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 17,
    borderRadius: 16,
    alignItems: 'center',
  },
  analyzeButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  refreshButton: {
    marginTop: 12,
    alignItems: 'center',
    padding: 10,
  },
  refreshText: {
    color: '#94739E',
    fontSize: 12,
    fontWeight: '600',
  },
  resultsContainer: {
    marginTop: 18,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'serif',
    color: '#A66F91',
    marginHorizontal: 22,
    marginBottom: 13,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0DCE8',
    marginBottom: 12,
  },
  resultHeading: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#94739E',
    marginBottom: 9,
  },
  resultText: {
    fontSize: 12,
    color: '#806F83',
    lineHeight: 19,
    marginTop: 3,
  },
  findingCard: {
    backgroundColor: '#F3EAF8',
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E8D8EE',
    marginBottom: 12,
  },
  findingNumber: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: '#A66F91',
    fontWeight: 'bold',
  },
  findingTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#94739E',
    marginTop: 8,
  },
  findingDescription: {
    fontSize: 12,
    color: '#806F83',
    lineHeight: 19,
    marginTop: 7,
  },
  disclaimer: {
    marginHorizontal: 22,
    fontSize: 10,
    color: '#94758D',
    lineHeight: 17,
    marginTop: 5,
  },
  footer: {
    textAlign: 'center',
    color: '#B49AAF',
    fontSize: 10,
    letterSpacing: 2,
    marginVertical: 25,
  },
});
