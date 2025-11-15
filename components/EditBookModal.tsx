// src/components/EditBookModal.tsx
import { Book } from "../types/Types";
import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

type Props = {
  visible: boolean;
  book: Book | null;
  onClose: () => void;
  onSave: (
    id: number,
    title: string,
    author?: string,
    status?: Book["status"]
  ) => void;
};

export default function EditBookModal({ visible, book, onClose, onSave }: Props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<Book["status"]>("planning");

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setAuthor(book.author ?? "");
      setStatus(book.status);
    }
  }, [book]);

  if (!book) return null;

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Lỗi", "Tiêu đề không được để trống");
      return;
    }
    onSave(book.id, title.trim(), author.trim() || undefined, status);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.header}>Chỉnh sửa sách</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Tiêu đề"
            placeholderTextColor="#999"
          />
          <TextInput
            style={styles.input}
            value={author}
            onChangeText={setAuthor}
            placeholder="Tác giả"
            placeholderTextColor="#999"
          />
          <View style={{ marginBottom: 16 }}>
            <Text style={{ marginBottom: 6, fontWeight: "600", color: "#1e1e2f" }}>Trạng thái</Text>
            <Picker
              selectedValue={status}
              onValueChange={(v) => setStatus(v as Book["status"])}
              style={{ backgroundColor: "#f7f8fb", borderRadius: 10 }}
            >
              <Picker.Item label="Planning" value="planning" />
              <Picker.Item label="Reading" value="reading" />
              <Picker.Item label="Done" value="done" />
            </Picker>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.btnCancel} onPress={onClose}>
              <Text style={styles.btnText}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSave} onPress={handleSave}>
              <Text style={styles.btnTextWhite}>Lưu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: "92%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  header: { fontSize: 20, fontWeight: "700", marginBottom: 16, color: "#1e1e2f" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 15,
    backgroundColor: "#f7f8fb",
  },
  row: { flexDirection: "row", justifyContent: "flex-end", marginTop: 8 },
  btnCancel: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginRight: 12,
  },
  btnSave: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    backgroundColor: "#1e88e5",
    borderRadius: 10,
  },
  btnText: { color: "#333", fontWeight: "600" },
  btnTextWhite: { color: "#fff", fontWeight: "700" },
});
