import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { deleteCredential, saveCredential } from '../services/authService';

export default function SettingsScreen() {
  const [pin, setPin] = useState('');
  const [msg, setMsg] = useState('');
  const router = useRouter();

  async function handleSavePin() {
    if (!pin) return;
    await saveCredential('pin', pin);
    setMsg('✅ PIN sauvegardé !');
    setPin('');
  }

  async function handleRemovePin() {
    await deleteCredential('pin');
    setMsg('🔓 PIN supprimé.');
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>Paramètres</Text>

      <Text>Définir ou modifier le PIN :</Text>
      <TextInput
        value={pin}
        onChangeText={setPin}
        secureTextEntry
        placeholder="Nouveau PIN"
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />
      <Button title="💾 Enregistrer le PIN" onPress={handleSavePin} />

      <View style={{ height: 10 }} />
      <Button title="❌ Supprimer le PIN" color="red" onPress={handleRemovePin} />

      {msg ? <Text style={{ marginTop: 20, color: 'green' }}>{msg}</Text> : null}
    </View>
  );
}
