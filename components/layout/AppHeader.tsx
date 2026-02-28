import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Search } from 'lucide-react-native';

export function AppHeader() {
  return (
    <View className="flex-row items-center justify-between px-4 py-3 bg-[#1b1b1b]/80">
      {/* Logo */}
      <Link href="/" asChild>
        <TouchableOpacity className="flex-row items-center gap-2.5" activeOpacity={0.8}>
          <View className="w-9 h-9 rounded-lg border border-[#fec93d]/50 bg-[#2a2a2a] overflow-hidden items-center justify-center p-0.5">
            <Image
              source={require('../../assets/images/logo.png')}
              style={{ width: 30, height: 30 }}
              contentFit="contain"
              cachePolicy="memory-disk"
            />
          </View>
          <View>
            <Text className="text-base font-black tracking-widest">
              <Text className="text-[#fec93d]">THAU</Text>
              <Text className="text-white">PHIM</Text>
            </Text>
            <Text className="text-[8px] text-[#fec93d]/70 tracking-[0.15em] uppercase -mt-0.5">
              Phim Hay Cả Thau
            </Text>
          </View>
        </TouchableOpacity>
      </Link>

      {/* Right actions */}
      <View className="flex-row items-center gap-3">
        <Link href="/search" asChild>
          <TouchableOpacity
            className="w-9 h-9 bg-[#2a2a2a] border border-white/10 rounded-full items-center justify-center"
            activeOpacity={0.7}
          >
            <Search size={16} color="#fec93d" />
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}
