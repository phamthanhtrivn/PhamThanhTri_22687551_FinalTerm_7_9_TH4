/* eslint-disable @typescript-eslint/no-unused-vars */
// src/screens/Index.tsx
import React, { useEffect, useMemo, useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Button,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import {
  initDB,
  seedBooks,
  getAllBooks,
  insertBook,
  updateBookStatus,
  updateBook,
  deleteBook,
  importBooksFromAPI,
} from "../db";
import { Book } from "../types/Types";
import AddBookModal from "../components/AddBookModal";
import EditBookModal from "../components/EditBookModal";

export default function Index() {
  const [books, setBooks] = useState<Book[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "planning" | "reading" | "done"
  >("all");

  const load = useCallback(async () => {
    const data = await getAllBooks();
    setBooks(data);
  }, []);

  const handleAdd = useCallback(
    async (title: string, author?: string) => {
      await insertBook(title, author);
      load();
    },
    [load]
  );

  const cycle = useCallback(
    async (item: Book) => {
      const next =
        item.status === "planning"
          ? "reading"
          : item.status === "reading"
          ? "done"
          : "planning";
      await updateBookStatus(item.id, next);
      load();
    },
    [load]
  );

  const handleEdit = useCallback(
    async (
      id: number,
      title: string,
      author?: string,
      status?: Book["status"]
    ) => {
      await updateBook(id, title, author, status);
      load();
    },
    [load]
  );

  const filteredBooks = useMemo(() => {
    return books
      .filter((b) =>
        filterStatus === "all" ? true : b.status === filterStatus
      )
      .filter((b) => b.title.toLowerCase().includes(search.toLowerCase()));
  }, [books, search, filterStatus]);

  useEffect(() => {
    initDB().then(async () => {
      await seedBooks();
      load();
    });
  }, []);

  if (books.length === 0)
    return <Text style={styles.empty}>Chưa có sách trong danh sách đọc.</Text>;

  // Các tab filter
  const tabs: { label: string; value: typeof filterStatus }[] = [
    { label: "Tất cả", value: "all" },
    { label: "Planning", value: "planning" },
    { label: "Reading", value: "reading" },
    { label: "Done", value: "done" },
  ];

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

      {/* Search */}
      <TextInput
        placeholder="Tìm kiếm theo tiêu đề..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* Tabs Filter */}
      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.value}
            style={[styles.tab, filterStatus === tab.value && styles.tabActive]}
            onPress={() => setFilterStatus(tab.value)}
          >
            <Text
              style={[
                styles.tabText,
                filterStatus === tab.value && styles.tabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={filteredBooks}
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
                styles.statusBadge,
                item.status === "planning" && styles.planning,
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
      <Button
        title="Import từ API"
        onPress={async () => {
          try {
            await importBooksFromAPI(
              "https://my-json-server.typicode.com/dmitrijt9/book-api-mock/books"
            );
            await load();
          } catch (e) {
            Alert.alert("Lỗi", "Không thể import");
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#f7f8fb" },
  empty: { flex: 1, textAlign: "center", marginTop: 50, color: "#666" },

  search: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 12,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#eee",
  },
  tabActive: {
    backgroundColor: "#1e88e5",
  },
  tabText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  tabTextActive: {
    color: "#fff",
    fontWeight: "700",
  },

  item: {
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 8,
  },
  title: { fontSize: 16, fontWeight: "600" },
  meta: { fontSize: 13, color: "#666" },

  statusBadge: {
    marginTop: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 10,
    fontSize: 12,
    color: "#fff",
    alignSelf: "flex-start",
  },
  planning: { backgroundColor: "#6c6cff" },
  reading: { backgroundColor: "#fb8c00" },
  done: { backgroundColor: "#43a047" },
});
