// src/components/AddBookModal.tsx
import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Button,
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
      <View style={s.overlay}>
        <View style={s.box}>
          <Text style={s.header}>Thêm sách</Text>
          <TextInput
            style={s.input}
            placeholder="Tiêu đề *"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={s.input}
            placeholder="Tác giả"
            value={author}
            onChangeText={setAuthor}
          />
          <View style={s.row}>
            <Button
              title="Hủy"
              onPress={() => {
                setTitle("");
                setAuthor("");
                onClose();
              }}
            />
            <Button title="Lưu" onPress={handleAdd} color="#1e88e5" />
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
  box: { width: "90%", backgroundColor: "#fff", padding: 18, borderRadius: 12 },
  header: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#e6e6e6",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
});
