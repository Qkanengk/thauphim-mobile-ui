import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Badge } from './Badge';
import { parseBadges } from '../../utils/badges';

interface HorizontalMovieCardProps {
  title: string;
  img: string;
  slug: string;
  originName?: string;
  lang?: string;
  episode_current?: string;
  time?: string;
}

export function HorizontalMovieCard({
  title,
  img,
  slug,
  originName,
  lang,
  episode_current,
  time,
}: HorizontalMovieCardProps) {
  const { langBadge, isThuyetMinh, isUpcoming, epText } = parseBadges(lang, episode_current);

  return (
    <Link href={`/movie/${slug}`} asChild>
      <Pressable className="mr-3 w-64 flex-col gap-1 active:opacity-70">
        <View className="relative w-full aspect-video overflow-hidden rounded-md bg-[#2a2a2a] border border-[#2a2a2a]">
          <Image
            source={{ uri: img }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
            transition={300}
            cachePolicy="memory-disk"
            recyclingKey={slug}
          />
          
          {/* Runtime (Time) Badge */}
          {time && time.trim() !== "" && time !== "Đang cập nhật" && (
            <View className="absolute top-1 right-1">
               <Badge type="time">{time}</Badge>
            </View>
          )}

          {/* Badges hiển thị chất lượng/tập */}
          <View className="absolute bottom-1 left-1 flex-row flex-wrap gap-1 pr-1">
            {isUpcoming ? (
              <Badge type="upcoming">Sắp chiếu</Badge>
            ) : (
              <>
                {langBadge ? (
                  <Badge type={isThuyetMinh ? 'dub' : 'sub'}>
                    {langBadge} {epText && <Text>{epText}</Text>}
                  </Badge>
                ) : epText ? (
                  <Badge type="sub">{epText}</Badge>
                ) : null}
              </>
            )}
          </View>
          <View className="absolute inset-x-0 bottom-0 h-10 bg-black/40 pointer-events-none" />
        </View>

        {/* Info */}
        <View className="flex-col px-0.5 mt-1">
          <Text className="text-[#f8f8f8] text-[14px] font-bold leading-tight" numberOfLines={1}>
            {title}
          </Text>
          {originName && (
            <Text className="text-gray-400 text-[12px] leading-tight" numberOfLines={1}>
              {originName}
            </Text>
          )}
        </View>
      </Pressable>
    </Link>
  );
}
