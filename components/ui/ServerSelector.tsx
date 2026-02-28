import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Radio } from 'lucide-react-native';

interface Server {
  id: string;
  name: string;
}

interface ServerSelectorProps {
  servers: Server[];
  activeServerId: string;
  movieSlug: string;
  currentEpisode: string;
}

export function ServerSelector({ servers, activeServerId, movieSlug, currentEpisode }: ServerSelectorProps) {
  const router = useRouter();

  return (
    <View className="bg-[#2a2a2a]/40 border border-white/5 rounded-lg overflow-hidden flex-col mt-4">
      {/* Header */}
      <View className="flex-row items-center justify-between p-4 border-b border-white/5 bg-white/5">
        <View className="flex-row items-center gap-2">
          <Radio size={16} color="#fec93d" />
          <Text className="text-[#f8f8f8] text-sm uppercase tracking-widest font-bold">Nguồn phát (Servers)</Text>
        </View>
      </View>

      {/* Server Grid */}
      <View className="p-4 bg-black/30">
        <View className="flex-row flex-wrap gap-3">
          {servers.map((server) => {
            const isActive = server.id === activeServerId;
            return (
              <TouchableOpacity
                key={server.id}
                activeOpacity={0.7}
                onPress={() => {
                  if (!isActive) {
                    router.push(`/watch/${movieSlug}?tap=${currentEpisode}&server=${encodeURIComponent(server.id)}`);
                  }
                }}
                className={`flex-row items-center justify-between px-4 py-3 rounded-lg border-l-4 min-w-[45%] flex-1 ${
                  isActive
                    ? 'bg-[#1b1b1b] border-[#fec93d]'
                    : 'bg-[#1b1b1b] border-transparent'
                }`}
              >
                <Text className={`font-bold text-sm ${isActive ? 'text-white' : 'text-gray-400'}`}>
                  {server.name}
                </Text>
                {isActive && <View className="w-2 h-2 rounded-full bg-[#fec93d]" />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}
