import React from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, StatusBar, StyleSheet, Share, Linking } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, Play, Plus, Share2, Star, Youtube } from 'lucide-react-native';
import { getMovieDetails } from '../../services/endpoints/movies.service';
import { EpisodeList } from '../../components/movie-detail/EpisodeList';
import { MovieMetadata } from '../../components/movie-detail/MovieMetadata';
import { Badge } from '../../components/ui/Badge';
import { DetailSkeleton } from '../../components/ui/LoadingSkeletons';

export default function MovieDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();

  const { data: movieData, isLoading } = useQuery({
    queryKey: ['movie', slug],
    queryFn: () => getMovieDetails(slug),
    enabled: !!slug,
  });

  const movie = movieData?.movie;
  const episodesList = movieData?.episodes || [];

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-[#1b1b1b]">
        <DetailSkeleton />
      </SafeAreaView>
    );
  }

  if (!movie) {
    return (
      <SafeAreaView className="flex-1 bg-[#1b1b1b] items-center justify-center">
        <Text className="text-white text-lg">Không tìm thấy phim!</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-[#2a2a2a] px-6 py-2 rounded">
          <Text className="text-white">Quay lại</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const posterUrl = movie.poster_url || movie.thumb_url;
  const thumbUrl = movie.thumb_url || movie.poster_url;
  const stripHtmlText = movie.content?.replace(/<[^>]+>/g, '').trim() || '';
  const tmdbRating = (movie.tmdb?.vote_average || 0).toFixed(1);
  const genres = movie.category?.map((c: any) => c.name).join(' • ') || '';
  const country = movie.country?.map((c: any) => c.name).join(', ') || '';

  const handleShare = async () => {
    try {
      await Share.share({ message: `${movie.name} - Xem tại ThauPhim`, url: `https://thaophim.com/movie/${movie.slug}` });
    } catch {}
  };

  const handlePlay = () => {
    const firstServer = episodesList[0];
    const firstEp = firstServer?.server_data?.[0];
    if (firstEp) {
      router.push(`/watch/${slug}?tap=${firstEp.slug}&server=${encodeURIComponent(firstServer.server_name)}`);
    }
  };

  return (
    <View className="flex-1 bg-[#1b1b1b]">
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} bounces={false}>

        {/* ━━━ SECTION 1: Cinematic Banner (giống Web) ━━━ */}
        <View className="relative w-full h-[420px]">
          {/* Backdrop Image */}
          <Image
            source={{ uri: posterUrl }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
            cachePolicy="memory-disk"
          />
          <View className="absolute inset-0 bg-black/40" />
          {/* Gradient bottom */}
          <View className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#1b1b1b] via-[#1b1b1b]/60 to-transparent" />
          {/* Gradient left (cinematic) */}
          <View className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#1b1b1b]/50 to-transparent" />

          {/* Back Button */}
          <SafeAreaView className="absolute top-0 left-0 right-0 z-30 px-4">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-10 h-10 bg-black/50 border border-white/20 rounded-full items-center justify-center mt-2"
            >
              <ChevronLeft size={22} color="white" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Title + Badges overlay */}
          <View className="absolute bottom-20 left-4 right-4 z-20">
            <Text className="text-[#fec93d] font-bold text-sm uppercase mb-1">
              {movie.episode_current}
            </Text>
            <Text
              className="text-white text-3xl mb-1"
              style={{ fontFamily: 'OrbitronBold' }}
              numberOfLines={2}
            >
              {movie.name}
            </Text>
            <View className="flex-row items-center gap-2 mb-2">
              <View className="h-0.5 w-8 bg-[#fec93d]" />
              <Text className="text-[#fec93d] text-base font-bold tracking-wider" numberOfLines={1}>
                {movie.origin_name}
              </Text>
            </View>
            <View className="flex-row gap-1 flex-wrap">
              {movie.quality && <Badge type="quality">{movie.quality}</Badge>}
              {movie.lang && (
                <Badge type={movie.lang.toLowerCase().includes('thuyết minh') || movie.lang.toLowerCase().includes('lồng tiếng') ? 'dub' : 'sub'}>
                  {movie.lang}
                </Badge>
              )}
              {movie.time && movie.time.trim() !== '' && <Badge type="time">{movie.time}</Badge>}
            </View>
          </View>
        </View>

        {/* ━━━ SECTION 2: Poster + Info Card (giống Web 2-column) ━━━ */}
        <View className="px-4 -mt-16 z-30 flex-row gap-4">
          {/* Poster Thumbnail */}
          <View className="w-28 aspect-[2/3] rounded-lg overflow-hidden border-2 border-white/15 bg-[#2a2a2a]">
            <Image
              source={{ uri: thumbUrl }}
              style={StyleSheet.absoluteFillObject}
              contentFit="cover"
              cachePolicy="memory-disk"
              transition={300}
            />
            {/* Quality badge on poster */}
            {movie.quality && (
              <View className="absolute bottom-1.5 left-1.5 bg-[#fec93d] px-1.5 py-0.5 rounded">
                <Text className="text-black text-[9px] font-bold uppercase">{movie.quality}</Text>
              </View>
            )}
          </View>

          {/* Quick Info (right side) */}
          <View className="flex-1 justify-end pb-1">
            {/* Rating */}
            <View className="flex-row items-center gap-1.5 mb-2">
              <Star size={16} color="#fec93d" fill="#fec93d" />
              <Text className="text-white text-xl font-black">{tmdbRating}</Text>
              <Text className="text-gray-500 text-xs">/10</Text>
            </View>
            {/* Genres */}
            <Text className="text-gray-300 text-xs font-medium mb-1" numberOfLines={2}>{genres}</Text>
            {/* Country + Year */}
            <Text className="text-gray-500 text-[11px]">{country} • {movie.year}</Text>
          </View>
        </View>

        {/* ━━━ SECTION 3: Action Buttons (giống Web) ━━━ */}
        <View className="px-4 mt-5">
          <View className="flex-row gap-3">
            {/* Main Play button */}
            <TouchableOpacity
              className="flex-[2] bg-[#fec93d] py-4 rounded-lg flex-row items-center justify-center"
              activeOpacity={0.8}
              onPress={handlePlay}
            >
              <Play size={22} color="black" fill="black" />
              <Text className="text-black font-bold text-base ml-2 uppercase tracking-wider">Phát Ngay</Text>
            </TouchableOpacity>

            {/* Save button */}
            <TouchableOpacity
              className="flex-1 bg-[#2a2a2a] border border-white/10 py-4 rounded-lg items-center justify-center"
              activeOpacity={0.7}
            >
              <Plus size={22} color="#fec93d" />
            </TouchableOpacity>

            {/* Share button */}
            <TouchableOpacity
              className="flex-1 bg-[#2a2a2a] border border-white/10 py-4 rounded-lg items-center justify-center"
              activeOpacity={0.7}
              onPress={handleShare}
            >
              <Share2 size={22} color="#fec93d" />
            </TouchableOpacity>
          </View>

          {/* Trailer button */}
          {movie.trailer_url && (
            <TouchableOpacity
              className="mt-3 bg-[#2a2a2a] border border-white/10 py-3 rounded-lg flex-row items-center justify-center"
              activeOpacity={0.7}
              onPress={() => Linking.openURL(movie.trailer_url)}
            >
              <Youtube size={18} color="#ef4444" />
              <Text className="text-white font-bold text-sm ml-2">Xem Trailer</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ━━━ SECTION 4: Synopsis ━━━ */}
        <View className="px-4 mt-6">
          <Text className="text-white text-lg font-bold mb-2">Nội dung phim</Text>
          <Text className="text-gray-400 leading-6 text-sm">
            {stripHtmlText || 'Đang cập nhật nội dung...'}
          </Text>
        </View>

        {/* ━━━ SECTION 5: Movie Metadata Grid ━━━ */}
        <View className="px-4 mt-6">
          <MovieMetadata movie={movie} />
        </View>

        {/* ━━━ SECTION 6: Episode List (giống Web — chỉ hiện khi phim bộ) ━━━ */}
        <View className="px-4 mt-2 pb-16">
          {episodesList.map((server, idx) => (
            <EpisodeList
              key={`server-${idx}`}
              episodes={server.server_data}
              movieSlug={slug as string}
              currentServer={server.server_name}
              episodeCurrent={movie.episode_current}
              episodeTotal={movie.episode_total}
            />
          ))}
        </View>

      </ScrollView>
    </View>
  );
}
