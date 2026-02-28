import React from 'react';
import { View, DimensionValue } from 'react-native';

interface SkeletonProps {
  width?: DimensionValue;
  height?: DimensionValue;
  rounded?: boolean;
  className?: string;
}

export function Skeleton({ width, height = 16, rounded = false, className = '' }: SkeletonProps) {
  return (
    <View
      className={`bg-white/10 animate-pulse ${rounded ? 'rounded-full' : 'rounded-md'} ${className}`}
      style={{ width: width ?? '100%', height }}
    />
  );
}

/** Card-shaped skeleton for a movie card */
export function MovieCardSkeleton() {
  return (
    <View className="w-32 mr-3">
      <View className="w-full aspect-[2/3] bg-white/10 rounded-md animate-pulse" />
      <View className="mt-2 h-3 w-24 bg-white/10 rounded animate-pulse" />
      <View className="mt-1 h-2.5 w-16 bg-white/5 rounded animate-pulse" />
    </View>
  );
}

/** Horizontal card skeleton */
export function HorizontalCardSkeleton() {
  return (
    <View className="w-64 mr-3">
      <View className="w-full aspect-video bg-white/10 rounded-md animate-pulse" />
      <View className="mt-2 h-3 w-40 bg-white/10 rounded animate-pulse" />
      <View className="mt-1 h-2.5 w-28 bg-white/5 rounded animate-pulse" />
    </View>
  );
}
