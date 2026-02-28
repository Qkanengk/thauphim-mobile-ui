import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

// ── Shimmer effect ──────────────────────
function Shimmer({ style }: { style?: any }) {
  const shimAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(shimAnim, { toValue: 0, duration: 1200, useNativeDriver: true }),
      ])
    ).start();
  }, [shimAnim]);

  return (
    <Animated.View
      style={[
        { backgroundColor: '#2a2a2a', borderRadius: 6, overflow: 'hidden' },
        style,
        { opacity: shimAnim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.7] }) },
      ]}
    />
  );
}

// ── Home Skeleton ──────────────────────
export function HomeSkeleton() {
  return (
    <View className="flex-1 bg-[#1b1b1b]">
      {/* Hero skeleton */}
      <Shimmer style={{ width: '100%', height: 520 }} />

      {/* Section skeleton */}
      {[1, 2, 3].map((s) => (
        <View key={s} className="mt-6 px-4">
          <Shimmer style={{ width: 180, height: 16, marginBottom: 16 }} />
          <View className="flex-row gap-3">
            {[1, 2, 3, 4].map((c) => (
              <View key={c} style={{ width: 128 }}>
                <Shimmer style={{ width: 128, height: 192, borderRadius: 8 }} />
                <Shimmer style={{ width: 100, height: 12, marginTop: 8 }} />
                <Shimmer style={{ width: 70, height: 10, marginTop: 4 }} />
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

// ── Movie Detail Skeleton ──────────────
export function DetailSkeleton() {
  return (
    <View className="flex-1 bg-[#1b1b1b]">
      {/* Banner skeleton */}
      <Shimmer style={{ width: '100%', height: 400 }} />

      {/* Poster + info */}
      <View className="px-4 -mt-16 flex-row gap-4">
        <Shimmer style={{ width: 120, height: 180, borderRadius: 8 }} />
        <View className="flex-1 pt-8">
          <Shimmer style={{ width: '80%', height: 20, marginBottom: 8 }} />
          <Shimmer style={{ width: '60%', height: 14, marginBottom: 12 }} />
          <View className="flex-row gap-2">
            <Shimmer style={{ width: 60, height: 24, borderRadius: 4 }} />
            <Shimmer style={{ width: 60, height: 24, borderRadius: 4 }} />
            <Shimmer style={{ width: 60, height: 24, borderRadius: 4 }} />
          </View>
        </View>
      </View>

      {/* Action buttons skeleton */}
      <View className="flex-row gap-3 px-4 mt-6">
        <Shimmer style={{ flex: 1, height: 48, borderRadius: 8 }} />
        <Shimmer style={{ width: 48, height: 48, borderRadius: 8 }} />
        <Shimmer style={{ width: 48, height: 48, borderRadius: 8 }} />
      </View>

      {/* Synopsis skeleton */}
      <View className="px-4 mt-6">
        <Shimmer style={{ width: 120, height: 16, marginBottom: 12 }} />
        <Shimmer style={{ width: '100%', height: 12, marginBottom: 6 }} />
        <Shimmer style={{ width: '90%', height: 12, marginBottom: 6 }} />
        <Shimmer style={{ width: '75%', height: 12 }} />
      </View>

      {/* Episodes skeleton */}
      <View className="px-4 mt-6">
        <Shimmer style={{ width: 140, height: 16, marginBottom: 12 }} />
        <View className="flex-row flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((e) => (
            <Shimmer key={e} style={{ width: 44, height: 36, borderRadius: 6 }} />
          ))}
        </View>
      </View>
    </View>
  );
}

// ── Listing Skeleton ──────────────────
export function ListingSkeleton() {
  return (
    <View className="flex-1 bg-[#1b1b1b] p-2">
      <View className="flex-row flex-wrap">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => (
          <View key={c} style={{ width: '33.3%', padding: 6 }}>
            <Shimmer style={{ width: '100%', aspectRatio: 2 / 3, borderRadius: 8 }} />
            <Shimmer style={{ width: '80%', height: 12, marginTop: 8 }} />
            <Shimmer style={{ width: '55%', height: 10, marginTop: 4 }} />
          </View>
        ))}
      </View>
    </View>
  );
}

// ── Fade-in wrapper ──────────────────
export function FadeIn({ children, delay = 0, duration = 400 }: { children: React.ReactNode; delay?: number; duration?: number }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration, delay, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration, delay, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim, delay, duration]);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      {children}
    </Animated.View>
  );
}
