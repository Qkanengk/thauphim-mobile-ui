import React from 'react';
import { View, Text } from 'react-native';
import { Video, Clock, Calendar, Globe, Eye, Tv, Film } from 'lucide-react-native';

interface MovieMetaGridProps {
  director: string;
  runtime: string;
  releaseYear: string;
  language?: string;
  viewCount?: number;
  type?: string;
  chieurap?: boolean;
}

interface MetaItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function MetaItem({ icon, label, value }: MetaItemProps) {
  return (
    <View className="flex-col gap-1.5 min-w-[45%] mb-4">
      <View className="flex-row items-center gap-2">
        {icon}
        <Text className="text-[#fec93d] text-xs font-bold uppercase tracking-wider">{label}</Text>
      </View>
      <Text className="text-white font-medium text-sm">{value}</Text>
    </View>
  );
}

export function MovieMetaGrid({ director, runtime, releaseYear, language, viewCount, type, chieurap }: MovieMetaGridProps) {
  return (
    <View className="bg-[#2a2a2a]/30 border border-white/5 rounded-lg p-5 mb-5">
      <View className="flex-row flex-wrap">
        <MetaItem icon={<Video size={16} color="#fec93d" />} label="Đạo diễn" value={director} />
        <MetaItem icon={<Clock size={16} color="#fec93d" />} label="Thời lượng" value={runtime} />
        <MetaItem icon={<Calendar size={16} color="#fec93d" />} label="Phát hành" value={releaseYear} />
        {language && <MetaItem icon={<Globe size={16} color="#fec93d" />} label="Ngôn ngữ" value={language} />}
        {viewCount !== undefined && (
          <MetaItem icon={<Eye size={16} color="#fec93d" />} label="Lượt xem" value={viewCount.toLocaleString('vi-VN')} />
        )}
        {type && (
          <MetaItem
            icon={type === 'series' ? <Tv size={16} color="#fec93d" /> : <Film size={16} color="#fec93d" />}
            label="Định dạng"
            value={`${type === 'series' ? 'Phim Bộ' : 'Phim Lẻ'}${chieurap ? ' (Chiếu Rạp)' : ''}`}
          />
        )}
      </View>
    </View>
  );
}
