// src/components/EditBookModal.tsx
import { Book } from "../types/Types";
import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Button,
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

export default function EditBookModal({
  visible,
  book,
  onClose,
  onSave,
}: Props) {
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
      <View style={s.overlay}>
        <View style={s.box}>
          <Text style={s.header}>Chỉnh sửa sách</Text>
          <TextInput style={s.input} value={title} onChangeText={setTitle} />
          <TextInput
            style={s.input}
            value={author}
            onChangeText={setAuthor}
            placeholder="Tác giả"
          />
          {/* Simple picker — if Picker not available, use react-native-picker-select */}
          <View style={{ marginBottom: 12 }}>
            <Text style={{ marginBottom: 6 }}>Trạng thái</Text>
            <Picker
              selectedValue={status}
              onValueChange={(v) => setStatus(v as Book["status"])}
            >
              <Picker.Item label="Planning" value="planning" />
              <Picker.Item label="Reading" value="reading" />
              <Picker.Item label="Done" value="done" />
            </Picker>
          </View>
          <View style={s.row}>
            <Button title="Hủy" onPress={onClose} />
            <Button title="Lưu" onPress={handleSave} color="#1e88e5" />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: { width: "92%", backgroundColor: "#fff", padding: 16, borderRadius: 12 },
  header: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
});
