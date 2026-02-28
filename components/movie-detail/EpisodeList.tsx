import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { List } from 'lucide-react-native';
import { OphimEpisodeData } from '../../types/movie.types';

interface EpisodeListProps {
  episodes: OphimEpisodeData[];
  movieSlug: string;
  currentServer: string;
  activeEpisodeSlug?: string;
  episodeCurrent?: string;
  episodeTotal?: string;
}

export function EpisodeList({
  episodes,
  movieSlug,
  currentServer,
  activeEpisodeSlug,
  episodeCurrent,
  episodeTotal,
}: EpisodeListProps) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View className="bg-[#2a2a2a]/40 border border-white/5 rounded-lg overflow-hidden flex-col mt-4">
      {/* Header Danh sách */}
      <View className="flex-row items-center justify-between p-4 border-b border-white/5 bg-white/5">
        <View className="flex-row items-center gap-2">
           <List size={16} color="#fec93d" />
           <Text className="text-[#f8f8f8] text-sm uppercase tracking-widest font-bold">Danh sách tập</Text>
        </View>
        
        <View className="flex-row gap-4">
          {episodeCurrent && (
             <Text className="text-gray-400 text-xs">TRẠNG THÁI: <Text className="text-white">{episodeCurrent}</Text></Text>
          )}
        </View>
      </View>
      
      {/* Lưới các tập phim */}
      <View className="p-4 bg-black/30">
        <ScrollView style={{ maxHeight: 300 }} nestedScrollEnabled>
          <View className="flex-row flex-wrap gap-3">
            {episodes.map((ep) => {
              const isActive = ep.slug === activeEpisodeSlug;
              return (
                <TouchableOpacity
                  key={ep.slug}
                  activeOpacity={0.7}
                  onPress={() => {
                    if (pathname.includes('/watch/')) {
                      router.setParams({ server: currentServer, tap: ep.slug });
                    } else {
                      router.push(`/watch/${movieSlug}?tap=${ep.slug}&server=${encodeURIComponent(currentServer)}`);
                    }
                  }}
                  className={`w-[30%] p-3 rounded border items-center justify-center ${
                    isActive 
                      ? 'bg-[#fec93d] border-[#fec93d]' 
                      : 'bg-[#1b1b1b] border-white/5'
                  }`}
                >
                  <Text className={`font-bold text-sm ${isActive ? 'text-black' : 'text-gray-300'}`}>
                    Tập {ep.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
