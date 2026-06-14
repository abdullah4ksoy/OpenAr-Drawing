import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
  Modal,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "../../App";
import { useLanguage } from "../context/LanguageContext";

export default function HomeScreen({ navigateTo, pickImage }) {
  const { isDark, themePreference, changeTheme } = useTheme();
  const { t, language, changeLanguage } = useLanguage();
  const styles = getStyles(isDark);
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top App Bar */}
        <View style={styles.topBar}>
          <Text style={styles.logoText}>OpenAR</Text>
          <View style={styles.topBarActions}>
            <TouchableOpacity style={styles.iconButton} onPress={() => setIsSettingsVisible(true)}>
              <MaterialIcons name="settings" size={24} color={isDark ? "#ffffff" : "#111618"} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Settings Modal */}
        <Modal
          visible={isSettingsVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsSettingsVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setIsSettingsVisible(false)}
          >
            <TouchableOpacity activeOpacity={1} style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{t('settings')}</Text>
                <TouchableOpacity onPress={() => setIsSettingsVisible(false)}>
                  <MaterialIcons name="close" size={24} color={isDark ? "#ffffff" : "#111618"} />
                </TouchableOpacity>
              </View>

              <Text style={styles.modalSectionTitle}>{t('themePreference')}</Text>
              
              <TouchableOpacity
                style={styles.themeOption}
                onPress={() => changeTheme("system")}
              >
                <Text style={styles.themeOptionText}>{t('systemDefault')}</Text>
                {themePreference === "system" && <MaterialIcons name="check" size={20} color="#13b6ec" />}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.themeOption}
                onPress={() => changeTheme("light")}
              >
                <Text style={styles.themeOptionText}>{t('lightTheme')}</Text>
                {themePreference === "light" && <MaterialIcons name="check" size={20} color="#13b6ec" />}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.themeOption}
                onPress={() => changeTheme("dark")}
              >
                <Text style={styles.themeOptionText}>{t('darkTheme')}</Text>
                {themePreference === "dark" && <MaterialIcons name="check" size={20} color="#13b6ec" />}
              </TouchableOpacity>

              <Text style={[styles.modalSectionTitle, { marginTop: 24 }]}>{t('languagePreference')}</Text>
              
              <TouchableOpacity
                style={styles.themeOption}
                onPress={() => changeLanguage("en")}
              >
                <Text style={styles.themeOptionText}>{t('english')}</Text>
                {language === "en" && <MaterialIcons name="check" size={20} color="#13b6ec" />}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.themeOption}
                onPress={() => changeLanguage("tr")}
              >
                <Text style={styles.themeOptionText}>{t('turkish')}</Text>
                {language === "tr" && <MaterialIcons name="check" size={20} color="#13b6ec" />}
              </TouchableOpacity>
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Hero Card */}
          <ImageBackground
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfjfK338pwhlXeX-HF0k6MFHCRO1NSiNpaPa8_bfC0EOrzCqNaTPj5oE0P7aPnR4MR4-NQ7Q0IGngT8LETy3Xz0CR7-YCWAoZaEspVIqFPk9FCWVH1WhkqUbR1lt1Fh0NQzI24B2z5jWMnP7e_7DPRSAvS_KSt0ocaoIRzbO4u7TmEnyHL--5tgkU-Xekj47Ep32Fvi2cLSxxLTyn5r7E7_cb2-TIy0V931g-STBX_T5hGR0UP6PQgr_rwRxNWEnJc6eb4lHhJxqw",
            }}
            style={styles.heroCard}
            imageStyle={{ borderRadius: 16 }}
          >
            <View style={styles.heroOverlay} />
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>{t('openSource')}</Text>
            </View>
          </ImageBackground>

          {/* Title and Subtitle */}
          <View style={styles.titleContainer}>
            <Text style={styles.mainTitle}>{t('unleashYour')}</Text>
            <Text style={[styles.mainTitle, { color: "#13b6ec" }]}>
              {t('creativity')}
            </Text>
            <Text style={styles.subtitle}>
              {t('homeSubtitle')}
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              style={[styles.actionButton, styles.primaryButton]}
              onPress={pickImage}
            >
              <MaterialIcons name="view-in-ar" size={28} color="#101d22" />
              <Text style={styles.primaryButtonText}>{t('startDrawing')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.secondaryButton]}
              onPress={() => navigateTo("RecentWorks")}
            >
              <MaterialIcons name="photo-library" size={24} color={isDark ? "#ffffff" : "#111618"} />
              <Text style={styles.secondaryButtonText}>{t('recentWorks')}</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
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
    backgroundColor: isDark ? "rgba(18, 18, 18, 0.9)" : "rgba(246, 248, 248, 0.9)",
    borderBottomWidth: 1,
    borderBottomColor: isDark ? "#2c2c2c" : "#ebebeb",
    zIndex: 10,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "900",
    color: isDark ? "#ffffff" : "#111618",
    flex: 1,
  },
  topBarActions: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.02)",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: isDark ? "#1e1e1e" : "#ffffff",
    borderRadius: 16,
    padding: 20,
    width: "100%",
    maxWidth: 340,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#111618",
  },
  modalSectionTitle: {
    fontSize: 14,
    color: isDark ? "#a1a1aa" : "#64748b",
    marginBottom: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  themeOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? "#2c2c2c" : "#f1f5f9",
  },
  themeOptionText: {
    fontSize: 16,
    color: isDark ? "#ffffff" : "#0f172a",
  },
  heroCard: {
    width: "100%",
    aspectRatio: 4 / 3,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 24,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  badgeContainer: {
    position: "absolute",
    bottom: 16,
    left: 16,
    backgroundColor: "rgba(19, 182, 236, 0.2)",
    borderColor: "rgba(19, 182, 236, 0.3)",
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: "#13b6ec",
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#111618",
    textAlign: "center",
    lineHeight: 34,
  },
  subtitle: {
    color: isDark ? "#a1a1aa" : "#6b7280",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    maxWidth: 280,
    lineHeight: 20,
  },
  actionButtonsContainer: {
    gap: 12,
    marginBottom: 32,
  },
  actionButton: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: "#13b6ec",
    height: 56,
    shadowColor: "#13b6ec",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#101d22",
    fontSize: 18,
    fontWeight: "bold",
  },

  tertiaryButton: {
    backgroundColor: isDark ? "#1e1e1e" : "#fff",
    borderWidth: 1,
    borderColor: isDark ? "#333333" : "#e5e7eb",
    height: 48,
  },
  tertiaryButtonText: {
    color: isDark ? "#ffffff" : "#111618",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: isDark ? "#2c2c2e" : "#f3f4f6",
    height: 48,
  },
  secondaryButtonText: {
    color: isDark ? "#ffffff" : "#111618",
    fontSize: 16,
    fontWeight: "600",
  },
});
