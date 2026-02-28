import React, { ReactNode } from 'react';
import { View, Text } from 'react-native';

export type BadgeType = 'time' | 'upcoming' | 'sub' | 'dub' | 'quality' | 'default';

interface BadgeProps {
  type: BadgeType;
  children: ReactNode;
}

export function Badge({ type, children }: BadgeProps) {
  let bgClass = "bg-gray-800/90";
  let textClass = "text-white";
  let extraClass = "";

  switch (type) {
    case 'time':
      bgClass = "bg-black/70";
      textClass = "text-[#f8f8f8]";
      extraClass = "border border-white/10";
      break;
    case 'upcoming':
      bgClass = "bg-[#fec93d]";
      textClass = "text-black";
      break;
    case 'sub':
      bgClass = "bg-gray-800/90";
      textClass = "text-white";
      break;
    case 'dub':
      bgClass = "bg-emerald-600/90";
      textClass = "text-white";
      break;
    case 'quality':
      bgClass = "bg-white";
      textClass = "text-black";
      break;
    default:
      break;
  }

  return (
    <View className={`px-1.5 py-0.5 rounded-sm flex-row items-center justify-center ${bgClass} ${extraClass}`}>
      <Text className={`font-bold text-[9px] uppercase tracking-wider ${textClass}`}>
        {children}
      </Text>
    </View>
  );
}
