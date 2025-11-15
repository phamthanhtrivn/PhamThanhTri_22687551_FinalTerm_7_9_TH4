// src/screens/Index.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Button,
  TouchableOpacity,
  Alert,
} from "react-native";
import {
  initDB,
  seedBooks,
  getAllBooks,
  insertBook,
  updateBookStatus,
  updateBook,
  deleteBook,
} from "../db";
import { Book } from "../types/Types";
import AddBookModal from "../components/AddBookModal";
import EditBookModal from "../components/EditBookModal";

export default function Index() {
  const [books, setBooks] = useState<Book[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const load = async () => {
    const data = await getAllBooks();
    setBooks(data);
  };

  const handleAdd = async (title: string, author?: string) => {
    await insertBook(title, author);
    load();
  };

  const cycle = async (item: Book) => {
    const next =
      item.status === "planning"
        ? "reading"
        : item.status === "reading"
        ? "done"
        : "planning";
    await updateBookStatus(item.id, next);
    load();
  };

  const handleEdit = async (
    id: number,
    title: string,
    author?: string,
    status?: Book["status"]
  ) => {
    await updateBook(id, title, author, status);
    load();
  };

  useEffect(() => {
    initDB().then(async () => {
      await seedBooks();
      load();
    });
  }, []);

  if (books.length === 0)
    return <Text style={styles.empty}>Chưa có sách trong danh sách đọc.</Text>;

  return (
    <View style={styles.container}>
      <Button title="+ Thêm" onPress={() => setModalVisible(true)} />
      <AddBookModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAdd}
      />

      <EditBookModal
        visible={editModalVisible}
        book={selectedBook}
        onClose={() => setEditModalVisible(false)}
        onSave={handleEdit}
      />

      <FlatList
        data={books}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => cycle(item)}
            style={styles.item}
            onLongPress={() => {
              setSelectedBook(item);
              setEditModalVisible(true);
            }}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.author ?? "Unknown"}</Text>
            <Text
              style={[
                styles.status,
                item.status === "reading" && styles.reading,
                item.status === "done" && styles.done,
              ]}
            >
              {item.status}
            </Text>
            <Button
              title="Xóa"
              color="#ff5252"
              onPress={() =>
                Alert.alert("Xác nhận", "Bạn có chắc muốn xóa?", [
                  { text: "Hủy", style: "cancel" },
                  {
                    text: "Xóa",
                    onPress: async () => {
                      await deleteBook(item.id);
                      load();
                    },
                  },
                ])
              }
            />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#f7f8fb" },
  empty: { flex: 1, textAlign: "center", marginTop: 50, color: "#666" },
  item: {
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 8,
  },
  title: { fontSize: 16, fontWeight: "600" },
  meta: { fontSize: 13, color: "#666" },
  status: { marginTop: 6, fontSize: 12, color: "#333" },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    color: "#fff",
    overflow: "hidden",
  },
  reading: { backgroundColor: "#fb8c00" },
  done: { backgroundColor: "#43a047" },
  planning: { backgroundColor: "#6c6cff" },
});
