import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { parseBadges } from '../../utils/badges';

interface MovieCardProps {
  title: string;
  img: string;
  slug: string;
  originName?: string;
  year?: number;
  lang?: string;
  episode_current?: string;
  time?: string;
}

export function MovieCard({
  title,
  img,
  slug,
  originName,
  year,
  lang,
  episode_current,
  time,
}: MovieCardProps) {
  const { langBadge, isThuyetMinh, isUpcoming, epText } = parseBadges(lang, episode_current);

  return (
    <Link href={`/movie/${slug}`} asChild>
      <Pressable className="mr-3 w-32 flex-col active:opacity-80">
        {/* Image container — giống Web: aspect-[2/3], border accent on press */}
        <View className="relative w-full aspect-[2/3] overflow-hidden rounded-md bg-[#2a2a2a] border-2 border-transparent">
          <Image
            source={{ uri: img }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
            transition={300}
            cachePolicy="memory-disk"
            recyclingKey={slug}
          />

          {/* Runtime (Time) Badge — top right */}
          {time && time.trim() !== "" && time !== "Đang cập nhật" && (
            <View className="absolute top-1.5 right-1.5 bg-black/60 px-1.5 py-0.5 rounded border border-white/10 z-10">
              <Text className="text-white text-[9px] font-bold">{time}</Text>
            </View>
          )}

          {/* Bottom badges — center aligned, giống Web */}
          <View className="absolute bottom-1.5 left-0 right-0 items-center z-10">
            <View className="flex-row items-center gap-1">
              {isUpcoming ? (
                <View className="bg-[#fec93d] px-2 py-0.5 rounded-sm">
                  <Text className="text-black text-[9px] font-black uppercase tracking-wider">Sắp chiếu</Text>
                </View>
              ) : (
                <>
                  {langBadge && (
                    <View className={`px-1.5 py-0.5 rounded-sm ${isThuyetMinh ? 'bg-emerald-600/90' : 'bg-gray-800/90'}`}>
                      <Text className="text-white text-[9px] font-bold uppercase tracking-wide">
                        {langBadge}{epText ? ` ${epText}` : ''}
                      </Text>
                    </View>
                  )}
                  {!langBadge && epText && (
                    <View className="bg-gray-800/90 px-1.5 py-0.5 rounded-sm">
                      <Text className="text-white text-[9px] font-bold uppercase tracking-wide">{epText}</Text>
                    </View>
                  )}
                </>
              )}
            </View>
          </View>

          {/* Gradient overlay bottom */}
          <View className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
        </View>

        {/* Info — giống Web: title + originName */}
        <View className="flex-col mt-2 px-0.5">
          <Text className="text-[#f8f8f8] text-[13px] font-bold leading-tight" numberOfLines={1}>
            {title}
          </Text>
          {originName ? (
            <Text className="text-gray-500 text-[11px] leading-tight mt-0.5" numberOfLines={1}>
              {originName}
            </Text>
          ) : year ? (
            <Text className="text-gray-500 text-[11px] leading-tight mt-0.5">{year}</Text>
          ) : null}
        </View>
      </Pressable>
    </Link>
  );
}
