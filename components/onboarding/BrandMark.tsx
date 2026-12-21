import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { useReduceMotion } from '../motion/useReduceMotion';
import { motion } from '../../constants/theme';
import { AppIconTile } from '../AppIconTile';

export interface BrandMarkProps {
  /** Rendered size in dp (square). */
  height?: number;
}

/** The onboarding hero: the chosen Jiyad horse emblem arriving gently on step 1. */
export function BrandMark({ height = 96 }: BrandMarkProps) {
  const reduce = useReduceMotion();
  const arrive = useRef(new Animated.Value(reduce ? 1 : 0)).current;
  useEffect(() => {
    if (reduce) {
      arrive.setValue(1);
      return;
    }
    Animated.timing(arrive, {
      toValue: 1,
      duration: motion.duration.base,
      useNativeDriver: true,
    }).start();
  }, [arrive, reduce]);
  const translateX = arrive.interpolate({ inputRange: [0, 1], outputRange: [-24, 0] });
  const styles = useMemo(() => makeStyles(), []);
  return (
    <Animated.View
      style={[
        styles.mark,
        {
          width: height,
          height,
          borderRadius: height * 0.22,
          opacity: arrive,
          transform: [{ translateX }],
        },
      ]}
    >
      <AppIconTile size={height} borderRadius={height * 0.22} accessibilityLabel="Jiyad" />
    </Animated.View>
  );
}

function makeStyles() {
  return StyleSheet.create({
    mark: {
      alignSelf: 'center',
    },
  });
}
