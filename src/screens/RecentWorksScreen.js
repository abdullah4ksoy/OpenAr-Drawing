import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
  FlatList,
  Platform,
  StatusBar,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../../App";

export default function RecentWorksScreen({ onClose, onRestoreWork }) {
  const { isDark } = useTheme();
  const styles = getStyles(isDark);
  const [works, setWorks] = useState([]);

  useEffect(() => {
    loadWorks();
  }, []);

  const loadWorks = async () => {
    try {
      const savedWorksStr = await AsyncStorage.getItem("@recent_works");
      if (savedWorksStr) {
        setWorks(JSON.parse(savedWorksStr));
      }
    } catch (error) {
      console.error("Failed to load recent works", error);
    }
  };

  const deleteWork = async (id) => {
    try {
      const newWorks = works.filter((w) => w.id !== id);
      setWorks(newWorks);
      await AsyncStorage.setItem("@recent_works", JSON.stringify(newWorks));
    } catch (error) {
      console.error("Failed to delete work", error);
    }
  };

  const confirmDelete = (id) => {
    Alert.alert(
      "Silmeyi Onayla",
      "Bu çalışmayı silmek istediğinize emin misiniz?",
      [
        { text: "İptal", style: "cancel" },
        { text: "Sil", style: "destructive", onPress: () => deleteWork(id) },
      ]
    );
  };

  const renderItem = ({ item }) => {
    const dateStr = new Date(item.date).toLocaleString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => onRestoreWork(item)}
        activeOpacity={0.8}
      >
        <Image source={{ uri: item.imageUri }} style={styles.thumbnail} resizeMode="cover" />
        <View style={styles.cardInfo}>
          <Text style={styles.cardMode}>
            {item.drawingMode === "camera" ? "Kamerayla Çizin" : "Ekranla Çizin"}
          </Text>
          <Text style={styles.cardDate}>{dateStr}</Text>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => confirmDelete(item.id)}
        >
          <MaterialIcons name="delete-outline" size={24} color="#f43f5e" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top App Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.iconButton} onPress={onClose}>
            <MaterialIcons name="arrow-back" size={26} color={isDark ? "#ffffff" : "#0f172a"} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Son Çalışmalar</Text>
          <View style={styles.placeholderBtn} />
        </View>

        {works.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="photo-library" size={64} color={isDark ? "#333" : "#cbd5e1"} />
            <Text style={styles.emptyText}>Henüz kaydedilmiş bir çalışma yok.</Text>
            <Text style={styles.emptySubText}>
              Çizim modunda "Son Çalışmalara Kaydet" seçeneğini işaretleyerek çalışmalarınızı buraya kaydedebilirsiniz.
            </Text>
          </View>
        ) : (
          <FlatList
            data={works}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const getStyles = (isDark) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: isDark ? "#121212" : "#f6f8f8",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: isDark ? "#121212" : "#f6f8f8",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: isDark ? "rgba(18, 18, 18, 0.95)" : "rgba(246, 248, 248, 0.95)",
    borderBottomWidth: 1,
    borderBottomColor: isDark ? "#2c2c2c" : "#f1f5f9",
    zIndex: 50,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  placeholderBtn: {
    width: 40,
    height: 40,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#0f172a",
    flex: 1,
    textAlign: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#0f172a",
    marginTop: 16,
    textAlign: "center",
  },
  emptySubText: {
    fontSize: 14,
    color: isDark ? "#a1a1aa" : "#64748b",
    marginTop: 8,
    textAlign: "center",
    lineHeight: 20,
  },
  listContainer: {
    padding: 16,
    gap: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: isDark ? "#1e1e1e" : "#ffffff",
    borderRadius: 16,
    overflow: "hidden",
    alignItems: "center",
    borderWidth: 1,
    borderColor: isDark ? "#333" : "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: isDark ? 0.3 : 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  thumbnail: {
    width: 80,
    height: 80,
    backgroundColor: isDark ? "#2c2c2c" : "#f1f5f9",
  },
  cardInfo: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  cardMode: {
    fontSize: 16,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#0f172a",
    marginBottom: 4,
  },
  cardDate: {
    fontSize: 13,
    color: isDark ? "#a1a1aa" : "#64748b",
  },
  deleteButton: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
});
