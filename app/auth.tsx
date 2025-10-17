import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { getCredential } from '../services/authService';

export default function AuthScreen() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleUnlock() {
    const savedPin = await getCredential('pin');
    if (savedPin === pin) router.push('/');
    else setError('PIN incorrect ❌');
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18 }}>Entrez votre PIN :</Text>
      <TextInput
        value={pin}
        onChangeText={setPin}
        secureTextEntry
        placeholder="PIN"
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />
      <Button title="Déverrouiller" onPress={handleUnlock} />
      {error ? <Text style={{ color: 'red', marginTop: 10 }}>{error}</Text> : null}
    </View>
  );
}
