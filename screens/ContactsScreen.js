
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { supabase } from '../lib/supabase';

export default function ContactsScreen({ navigation }) {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [userId, setUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const loadContacts = async () => {
      try {
        const { data: { user }, error: userError } =
          await supabase.auth.getUser();

        if (userError || !user) {
          Alert.alert('Login Required', 'Please log in again.');
          navigation.replace('Login');
          return;
        }

        setUserId(user.id);

        const { data, error } = await supabase
          .from('trusted_contacts')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        setContacts(data || []);
      } catch (error) {
        Alert.alert('Error', error.message || 'Could not load contacts.');
      } finally {
        setIsLoading(false);
      }
    };

    loadContacts();
  }, [navigation]);
  
const addContact = async () => {
  if (!name.trim() || !phone.trim()) {
    Alert.alert('Missing details', 'Please enter a name and phone number.');
    return;
  }

  if (!userId) {
    Alert.alert('Login Required', 'Please log in again.');
    return;
  }

  try {
    setIsSaving(true);

    if (editingId) {
      const { data, error } = await supabase
        .from('trusted_contacts')
        .update({
          name: name.trim(),
          phone: phone.trim(),
        })
        .eq('id', editingId)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;

      setContacts((previousContacts) =>
        previousContacts.map((contact) =>
          contact.id === editingId ? data : contact
        )
      );

      Alert.alert('Updated', 'Contact updated successfully.');
    } else {
      const { data, error } = await supabase
        .from('trusted_contacts')
        .insert({
          user_id: userId,
          name: name.trim(),
          phone: phone.trim(),
        })
        .select()
        .single();

      if (error) throw error;

      setContacts((previousContacts) => [data, ...previousContacts]);

      Alert.alert('Success', 'Contact saved to your HerWorld account.');
    }

    setName('');
    setPhone('');
    setEditingId(null);

  } catch (error) {
    Alert.alert('Error', error.message || 'Could not save contact.');
  } finally {
    setIsSaving(false);
  }
};
const editContact = (contact) => {
  setName(contact.name);
  setPhone(contact.phone);
  setEditingId(contact.id);
};

  const removeContact = (id) => {
    Alert.alert(
      'Remove Contact',
      'Are you sure you want to remove this contact?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('trusted_contacts')
                .delete()
                .eq('id', id)
                .eq('user_id', userId);

              if (error) {
                throw error;
              }

              setContacts((previousContacts) =>
                previousContacts.filter((contact) => contact.id !== id)
              );

              Alert.alert('Removed', 'Contact removed successfully.');
            } catch (error) {
              Alert.alert('Error', error.message || 'Could not remove contact.');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <Text style={styles.eyebrow}>YOUR SAFETY CIRCLE</Text>
      <Text style={styles.title}>Trusted Contacts</Text>
      <Text style={styles.subtitle}>
        Add people you trust to your personal safety circle.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>CONTACT NAME</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter full name"
          placeholderTextColor="#A69BA8"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>PHONE NUMBER</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter phone number"
          placeholderTextColor="#A69BA8"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <TouchableOpacity
          style={[styles.addButton, isSaving && { opacity: 0.6 }]}
          onPress={addContact}
          disabled={isSaving || isLoading}
        >
          {isSaving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
<Text style={styles.addButtonText}>
  {editingId ? 'Save Changes' : '＋ Add Contact'}
</Text>
          )}
          {editingId && (
  <TouchableOpacity
    onPress={() => {
      setName('');
      setPhone('');
      setEditingId(null);
    }}
    style={{ alignItems: 'center', marginTop: 15 }}
  >
    <Text style={{ color: '#A65D88', fontWeight: '600' }}>
      Cancel Editing
    </Text>
  </TouchableOpacity>
)}
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>
        Saved Contacts ({contacts.length})
      </Text>

      {isLoading ? (
        <ActivityIndicator size="large" color="#C77DA9" />
      ) : contacts.length === 0 ? (
        <Text style={styles.note}>No contacts added yet.</Text>
      ) : (
        contacts.map((contact) => (
          <View key={contact.id} style={styles.contactCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {contact.name.charAt(0).toUpperCase()}
              </Text>
            </View>

            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{contact.name}</Text>
              <Text style={styles.contactPhone}>{contact.phone}</Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
  <TouchableOpacity onPress={() => editContact(contact)}>
    <Text style={styles.edit}>Edit</Text>
  </TouchableOpacity>

  <TouchableOpacity
    onPress={() => removeContact(contact.id)}
    style={{ marginTop: 10 }}
  >
    <Text style={styles.remove}>Remove</Text>
  </TouchableOpacity>
</View>
          </View>
        ))
      )}

      <Text style={styles.note}>
        Contacts are stored in your HerWorld Supabase account.
        This feature does not send notifications or contact anyone.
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
    padding: 24,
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
    marginBottom: 25,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 22,
    marginBottom: 30,
  },
  label: {
    color: '#775D76',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#FFF5FA',
    borderWidth: 1,
    borderColor: '#F0DCEB',
    borderRadius: 12,
    padding: 14,
    color: '#513B52',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#C77DA9',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 22,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  sectionTitle: {
    color: '#513B52',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#F5E3F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#A65D88',
    fontSize: 18,
    fontWeight: 'bold',
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  contactName: {
    color: '#513B52',
    fontWeight: 'bold',
    fontSize: 14,
  },
  contactPhone: {
    color: '#9B8B9B',
    fontSize: 12,
    marginTop: 4,
  },
  remove: {
    color: '#C16D91',
    fontSize: 12,
    fontWeight: 'bold',
  },
  note: {
    color: '#A394A2',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 15,
    marginBottom: 35,
  },
  edit: {
  color: '#94739E',
  fontSize: 12,
  fontWeight: 'bold',
},
});
