import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { Image } from 'expo-image';
import { ExternalLink } from 'lucide-react-native';

const ADS_DATA = [
  {
    title: 'Quizken AI',
    desc: 'Tạo bài kiểm tra thông minh với AI',
    link: 'https://quizken.vercel.app',
    img: require('../../assets/images/ads-quizken.png'),
    type: 'Sponsor',
  },
  {
    title: 'Connect CG',
    desc: 'Mạng xã hội kết nối cơ hội mới',
    link: 'https://connect-cg.vercel.app',
    img: require('../../assets/images/ads-connect.png'),
    type: 'Partner',
  },
];

export function AdsBanner() {
  return (
    <View className="mt-6 px-4">
      {/* Header */}
      <View className="flex-row items-center gap-2 mb-3">
        <View className="w-1 h-3 bg-[#fec93d] rounded-full" />
        <Text className="text-xs font-bold text-gray-500 uppercase tracking-widest">
          Tài trợ & Đối tác
        </Text>
      </View>

      {/* Ad cards */}
      <View className="gap-3">
        {ADS_DATA.map((ad) => (
          <TouchableOpacity
            key={ad.link}
            activeOpacity={0.85}
            onPress={() => Linking.openURL(ad.link)}
            className="relative rounded-xl overflow-hidden border border-white/10"
            style={{ aspectRatio: 16 / 9 }}
          >
            <Image
              source={ad.img}
              style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
              contentFit="cover"
              cachePolicy="memory-disk"
              transition={400}
            />
            {/* Gradient overlay */}
            <View className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            {/* Content */}
            <View className="absolute bottom-3 left-4 z-10">
              <View className="bg-[#fec93d] px-1.5 py-0.5 rounded self-start mb-1">
                <Text className="text-black text-[8px] font-black uppercase tracking-tight">
                  {ad.type}
                </Text>
              </View>
              <View className="flex-row items-center gap-1">
                <Text className="text-white font-bold text-sm">{ad.desc}</Text>
                <ExternalLink size={12} color="white" />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
