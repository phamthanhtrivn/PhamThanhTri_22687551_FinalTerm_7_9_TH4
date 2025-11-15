/* eslint-disable react-hooks/exhaustive-deps */
// src/screens/Index.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  RefreshControl,
} from "react-native";
import AddBookModal from "../components/AddBookModal";
import EditBookModal from "../components/EditBookModal";
import { useBooks } from "../hooks/useBooks";
import { Book } from "../types/Types";

export default function Index() {
  const {
    books,
    loading,
    load,
    add,
    edit,
    cycleStatus,
    remove,
    importAPI,
  } = useBooks();

  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "planning" | "reading" | "done"
  >("all");

  useEffect(() => {
    load();
  }, []);

  const filteredBooks = useMemo(() => {
    return books
      .filter((b) => (filterStatus === "all" ? true : b.status === filterStatus))
      .filter((b) => b.title.toLowerCase().includes(search.toLowerCase()));
  }, [books, search, filterStatus]);

  const tabs: { label: string; value: typeof filterStatus }[] = [
    { label: "Tất cả", value: "all" },
    { label: "Planning", value: "planning" },
    { label: "Reading", value: "reading" },
    { label: "Done", value: "done" },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Danh sách đọc sách</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.addBtnText}>+ Thêm</Text>
        </TouchableOpacity>
      </View>

      <AddBookModal visible={modalVisible} onClose={() => setModalVisible(false)} onAdd={add} />
      <EditBookModal
        visible={editModalVisible}
        book={selectedBook}
        onClose={() => setEditModalVisible(false)}
        onSave={edit}
      />

      {/* Search */}
      <TextInput
        placeholder="Tìm kiếm theo tiêu đề..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
        placeholderTextColor="#999"
      />

      {/* Tabs */}
      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.value}
            style={[styles.tab, filterStatus === tab.value && styles.tabActive]}
            onPress={() => setFilterStatus(tab.value)}
          >
            <Text style={[styles.tabText, filterStatus === tab.value && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* FlatList */}
      <FlatList
        data={filteredBooks}
        keyExtractor={(i) => i.id.toString()}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Chưa có sách trong danh sách đọc.</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => cycleStatus(item.id, item.status)}
            onLongPress={() => {
              setSelectedBook(item);
              setEditModalVisible(true);
            }}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text
                style={[
                  styles.statusBadge,
                  item.status === "planning" && styles.planning,
                  item.status === "reading" && styles.reading,
                  item.status === "done" && styles.done,
                ]}
              >
                {item.status.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.cardAuthor}>{item.author ?? "Unknown"}</Text>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() =>
                Alert.alert("Xác nhận", "Bạn có chắc muốn xóa?", [
                  { text: "Hủy", style: "cancel" },
                  { text: "Xóa", onPress: () => remove(item.id) },
                ])
              }
            >
              <Text style={styles.deleteBtnText}>Xóa</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      {/* Import API */}
      <TouchableOpacity
        style={styles.importBtn}
        onPress={async () => {
          try {
            await importAPI(
              "https://my-json-server.typicode.com/dmitrijt9/book-api-mock/books"
            );
          } catch {
            Alert.alert("Lỗi", "Không thể import");
          }
        }}
      >
        <Text style={styles.importBtnText}>Import từ API</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f4f6fc" },

  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  headerTitle: { fontSize: 22, fontWeight: "700", color: "#1e1e2f" },
  addBtn: { backgroundColor: "#1e88e5", paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20 },
  addBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },

  search: { backgroundColor: "#fff", borderRadius: 10, padding: 12, fontSize: 15, marginBottom: 12, borderWidth: 1, borderColor: "#ddd" },

  tabs: { flexDirection: "row", justifyContent: "space-around", marginBottom: 12 },
  tab: { paddingVertical: 6, paddingHorizontal: 16, borderRadius: 20, backgroundColor: "#e6e6e6" },
  tabActive: { backgroundColor: "#1e88e5" },
  tabText: { fontSize: 14, fontWeight: "500", color: "#333" },
  tabTextActive: { color: "#fff", fontWeight: "700" },

  card: { backgroundColor: "#fff", padding: 14, borderRadius: 12, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#1e1e2f" },
  cardAuthor: { fontSize: 14, color: "#666", marginTop: 4 },
  statusBadge: { paddingVertical: 2, paddingHorizontal: 8, borderRadius: 12, fontSize: 12, color: "#fff", fontWeight: "700" },
  planning: { backgroundColor: "#6c6cff" },
  reading: { backgroundColor: "#fb8c00" },
  done: { backgroundColor: "#43a047" },

  deleteBtn: { marginTop: 8, alignSelf: "flex-end", backgroundColor: "#ff5252", paddingVertical: 4, paddingHorizontal: 10, borderRadius: 8 },
  deleteBtnText: { color: "#fff", fontWeight: "600" },

  importBtn: { backgroundColor: "#1e88e5", paddingVertical: 10, borderRadius: 12, marginTop: 12, alignItems: "center" },
  importBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  emptyBox: { flex: 1, justifyContent: "center", alignItems: "center", marginTop: 50 },
  emptyText: { color: "#999", fontSize: 16 },
});
