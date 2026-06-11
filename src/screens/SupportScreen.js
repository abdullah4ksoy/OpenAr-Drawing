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
  TextInput,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "../../App";

export default function SupportScreen({ navigateTo }) {
  const { isDark } = useTheme();
  const styles = getStyles(isDark);
  const [selectedPlan, setSelectedPlan] = useState("thankyou");
  const [customAmount, setCustomAmount] = useState("");

  const plans = {
    symbolic: 20,
    thankyou: 50,
    super: 150,
  };

  const getAmount = () => {
    if (customAmount) return customAmount;
    return plans[selectedPlan];
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top App Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigateTo("Home")}
          >
            <MaterialIcons name="close" size={26} color={isDark ? "#ffffff" : "#0f172a"} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Destek Ol</Text>
          <TouchableOpacity style={styles.restoreBtn}>
            <Text style={styles.restoreText}>Geri Yükle</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Image */}
          <View style={styles.headerImageContainer}>
            <ImageBackground
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZBORlkWsbD3X3-14jE_81veyc1O7kqMe0Vb40J5MKRV08EJTw3bbA7Aysv0T77RcKXD0LvR4ds92_AgCPiEZ5K_XbIRaC4DSjHhFQN9rGbMBhBoW-0h1F27-TQ-GxS5hNucZX6ukiL6ODZY2cWx0JdTKy-WpnD93VOOsDLooWpH3CuItq5xkrqFIlgMm7cFbQmmkM9dkqvH9owm2S8K9KOsJVy1oFQ3i30At10ECm287iK1lzitFfS77cJJMRS06Ihw2iGlBcCfw",
              }}
              style={styles.headerImage}
              imageStyle={{ borderRadius: 12 }}
            >
              <View style={styles.imageOverlay}>
                <Text style={styles.imageText}>Özgür Yazılımı Yaşatın</Text>
              </View>
            </ImageBackground>
          </View>

          {/* Description */}
          <Text style={styles.descriptionText}>
            Bu AR çizim aracı tamamen açık kaynaklıdır ve topluluk desteğiyle
            yaşar. Geliştirmeye devam etmemiz için bize destek olmak ister
            misiniz?
          </Text>

          {/* Pricing Cards */}
          <View style={styles.cardsContainer}>
            {/* Semantic Card */}
            <TouchableOpacity
              style={[
                styles.card,
                selectedPlan === "symbolic" &&
                !customAmount &&
                styles.cardActive,
              ]}
              onPress={() => {
                setSelectedPlan("symbolic");
                setCustomAmount("");
              }}
              activeOpacity={0.8}
            >
              <View>
                <Text
                  style={[
                    styles.cardTitle,
                    selectedPlan === "symbolic" &&
                    !customAmount &&
                    styles.cardTitleActive,
                  ]}
                >
                  Sembolik
                </Text>
                <Text style={styles.cardSubtitle}>Bir kahve ısmarla ☕️</Text>
              </View>
              <View style={styles.cardRight}>
                <Text
                  style={[
                    styles.cardPrice,
                    selectedPlan === "symbolic" &&
                    !customAmount &&
                    styles.cardTitleActive,
                  ]}
                >
                  ₺20
                </Text>
                <View
                  style={[
                    styles.radioCircle,
                    selectedPlan === "symbolic" &&
                    !customAmount &&
                    styles.radioCircleActive,
                  ]}
                >
                  {selectedPlan === "symbolic" && !customAmount && (
                    <MaterialIcons name="check" size={16} color="white" />
                  )}
                </View>
              </View>
            </TouchableOpacity>

            {/* Thank You Card */}
            <TouchableOpacity
              style={[
                styles.card,
                selectedPlan === "thankyou" &&
                !customAmount &&
                styles.cardActive,
                { marginTop: 8 },
              ]}
              onPress={() => {
                setSelectedPlan("thankyou");
                setCustomAmount("");
              }}
              activeOpacity={0.8}
            >
              <View style={styles.popularBadge}>
                <Text style={styles.popularBadgeText}>POPÜLER</Text>
              </View>
              <View>
                <Text
                  style={[
                    styles.cardTitle,
                    selectedPlan === "thankyou" &&
                    !customAmount &&
                    styles.cardTitleActive,
                  ]}
                >
                  Teşekkürler
                </Text>
                <Text style={styles.cardSubtitle}>Öğle yemeği ısmarla 🍱</Text>
              </View>
              <View style={styles.cardRight}>
                <Text
                  style={[
                    styles.cardPrice,
                    selectedPlan === "thankyou" &&
                    !customAmount &&
                    styles.cardTitleActive,
                  ]}
                >
                  ₺50
                </Text>
                <View
                  style={[
                    styles.radioCircle,
                    selectedPlan === "thankyou" &&
                    !customAmount &&
                    styles.radioCircleActive,
                  ]}
                >
                  {selectedPlan === "thankyou" && !customAmount && (
                    <MaterialIcons name="check" size={16} color="white" />
                  )}
                </View>
              </View>
            </TouchableOpacity>

            {/* Super Supporter Card */}
            <TouchableOpacity
              style={[
                styles.card,
                selectedPlan === "super" && !customAmount && styles.cardActive,
                { marginTop: 8 },
              ]}
              onPress={() => {
                setSelectedPlan("super");
                setCustomAmount("");
              }}
              activeOpacity={0.8}
            >
              <View>
                <Text
                  style={[
                    styles.cardTitle,
                    selectedPlan === "super" &&
                    !customAmount &&
                    styles.cardTitleActive,
                  ]}
                >
                  Süper Destekçi
                </Text>
                <Text style={styles.cardSubtitle}>Sunucu masrafları 🚀</Text>
              </View>
              <View style={styles.cardRight}>
                <Text
                  style={[
                    styles.cardPrice,
                    selectedPlan === "super" &&
                    !customAmount &&
                    styles.cardTitleActive,
                  ]}
                >
                  ₺150
                </Text>
                <View
                  style={[
                    styles.radioCircle,
                    selectedPlan === "super" &&
                    !customAmount &&
                    styles.radioCircleActive,
                  ]}
                >
                  {selectedPlan === "super" && !customAmount && (
                    <MaterialIcons name="check" size={16} color="white" />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Custom Input */}
          <View style={styles.customInputContainer}>
            <Text style={styles.customInputLabel}>Farklı bir miktar</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.currencyIcon}>₺</Text>
              <TextInput
                style={styles.textInput}
                placeholder="0.00"
                placeholderTextColor="#94a3b8"
                keyboardType="numeric"
                value={customAmount}
                onChangeText={setCustomAmount}
                onFocus={() => setSelectedPlan(null)}
              />
            </View>
          </View>
        </ScrollView>

        {/* Fixed Bottom Action */}
        <View style={styles.bottomAction}>
          <TouchableOpacity style={styles.donateButton}>
            <MaterialIcons name="favorite" size={20} color="white" />
            <Text style={styles.donateText}>₺{getAmount()} Bağış Yap</Text>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#0f172a",
    flex: 1,
    textAlign: "center",
  },
  restoreBtn: {
    width: "auto",
    alignItems: "flex-end",
    justifyContent: "center",
  },
  restoreText: {
    color: "#13b6ec",
    fontSize: 14,
    fontWeight: "bold",
  },
  scrollContent: {
    paddingBottom: 120, // space for bottom fixed view
  },
  headerImageContainer: {
    padding: 16,
    paddingTop: 8,
  },
  headerImage: {
    width: "100%",
    minHeight: 200,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 12,
    justifyContent: "flex-end",
    padding: 20,
  },
  imageText: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  descriptionText: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    fontSize: 15,
    color: isDark ? "#a1a1aa" : "#475569",
    textAlign: "center",
    lineHeight: 24,
  },
  cardsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
    backgroundColor: isDark ? "#1e1e1e" : "#fff",
    borderWidth: 1,
    borderColor: isDark ? "#333333" : "#e2e8f0",
  },
  cardActive: {
    borderColor: "#13b6ec",
    backgroundColor: isDark ? "rgba(19, 182, 236, 0.1)" : "rgba(19, 182, 236, 0.05)",
    borderWidth: 2,
    padding: 15, // to offset the +1 border width so UI doesn't jump
  },
  popularBadge: {
    position: "absolute",
    top: -10,
    left: 16,
    backgroundColor: "#13b6ec",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    zIndex: 2,
  },
  popularBadgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: isDark ? "#ffffff" : "#0f172a",
  },
  cardTitleActive: {
    color: "#13b6ec",
  },
  cardSubtitle: {
    fontSize: 12,
    color: isDark ? "#94a3b8" : "#64748b",
    marginTop: 4,
    fontWeight: "500",
  },
  cardRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardPrice: {
    fontSize: 20,
    fontWeight: "900",
    color: isDark ? "#ffffff" : "#0f172a",
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: isDark ? "#475569" : "#cbd5e1",
    alignItems: "center",
    justifyContent: "center",
  },
  radioCircleActive: {
    backgroundColor: "#13b6ec",
    borderColor: "#13b6ec",
  },
  customInputContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  customInputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: isDark ? "#ffffff" : "#0f172a",
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  currencyIcon: {
    position: "absolute",
    left: 16,
    fontSize: 16,
    color: isDark ? "#64748b" : "#94a3b8",
    zIndex: 1,
  },
  textInput: {
    flex: 1,
    height: 48,
    backgroundColor: isDark ? "#1e1e1e" : "#f1f5f9",
    borderRadius: 12,
    paddingLeft: 32,
    paddingRight: 16,
    fontSize: 16,
    fontWeight: "500",
    color: isDark ? "#ffffff" : "#0f172a",
    borderColor: isDark ? "#333333" : "transparent",
    borderWidth: isDark ? 1 : 0,
  },
  bottomAction: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: isDark ? "rgba(18, 18, 18, 0.95)" : "rgba(246, 248, 248, 0.9)",
    borderTopWidth: 1,
    borderTopColor: isDark ? "#2c2c2c" : "#e2e8f0",
    padding: 16,
    paddingBottom: Platform.OS === "ios" ? 32 : 16,
  },
  donateButton: {
    backgroundColor: "#13b6ec",
    height: 56,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#13b6ec",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  donateText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  disclaimerText: {
    textAlign: "center",
    fontSize: 10,
    color: isDark ? "#64748b" : "#94a3b8",
    marginTop: 12,
    fontWeight: "500",
  },
});
