import React, { useState } from 'react';
import { StyleSheet, Image, Dimensions } from 'react-native';
import {
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function DrawingOverlay({ imageUri, opacity, isLocked, initialTransform, onTransformChange }) {
  const scale = useSharedValue(initialTransform?.scale || 1);
  const savedScale = useSharedValue(initialTransform?.scale || 1);

  const translateX = useSharedValue(initialTransform?.translateX || 0);
  const translateY = useSharedValue(initialTransform?.translateY || 0);
  const savedTranslateX = useSharedValue(initialTransform?.translateX || 0);
  const savedTranslateY = useSharedValue(initialTransform?.translateY || 0);

  const reportTransform = (s, x, y) => {
    if (onTransformChange) {
      onTransformChange({ scale: s, translateX: x, translateY: y });
    }
  };

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (isLocked) return;
      translateX.value = savedTranslateX.value + e.translationX;
      translateY.value = savedTranslateY.value + e.translationY;
    })
    .onEnd(() => {
      if (isLocked) return;
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
      runOnJS(reportTransform)(savedScale.value, savedTranslateX.value, savedTranslateY.value);
    });

  const pinchGesture = Gesture.Pinch()
    .onUpdate((e) => {
      if (isLocked) return;
      scale.value = savedScale.value * e.scale;
    })
    .onEnd(() => {
      if (isLocked) return;
      savedScale.value = scale.value;
      runOnJS(reportTransform)(savedScale.value, savedTranslateX.value, savedTranslateY.value);
    });

  const composedGesture = Gesture.Simultaneous(panGesture, pinchGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity,
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View style={[styles.overlayContainer, animatedStyle]} pointerEvents={isLocked ? "none" : "auto"}>
        <Image 
          source={{ uri: imageUri }} 
          style={styles.image} 
          resizeMode="contain" 
        />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  image: {
    width: width * 0.8,
    height: height * 0.8,
  },
});
