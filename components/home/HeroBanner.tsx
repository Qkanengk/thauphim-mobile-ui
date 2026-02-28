import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, Dimensions, ScrollView, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Play, Info } from 'lucide-react-native';
import { OphimMovieMeta } from '../../types/movie.types';
import { parseBadges } from '../../utils/badges';

const { width: SCREEN_W } = Dimensions.get('window');
const HERO_HEIGHT = 520;
const AUTO_SLIDE_MS = 7000;

interface HeroBannerProps {
  movies: OphimMovieMeta[];
}

export function HeroBanner({ movies }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const heroMovies = movies.slice(0, 6);

  // Auto-slide
  const startAutoSlide = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % heroMovies.length;
        scrollRef.current?.scrollTo({ x: next * SCREEN_W, animated: true });
        return next;
      });
    }, AUTO_SLIDE_MS);
  }, [heroMovies.length]);

  useEffect(() => {
    if (heroMovies.length > 1) startAutoSlide();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startAutoSlide, heroMovies.length]);

  const onScrollEnd = useCallback((e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_W);
    setCurrent(idx);
    startAutoSlide();
  }, [startAutoSlide]);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    scrollRef.current?.scrollTo({ x: idx * SCREEN_W, animated: true });
    startAutoSlide();
  }, [startAutoSlide]);

  if (!heroMovies.length) return <View style={{ height: HERO_HEIGHT }} className="bg-[#1b1b1b]" />;

  return (
    <View style={{ height: HERO_HEIGHT }} className="relative bg-black">
      {/* Scrollable carousel */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        scrollEventThrottle={16}
      >
        {heroMovies.map((movie) => {
          const imageUrl = movie.poster_url || movie.thumb_url;
          const { langBadge, isThuyetMinh, isUpcoming } = parseBadges(movie.lang, movie.episode_current);

          return (
            <View key={movie._id} style={{ width: SCREEN_W, height: HERO_HEIGHT }} className="relative">
              <Image
                source={{ uri: imageUrl }}
                style={StyleSheet.absoluteFillObject}
                contentFit="cover"
                transition={600}
                cachePolicy="memory-disk"
              />
              {/* Gradients */}
              <View className="absolute inset-0 bg-black/25" />
              <View className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#1b1b1b] via-[#1b1b1b]/60 to-transparent" />
              <View className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#1b1b1b]/70 to-transparent" />

              {/* Content */}
              <View className="absolute bottom-16 left-4 right-4 z-20">
                {/* Live badge */}
                <View className="mb-3 self-start">
                  <View className="bg-red-600 px-3 py-1 rounded-full border border-red-400/50 flex-row items-center">
                    <View className="w-1.5 h-1.5 rounded-full bg-white mr-2" />
                    <Text className="text-white text-[10px] font-black uppercase tracking-wider">Đang thịnh hành</Text>
                  </View>
                </View>

                {/* Badges row */}
                <View className="flex-row flex-wrap gap-1.5 mb-3">
                  {movie.tmdb?.vote_average ? (
                    <View className="px-2 py-0.5 bg-yellow-500/20 border border-yellow-500/50 rounded flex-row items-center">
                      <Text className="text-yellow-400 text-[10px] font-bold uppercase">IMDb {movie.tmdb.vote_average.toFixed(1)}</Text>
                    </View>
                  ) : null}
                  {!isUpcoming && movie.episode_current && (
                    <View className="px-2 py-0.5 bg-white/10 border border-white/20 rounded">
                      <Text className="text-gray-300 text-[10px] font-medium">{movie.episode_current}</Text>
                    </View>
                  )}
                  <View className="px-2 py-0.5 bg-white/10 border border-white/20 rounded">
                    <Text className="text-gray-300 text-[10px] font-medium">{movie.year}</Text>
                  </View>
                  {langBadge && (
                    <View className={`px-2 py-0.5 rounded ${isThuyetMinh ? 'bg-emerald-600/80' : 'bg-gray-700/80'}`}>
                      <Text className="text-white text-[10px] font-bold uppercase">{langBadge}</Text>
                    </View>
                  )}
                  {isUpcoming && (
                    <View className="px-2 py-0.5 bg-[#fec93d] rounded">
                      <Text className="text-black text-[10px] font-bold uppercase">Sắp chiếu</Text>
                    </View>
                  )}
                </View>

                {/* Title */}
                <Text
                  className="text-white text-3xl font-black uppercase tracking-tighter leading-none mb-2"
                  style={{ fontFamily: 'OrbitronBold' }}
                  numberOfLines={2}
                >
                  {movie.name}
                </Text>

                {/* Origin name */}
                {movie.origin_name && (
                  <View className="flex-row items-center mb-3">
                    <View className="w-1 h-4 bg-[#fec93d] rounded-sm mr-2" />
                    <Text className="text-[#fec93d] text-sm font-bold" numberOfLines={1}>
                      {movie.origin_name}
                    </Text>
                  </View>
                )}

                {/* Buttons — dùng Link thay vì useRouter */}
                <View className="flex-row gap-3 mt-1 py-2">
                  <Link href={`/movie/${movie.slug}`} asChild>
                    <TouchableOpacity className="bg-[#fec93d] px-6 py-3 rounded flex-row items-center gap-2" activeOpacity={0.8}>
                      <Play size={18} color="black" fill="black" />
                      <Text className="text-black font-bold text-sm">Phát Ngay</Text>
                    </TouchableOpacity>
                  </Link>
                  <Link href={`/movie/${movie.slug}`} asChild>
                    <TouchableOpacity className="bg-white/10 px-5 py-3 rounded flex-row items-center gap-2 border border-white/20" activeOpacity={0.8}>
                      <Info size={18} color="white" />
                      <Text className="text-white font-bold text-sm">Chi tiết</Text>
                    </TouchableOpacity>
                  </Link>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Thumbnail strip */}
      <View className="absolute bottom-3 right-3 z-30 flex-row gap-1.5">
        {heroMovies.map((m, i) => (
          <TouchableOpacity
            key={m._id}
            onPress={() => goTo(i)}
            activeOpacity={0.8}
            className={`rounded overflow-hidden border-2 ${
              i === current ? 'border-[#fec93d]' : 'border-white/20 opacity-50'
            }`}
            style={{ width: 32, height: 48 }}
          >
            <Image
              source={{ uri: m.thumb_url }}
              style={{ width: 32, height: 48 }}
              contentFit="cover"
              cachePolicy="memory-disk"
            />
          </TouchableOpacity>
        ))}
      </View>

     
    </View>
  );
}
