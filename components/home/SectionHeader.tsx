import React, { ReactNode } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Play } from 'lucide-react-native';

interface SectionHeaderProps {
  title: string | ReactNode;
  rightContent?: ReactNode;
  icon?: ReactNode;
  className?: string;
  onPressRight?: () => void;
}

export function SectionHeader({ title, rightContent, icon, className = '', onPressRight }: SectionHeaderProps) {
  return (
    <View className={`flex-row items-center justify-between mb-3 ${className}`}>
      <View className="flex-row items-center gap-2">
        {icon ? icon : <Play size={14} color="#fec93d" fill="#fec93d" />}
        <Text className="text-[#f8f8f8] text-lg font-bold">
          {title}
        </Text>
      </View>
      
      {rightContent && (
        <TouchableOpacity activeOpacity={0.7} onPress={onPressRight}>
          {rightContent}
        </TouchableOpacity>
      )}
    </View>
  );
}
