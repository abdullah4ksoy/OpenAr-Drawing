import React, { useState, useEffect, createContext, useContext } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  BackHandler,
  useColorScheme,
  StatusBar,
  Platform,
} from "react-native";
import { Camera, CameraView } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ScreenOrientation from "expo-screen-orientation";
import * as NavigationBar from "expo-navigation-bar";
import DrawingOverlay from "./src/components/DrawingOverlay";
import Controls from "./src/components/Controls";
import HomeScreen from "./src/screens/HomeScreen";
import SupportScreen from "./src/screens/SupportScreen";
import ModeSelectScreen from "./src/screens/ModeSelectScreen";
import RecentWorksScreen from "./src/screens/RecentWorksScreen";
import { LanguageProvider, useLanguage } from "./src/context/LanguageContext";
// ---------- THEME CONTEXT SYSTEM ---------- //
export const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themePreference, setThemePreference] = useState("system"); // 'system', 'light', 'dark'
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load saved preference on mount
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("@theme_preference");
        if (savedTheme) {
          setThemePreference(savedTheme);
        }
      } catch (e) {
        console.error("Failed to load theme preference", e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadTheme();
  }, []);

  const changeTheme = async (newTheme) => {
    setThemePreference(newTheme);
    try {
      await AsyncStorage.setItem("@theme_preference", newTheme);
    } catch (e) {
      console.error("Failed to save theme preference", e);
    }
  };

  // Resolve to either 'light' or 'dark' based on preference + system
  const activeTheme =
    themePreference === "system"
      ? systemColorScheme || "light"
      : themePreference;
  const isDark = activeTheme === "dark";

  if (!isLoaded) return null; // Wait until theme is loaded to avoid flashes

  return (
    <ThemeContext.Provider value={{ themePreference, activeTheme, isDark, changeTheme }}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={isDark ? "#121212" : "#f6f8f8"}
      />
      {children}
    </ThemeContext.Provider>
  );
};
// ------------------------------------------ //

// Screens: 'Home', 'ModeSelect', 'Drawing', 'Support'
// DrawingModes: 'camera', 'screen'

