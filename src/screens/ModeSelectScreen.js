import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Platform,
  StatusBar,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "../../App";

export default function ModeSelectScreen({ imageUri, onSelectMode, onCancel }) {
  const { isDark } = useTheme();
  const styles = getStyles(isDark);
  const [saveToRecent, setSaveToRecent] = useState(false);

  const handleModeSelect = (mode) => {
    onSelectMode(mode, saveToRecent);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top App Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.iconButton} onPress={onCancel}>
            <MaterialIcons name="close" size={26} color={isDark ? "#ffffff" : "#0f172a"} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Çizim Modu Seç</Text>
          <View style={styles.placeholderBtn} />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Nasıl çizim yapmak istersin?</Text>
          <Text style={styles.subtitle}>
            Seçtiğin resmi arka planda nasıl kullanacağını belirle.
          </Text>

          {/* Preview of the chosen image */}
          {imageUri && (
            <View style={styles.imagePreviewContainer}>
              <Image
                source={{ uri: imageUri }}
                style={styles.previewImage}
                resizeMode="contain"
              />
            </View>
          )}

          <View style={styles.optionsContainer}>
            {/* Camera Mode Option */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => handleModeSelect("camera")}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: "rgba(19, 182, 236, 0.1)" },
                ]}
              >
                <MaterialIcons name="camera-alt" size={32} color="#13b6ec" />
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Kamerayla Çizin</Text>
                <Text style={styles.optionDesc}>
                  Resim saydamlaştırılır. Arka planda kamerayı açarak gerçek
                  dünyadaki bir kağıda bakarak çizersin.
                </Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color={isDark ? "#64748b" : "#cbd5e1"} />
            </TouchableOpacity>

            {/* Screen Mode Option */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => handleModeSelect("screen")}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: "rgba(244, 63, 94, 0.1)" },
                ]}
              >
                <MaterialIcons name="smartphone" size={32} color="#f43f5e" />
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Ekranla Çizin</Text>
                <Text style={styles.optionDesc}>
                  Resim ekrana sabitlenir. Telefonun üzerine bir kağıt koyup
                  doğrudan ekrandan kopya çekersin.
                </Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color={isDark ? "#64748b" : "#cbd5e1"} />
            </TouchableOpacity>
          </View>

          {/* Save to Recent Checkbox */}
          <TouchableOpacity 
            style={styles.checkboxContainer} 
            onPress={() => setSaveToRecent(!saveToRecent)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, saveToRecent && styles.checkboxChecked]}>
              {saveToRecent && <MaterialIcons name="check" size={16} color="#fff" />}
            </View>
            <Text style={styles.checkboxLabel}>Bu çalışmayı 'Son Çalışmalar'a kaydet</Text>
          </TouchableOpacity>
        </View>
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
  content: {
    padding: 20,
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#0f172a",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: isDark ? "#a1a1aa" : "#64748b",
    textAlign: "center",
    marginBottom: 24,
  },
  imagePreviewContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    height: 120,
    backgroundColor: isDark ? "#1e1e1e" : "#e2e8f0",
    borderRadius: 16,
    overflow: "hidden",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  optionsContainer: {
    gap: 16,
  },
  optionCard: {
    backgroundColor: isDark ? "#1e1e1e" : "white",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: isDark ? "#333333" : "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: isDark ? 0.3 : 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#0f172a",
    marginBottom: 4,
  },
  optionDesc: {
    fontSize: 13,
    color: isDark ? "#a1a1aa" : "#64748b",
    lineHeight: 18,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
    padding: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: isDark ? "#333" : "#cbd5e1",
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  checkboxChecked: {
    backgroundColor: "#13b6ec",
    borderColor: "#13b6ec",
  },
  checkboxLabel: {
    fontSize: 14,
    color: isDark ? "#d1d5db" : "#334155",
    fontWeight: "500",
  },
});
