// src/components/AddBookModal.tsx
import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, author?: string) => void;
};

export default function AddBookModal({ visible, onClose, onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleAdd = () => {
    if (!title.trim()) {
      Alert.alert("Lỗi", "Tiêu đề không được để trống");
      return;
    }
    onAdd(title.trim(), author.trim() || undefined);
    setTitle("");
    setAuthor("");
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.header}>Thêm sách</Text>
          <TextInput
            style={styles.input}
            placeholder="Tiêu đề *"
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#999"
          />
          <TextInput
            style={styles.input}
            placeholder="Tác giả"
            value={author}
            onChangeText={setAuthor}
            placeholderTextColor="#999"
          />
          <View style={styles.row}>
            <TouchableOpacity style={styles.btnCancel} onPress={onClose}>
              <Text style={styles.btnText}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSave} onPress={handleAdd}>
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
    width: "90%",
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