function AppContent() {
  const [hasPermission, setHasPermission] = useState(null);
  const [imageUri, setImageUri] = useState(null);
  const [opacity, setOpacity] = useState(0.5);
  const [isLocked, setIsLocked] = useState(false);
  const [drawingMode, setDrawingMode] = useState("camera");
  const [currentScreen, setCurrentScreen] = useState("Home");
  const [isLandscape, setIsLandscape] = useState(false);
  const [isTorchOn, setIsTorchOn] = useState(false);
  const [saveToRecent, setSaveToRecent] = useState(false);
  const [currentTransform, setCurrentTransform] = useState({ scale: 1, translateX: 0, translateY: 0 });
  
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const toggleOrientation = async () => {
    if (isLandscape) {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
      setIsLandscape(false);
    } else {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT);
      setIsLandscape(true);
    }
  };

  const saveCurrentWorkToAsyncStorage = async () => {
    try {
      if (!imageUri || !saveToRecent) return;
      const newWork = {
        id: Date.now().toString(),
        imageUri,
        opacity,
        drawingMode,
        transform: currentTransform,
        date: new Date().toISOString()
      };
      const savedWorksStr = await AsyncStorage.getItem("@recent_works");
      let savedWorks = savedWorksStr ? JSON.parse(savedWorksStr) : [];
      savedWorks = [newWork, ...savedWorks].slice(0, 20); // Keep last 20 works
      await AsyncStorage.setItem("@recent_works", JSON.stringify(savedWorks));
    } catch(e) {
      console.error("Failed to save recent work", e);
    }
  };

  const resetOrientationAndGoHome = async () => {
    if (currentScreen === "Drawing") {
      await saveCurrentWorkToAsyncStorage();
    }
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    setIsLandscape(false);
    setIsTorchOn(false);
    setImageUri(null);
    setCurrentTransform({ scale: 1, translateX: 0, translateY: 0 });
    setSaveToRecent(false);
    setCurrentScreen("Home");
  };

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  useEffect(() => {
    if (isLocked) {
      StatusBar.setHidden(true, "fade");
      NavigationBar.setVisibilityAsync("hidden").catch(() => {});
    } else {
      StatusBar.setHidden(false, "fade");
      NavigationBar.setVisibilityAsync("visible").catch(() => {});
    }
  }, [isLocked]);

  // Handle Android Back Button
  useEffect(() => {
    const backAction = () => {
      if (currentScreen !== "Home") {
        if (currentScreen === "Drawing" && isLocked) {
          setIsLocked(false);
        } else if (currentScreen === "ModeSelect") {
          setCurrentScreen("Home");
        } else {
          resetOrientationAndGoHome();
        }
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction,
    );
    return () => backHandler.remove();
  }, [currentScreen, isLocked]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      // Wait for user to select mode now
      setCurrentScreen("ModeSelect");
    }
  };

  const startDrawingEmpty = () => {
    setDrawingMode("camera");
    setOpacity(0.5);
    setIsLocked(false);
    setCurrentScreen("Drawing");
  };

  const handleSelectMode = (mode, saveRecent) => {
    setDrawingMode(mode);
    setSaveToRecent(saveRecent);
    if (mode === "screen") {
      // Screen mode: opaque by default, maybe let user lock it still
      setOpacity(1);
      setIsLocked(false);
    } else {
      // Camera mode: half transparent
      setOpacity(0.5);
      setIsLocked(false);
    }
    setCurrentScreen("Drawing");
  };

  if (currentScreen === "Home") {
    return (
      <HomeScreen 
        navigateTo={setCurrentScreen} 
        pickImage={pickImage} 
      />
    );
  }

  if (currentScreen === "RecentWorks") {
    // We will create RecentWorksScreen and pass a restore function
    // For now we assume RecentWorksScreen receives onRestoreWork
    return (
      <RecentWorksScreen 
        onClose={() => setCurrentScreen("Home")}
        onRestoreWork={(work) => {
          setImageUri(work.imageUri);
          setOpacity(work.opacity);
          setDrawingMode(work.drawingMode);
          setCurrentTransform(work.transform || { scale: 1, translateX: 0, translateY: 0 });
          setSaveToRecent(false); // default to false
          setIsLocked(false);
          setCurrentScreen("Drawing");
        }}
      />
    );
  }

  if (currentScreen === "Support") {
    return <SupportScreen navigateTo={setCurrentScreen} />;
  }

  if (currentScreen === "ModeSelect") {
    return (
      <ModeSelectScreen
        imageUri={imageUri}
        onSelectMode={handleSelectMode}
        onCancel={() => setCurrentScreen("Home")}
      />
    );
  }

  // Drawing Screen Validation
  if (drawingMode === "camera") {
    if (hasPermission === null) {
      return <View style={styles.container} />;
    }
    if (hasPermission === false) {
      return (
        <View
          style={[
            styles.container,
            { justifyContent: "center", alignItems: "center" },
          ]}
        >
          <Text style={{ color: "white" }}>{t('cameraPermissionDenied')}</Text>
          <TouchableOpacity
            style={{
              marginTop: 20,
              padding: 10,
              backgroundColor: "#13b6ec",
              borderRadius: 8,
            }}
            onPress={() => setCurrentScreen("Home")}
          >
            <Text style={{ color: "white" }}>{t('goBack')}</Text>
          </TouchableOpacity>
        </View>
      );
    }
  }

  // Define dynamic generic styles for the app container based on theme
  const appBackground = drawingMode === "screen" ? (isDark ? "#121212" : "white") : "#000";

  return (
    <GestureHandlerRootView
      style={[
        styles.container,
        { backgroundColor: appBackground },
      ]}
    >
      {/* Background Layer: Camera or White Screen */}
      {drawingMode === "camera" ? (
        <CameraView style={styles.camera} facing="back" enableTorch={isTorchOn} />
      ) : null}

      {/* Draggable/Scalable Image Overlay Layer */}
      {imageUri && (
        <DrawingOverlay
          imageUri={imageUri}
          opacity={opacity}
          isLocked={isLocked}
          initialTransform={currentTransform}
          onTransformChange={setCurrentTransform}
        />
      )}

      {/* UI Controls Layer */}
      {!isLocked ? (
        <SafeAreaView style={styles.controlsContainer} pointerEvents="box-none">
          <View
            pointerEvents="box-none"
            style={{
              position: "absolute",
              top:
                Platform.OS === "android"
                  ? StatusBar.currentHeight + 10 || 40
                  : 50,
              left: 20,
              zIndex: 100,
            }}
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={resetOrientationAndGoHome}
            >
              <Text style={styles.backButtonText}>{t('close')}</Text>
            </TouchableOpacity>
          </View>

          <Controls
            onPickImage={pickImage}
            opacity={opacity}
            onOpacityChange={setOpacity}
            onLock={() => setIsLocked(true)}
            isLandscape={isLandscape}
            onToggleOrientation={toggleOrientation}
            drawingMode={drawingMode}
            isTorchOn={isTorchOn}
            onToggleTorch={() => setIsTorchOn(!isTorchOn)}
          />
        </SafeAreaView>
      ) : (
        /* Unlock Button Area when locked */
        <SafeAreaView style={styles.unlockContainer} pointerEvents="box-none">
          <TouchableOpacity
            style={styles.unlockButton}
            onLongPress={() => setIsLocked(false)}
            delayLongPress={1000}
          >
            <Text style={styles.unlockText}>{t('holdToUnlock')}</Text>
          </TouchableOpacity>
        </SafeAreaView>
      )}
    </GestureHandlerRootView>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </LanguageProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    ...StyleSheet.absoluteFillObject,
  },
  controlsContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    padding: 20,
    zIndex: 10,
  },
  unlockContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 50,
    zIndex: 10,
  },
  unlockButton: {
    backgroundColor: "rgba(255, 0, 0, 0.6)",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  unlockText: {
    color: "white",
    fontWeight: "bold",
  },
  backButton: {
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  backButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});
