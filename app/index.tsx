// src/screens/Index.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { initDB, seedBooks, getAllBooks } from '../db';
import { Book } from '../types/Types';

export default function Index() {
  const [books, setBooks] = useState<Book[]>([]);

  const load = async () => {
    const data = await getAllBooks();
    setBooks(data);
  };

  useEffect(() => {
    initDB().then(async () => {
      await seedBooks();
      load();
    });
  }, []);

  if (books.length === 0) return <Text style={styles.empty}>Chưa có sách trong danh sách đọc.</Text>;

  return (
    <View style={styles.container}>
      <FlatList
        data={books}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.author ?? 'Unknown'}</Text>
            <Text style={styles.status}>{item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#f7f8fb' },
  empty: { flex: 1, textAlign: 'center', marginTop: 50, color: '#666' },
  item: { padding: 12, backgroundColor: '#fff', marginBottom: 10, borderRadius: 8 },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 13, color: '#666' },
  status: { marginTop: 6, fontSize: 12, color: '#333' },
});
