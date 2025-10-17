import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Button, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getCredential } from '../services/authService';
import { addNote, getAllNotes, initDb } from '../services/dbService';

export default function NotesScreen() {
  const [notes, setNotes] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();

  useEffect(() => {
    (async () => {
      await initDb();
      const token = await getCredential('pin');
      if (token) router.push('/auth');
      const n = await getAllNotes();
      setNotes(n);
    })();
  }, []);

  async function handleAddNote() {
    if (!title) return;
    await addNote(title, content);
    const n = await getAllNotes();
    setNotes(n);
    setTitle('');
    setContent('');
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>📝 Mes Notes</Text>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Titre"
        style={{ borderWidth: 1, marginVertical: 8, padding: 8 }}
      />
      <TextInput
        value={content}
        onChangeText={setContent}
        placeholder="Contenu"
        style={{ borderWidth: 1, marginBottom: 8, padding: 8 }}
      />
      <Button title="Ajouter la note" onPress={handleAddNote} />

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 6, borderBottomWidth: 1, paddingBottom: 6 }}>
            <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
            <Text>{item.content}</Text>
          </View>
        )}
      />

      <TouchableOpacity
        style={{ marginTop: 20, backgroundColor: '#333', padding: 12, borderRadius: 8 }}
        onPress={() => router.push('/settings')}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>⚙️ Aller aux paramètres</Text>
      </TouchableOpacity>
    </View>
  );
}
