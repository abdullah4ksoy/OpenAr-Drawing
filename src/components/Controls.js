import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import { useTheme } from "../../App";
import { useLanguage } from "../context/LanguageContext";

export default function Controls({ onPickImage, opacity, onOpacityChange, onLock, isLandscape, onToggleOrientation, drawingMode, isTorchOn, onToggleTorch }) {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  
  return (
    <View style={[styles.container, isDark ? { backgroundColor: 'rgba(18, 18, 18, 0.85)' } : { backgroundColor: 'rgba(255, 255, 255, 0.85)' }]}>
      <View style={styles.sliderContainer}>
        <Text style={[styles.label, { color: isDark ? '#ffffff' : '#111618' }]}>{t('opacity').replace('%', Math.round(opacity * 100))}</Text>
        <Slider
          style={styles.slider}
          minimumValue={0.1}
          maximumValue={1}
          value={opacity}
          onValueChange={onOpacityChange}
          minimumTrackTintColor={isDark ? "#13b6ec" : "#0f172a"}
          maximumTrackTintColor={isDark ? "#ffffff" : "#cbd5e1"}
        />
      </View>
      
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={onPickImage}>
          <Text style={styles.buttonText}>{t('pickImage')}</Text>
        </TouchableOpacity>
        
        {drawingMode === 'camera' && (
          <TouchableOpacity 
            style={[styles.button, isTorchOn ? styles.torchOnButton : styles.torchOffButton]} 
            onPress={onToggleTorch}
          >
            <Text style={styles.buttonText}>{t('torch')}</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={[styles.button, styles.rotateButton]} onPress={onToggleOrientation}>
          <Text style={styles.buttonText}>{isLandscape ? t('portrait') : t('landscape')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.lockButton]} onPress={onLock}>
          <Text style={styles.buttonText}>{t('lock')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    width: '100%',
    maxWidth: 450,
    alignSelf: 'center',
  },
  sliderContainer: {
    marginBottom: 15,
  },
  label: {
    marginBottom: 5,
    fontWeight: 'bold',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  lockButton: {
    backgroundColor: '#FF3B30',
  },
  rotateButton: {
    backgroundColor: '#FF9500',
  },
  torchOffButton: {
    backgroundColor: '#6c757d',
  },
  torchOnButton: {
    backgroundColor: '#ffc107',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
