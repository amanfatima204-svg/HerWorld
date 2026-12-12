
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../lib/supabase';

const platforms = [
  'Instagram',
  'WhatsApp',
  'Facebook',
  'TikTok',
  'Other',
];

const categories = [
  'Repeated unwanted messages',
  'Threatening language',
  'Unwanted contact',
  'Harassing comments',
  'Impersonation',
  'Other',
];

export default function PatternRecognitionScreen({ navigation }) {
  const [platform, setPlatform] = useState('Instagram');
  const [category, setCategory] = useState(
    'Repeated unwanted messages'
  );
  const [accountLabel, setAccountLabel] = useState('');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  // Select a screenshot from the phone gallery
  const pickScreenshot = async () => {
    try {
      setImageLoading(true);

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 1,
      });

      if (!result.canceled && result.assets?.length > 0) {
        setSelectedImage(result.assets[0]);
      }
    } catch (error) {
      console.log('Image picker error:', error);

      Alert.alert(
        'Image Selection Error',
        'Could not select the screenshot. Please try again.'
      );
    } finally {
      setImageLoading(false);
    }
  };

const saveIncident = async () => {
  if (!description.trim()) {
    Alert.alert(
      'Description Required',
      'Please describe the incident before saving.'
    );
    return;
  }

  let fileExtension = null;
  let contentType = null;

  if (selectedImage) {
    const mimeType = selectedImage.mimeType?.toLowerCase();
    const fileName = selectedImage.fileName?.toLowerCase() || '';

    if (mimeType === 'image/jpeg' || fileName.endsWith('.jpg') || fileName.endsWith('.jpeg')) {
      fileExtension = 'jpg';
      contentType = 'image/jpeg';
    } else if (mimeType === 'image/png' || fileName.endsWith('.png')) {
      fileExtension = 'png';
      contentType = 'image/png';
    } else if (mimeType === 'image/webp' || fileName.endsWith('.webp')) {
      fileExtension = 'webp';
      contentType = 'image/webp';
    }

    if (!fileExtension) {
      Alert.alert(
        'Unsupported Image',
        'Please select a JPG, PNG, or WEBP screenshot.'
      );
      return;
    }

    if (selectedImage.fileSize && selectedImage.fileSize > 5 * 1024 * 1024) {
      Alert.alert(
        'Image Too Large',
        'Please select an image smaller than 5 MB.'
      );
      return;
    }
  }

  let incidentSaved = false;

  try {
    setLoading(true);

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      Alert.alert(
        'Login Required',
        'Please log in again before saving an incident.'
      );
      return;
    }

    const { data: incident, error: insertError } = await supabase
      .from('harassment_incidents')
      .insert({
        user_id: user.id,
        platform,
        account_label: accountLabel.trim() || null,
        incident_category: category,
        description: description.trim(),
        extracted_text: null,
        review_status: 'user_reviewed',
      })
      .select('id')
      .single();

    if (insertError) {
      throw insertError;
    }

    incidentSaved = true;
    if (selectedImage) {
      const filePath = `${user.id}/${incident.id}.${fileExtension}`;

      const response = await fetch(selectedImage.uri);
      const fileBuffer = await response.arrayBuffer();

      if (fileBuffer.byteLength > 5 * 1024 * 1024) {
        throw new Error('The screenshot exceeds the 5 MB upload limit.');
      }

      const { error: uploadError } = await supabase.storage
        .from('harassment-evidence')
        .upload(filePath, fileBuffer, {
          contentType,
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { error: updateError } = await supabase
        .from('harassment_incidents')
        .update({
          screenshot_path: filePath,
        })
        .eq('id', incident.id)
        .eq('user_id', user.id);

      if (updateError) {
        throw updateError;
      }
    }
    Alert.alert(
      'Incident Saved ♡',
      selectedImage
        ? 'Your incident and screenshot evidence have been saved privately.'
        : 'Your incident has been saved privately.',
      [
        {
          text: 'OK',
          onPress: () => {
            setAccountLabel('');
            setDescription('');
            setSelectedImage(null);
          },
        },
      ]
    );

  } catch (error) {
    console.log('Save incident error:', error);

    if (incidentSaved) {
      Alert.alert(
        'Incident Saved, Screenshot Issue',
        `Your incident details were saved, but the screenshot could not be fully uploaded or linked.\n\n${error.message || 'Please try again.'}\n\nYour selected screenshot is still available in the form.`
      );
    } else {
      Alert.alert(
        'Saving Error',
        error.message || 'The incident could not be saved.'
      );
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={
            Platform.OS === 'ios' ? 'interactive' : 'on-drag'
          }
          contentContainerStyle={styles.scrollContent}
        >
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

            <Text style={styles.title}>
              Pattern Recognition
            </Text>

            <Text style={styles.subtitle}>
              Record online harassment incidents to help
              identify recurring patterns over time.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>
              How this works ♡
            </Text>

            <Text style={styles.infoText}>
              Add incidents you want the system to analyze.
              Screenshots can also be selected as supporting
              evidence. Text extraction and further analysis
              will be added in the next stage.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>
            Record an Incident
          </Text>

          <View style={styles.formCard}>
            <Text style={styles.label}>
              Platform
            </Text>

            <View style={styles.optionsContainer}>
              {platforms.map(item => (
                <Pressable
                  key={item}
                  style={[
                    styles.option,
                    platform === item && styles.selectedOption,
                  ]}
                  onPress={() => setPlatform(item)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      platform === item && styles.selectedOptionText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>
              Incident Category
            </Text>

            <View style={styles.optionsContainer}>
              {categories.map(item => (
                <Pressable
                  key={item}
                  style={[
                    styles.option,
                    category === item && styles.selectedOption,
                  ]}
                  onPress={() => setCategory(item)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      category === item && styles.selectedOptionText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>
              Account Label (Optional)
            </Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Account A or username"
              placeholderTextColor="#B49AAF"
              value={accountLabel}
              onChangeText={setAccountLabel}
              autoCapitalize="none"
              returnKeyType="next"
            />

            <Text style={styles.label}>
              Incident Description
            </Text>

            <TextInput
              style={[
                styles.input,
                styles.descriptionInput,
              ]}
              placeholder="Describe what happened..."
              placeholderTextColor="#B49AAF"
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
              blurOnSubmit={false}
              scrollEnabled
            />

            <Text style={styles.helperText}>
              Only include information you are comfortable
              storing. Avoid sharing passwords or private
              information about other people.
            </Text>

            {/* Screenshot Upload Section */}
            <Text style={styles.label}>
              Screenshot Evidence (Optional)
            </Text>

            <Pressable
              style={styles.uploadButton}
              onPress={pickScreenshot}
              disabled={imageLoading}
            >
              {imageLoading ? (
                <ActivityIndicator color="#94739E" />
              ) : (
                <>
                  <Text style={styles.uploadIcon}>＋</Text>
                  <Text style={styles.uploadButtonText}>
                    Select Screenshot
                  </Text>
                </>
              )}
            </Pressable>

            {selectedImage && (
              <View style={styles.previewContainer}>
                <Text style={styles.previewTitle}>
                  Selected Screenshot ♡
                </Text>

                <Image
                  source={{ uri: selectedImage.uri }}
                  style={styles.previewImage}
                  resizeMode="contain"
                />

                <Pressable
                  style={styles.removeImageButton}
                  onPress={() => setSelectedImage(null)}
                >
                  <Text style={styles.removeImageText}>
                    ✕ Remove Screenshot
                  </Text>
                </Pressable>
              </View>
            )}

            <Text style={styles.helperText}>
  Selected screenshots are uploaded privately when
  you save the incident. Only upload evidence you
  are comfortable storing.
</Text>

            <Pressable
              style={[
                styles.saveButton,
                loading && styles.disabledButton,
              ]}
              onPress={saveIncident}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.saveButtonText}>
                  Save Incident ♡
                </Text>
              )}
            </Pressable>

            <Pressable
              style={styles.analysisButton}
              onPress={() =>
                navigation.navigate('PatternAnalysis')
              }
            >
              <Text style={styles.analysisButtonText}>
                ✧ Analyze My Patterns
              </Text>
            </Pressable>
          </View>

          <Text style={styles.footer}>
            HERWORLD SENSE ♡
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7FA',
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 25,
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
    paddingTop: 27,
    paddingBottom: 18,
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

  infoCard: {
    backgroundColor: '#F0EAF7',
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#E2D7ED',
  },

  infoTitle: {
    fontSize: 15,
    color: '#94739E',
    fontWeight: 'bold',
  },

  infoText: {
    fontSize: 11,
    color: '#806F83',
    lineHeight: 18,
    marginTop: 7,
  },

  sectionTitle: {
    fontSize: 19,
    fontFamily: 'serif',
    color: '#A66F91',
    fontWeight: '600',
    marginHorizontal: 22,
    marginTop: 25,
    marginBottom: 13,
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#F0DCE8',
  },

  label: {
    fontSize: 13,
    color: '#94739E',
    fontWeight: '600',
    marginTop: 17,
    marginBottom: 10,
  },

  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  option: {
    backgroundColor: '#FFF7FA',
    borderWidth: 1,
    borderColor: '#EBDCEB',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 13,
  },

  selectedOption: {
    backgroundColor: '#EADDED',
    borderColor: '#B48AAE',
  },

  optionText: {
    fontSize: 11,
    color: '#94758D',
  },

  selectedOptionText: {
    color: '#80536F',
    fontWeight: 'bold',
  },

  input: {
    backgroundColor: '#FFF9FC',
    borderWidth: 1,
    borderColor: '#EBDCEB',
    borderRadius: 13,
    padding: 13,
    fontSize: 12,
    color: '#49354B',
  },

  descriptionInput: {
    minHeight: 115,
    maxHeight: 180,
    paddingTop: 13,
  },

  helperText: {
    fontSize: 10,
    color: '#A18CA0',
    lineHeight: 16,
    marginTop: 9,
  },

  uploadButton: {
    backgroundColor: '#F3EAF8',
    borderWidth: 1,
    borderColor: '#DCCCE8',
    borderStyle: 'dashed',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },

  uploadIcon: {
    fontSize: 22,
    color: '#94739E',
  },

  uploadButtonText: {
    fontSize: 13,
    color: '#94739E',
    fontWeight: 'bold',
  },

  previewContainer: {
    marginTop: 15,
    padding: 12,
    backgroundColor: '#FFF7FA',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EBDCEB',
  },

  previewTitle: {
    fontSize: 12,
    color: '#94739E',
    fontWeight: 'bold',
    marginBottom: 10,
  },

  previewImage: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    backgroundColor: '#F0EAF7',
  },

  removeImageButton: {
    alignSelf: 'center',
    marginTop: 12,
    padding: 8,
  },

  removeImageText: {
    color: '#B46D8C',
    fontSize: 11,
    fontWeight: 'bold',
  },

  saveButton: {
    backgroundColor: '#A66F91',
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    marginTop: 22,
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  analysisButton: {
    backgroundColor: '#F0EAF7',
    borderWidth: 1,
    borderColor: '#DCCCE8',
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },

  analysisButtonText: {
    color: '#94739E',
    fontSize: 13,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#B49AAF',
    fontSize: 10,
    letterSpacing: 2,
    marginVertical: 25,
  },
});
