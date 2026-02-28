import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Star } from 'lucide-react-native';

interface MovieInfoPanelProps {
  genres: string[];
  studio: string;
  rating: string;
  actors?: string[];
}

export function MovieInfoPanel({ genres, studio, rating, actors }: MovieInfoPanelProps) {
  const router = useRouter();

  return (
    <View className="bg-[#2a2a2a]/40 border border-white/5 rounded-lg p-5 mt-4">
      <View className="flex-row flex-wrap gap-x-8 gap-y-4">
        {/* Thể loại */}
        <View className="flex-col gap-1">
          <Text className="text-xs font-bold text-gray-400 uppercase tracking-wider">Thể loại</Text>
          <View className="flex-row flex-wrap gap-1">
            {genres.map((genre, index) => (
              <Text key={genre} className="text-white text-sm">
                {genre}{index < genres.length - 1 ? ' • ' : ''}
              </Text>
            ))}
          </View>
        </View>

        {/* Hãng phim */}
        <View className="flex-col gap-1">
          <Text className="text-xs font-bold text-gray-400 uppercase tracking-wider">Hãng phim</Text>
          <Text className="text-white text-sm font-medium">{studio}</Text>
        </View>

        {/* Đánh giá */}
        <View className="flex-col gap-1">
          <Text className="text-xs font-bold text-gray-400 uppercase tracking-wider">Đánh giá</Text>
          <View className="flex-row items-center gap-1">
            <Star size={16} color="#fec93d" fill="#fec93d" />
            <Text className="text-white font-bold">{rating}</Text>
            <Text className="text-gray-400 text-sm">/ 10</Text>
          </View>
        </View>
      </View>

      {/* Diễn viên */}
      {actors && actors.length > 0 && actors[0].trim() !== '' && (
        <View className="mt-5 pt-5 border-t border-white/5">
          <Text className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Diễn viên</Text>
          <View className="flex-row flex-wrap">
            {actors.map((actor, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => router.push(`/search?q=${encodeURIComponent(actor)}`)}
              >
                <Text className="text-white text-sm">
                  {actor}{index < actors.length - 1 ? ' • ' : ''}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}
