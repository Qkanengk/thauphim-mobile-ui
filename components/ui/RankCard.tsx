import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

interface RankCardProps {
  rank: number;
  title: string;
  genre: string;
  rating: string;
  slug: string;
  image?: string;
}

export function RankCard({ rank, title, genre, rating, slug, image }: RankCardProps) {
  const isTop3 = rank <= 3;

  let rankColor = 'text-gray-500';
  let borderColor = 'border-transparent';
  if (rank === 1) { rankColor = 'text-[#fec93d]'; borderColor = 'border-[#fec93d]/50'; }
  else if (rank === 2) { rankColor = 'text-gray-300'; borderColor = 'border-white/20'; }
  else if (rank === 3) { rankColor = 'text-orange-400'; borderColor = 'border-orange-400/30'; }

  return (
    <Link href={`/movie/${slug}`} asChild>
      <TouchableOpacity 
        className={`flex-row items-center gap-3 p-3 bg-[#2a2a2a] border ${borderColor} rounded-lg mb-2 overflow-hidden`}
        activeOpacity={0.7}
      >
        {/* Rank number */}
        <View className="w-10 h-10 items-center justify-center">
          <Text className={`text-2xl font-black italic ${rankColor}`}>{rank}</Text>
        </View>

        {/* Thumbnail */}
        {image && (
          <View className="w-14 h-9 rounded overflow-hidden border border-white/10">
            <Image source={{ uri: image }} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
          </View>
        )}

        {/* Info */}
        <View className="flex-1 min-w-0">
          <Text className="text-white font-bold text-sm" numberOfLines={1}>{title}</Text>
          <Text className="text-gray-500 text-[11px]">{genre}</Text>
        </View>

        {/* Rating */}
        <View className="bg-[#1b1b1b] px-2 py-1 rounded border border-white/5">
          <Text className="text-[#fec93d] text-xs font-bold">{rating}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}
