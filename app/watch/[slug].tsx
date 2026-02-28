import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, Dimensions, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ThumbsUp, Plus, Share2, FileText, Radio } from 'lucide-react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import { getMovieDetails } from '../../services/endpoints/movies.service';
import { EpisodeList } from '../../components/movie-detail/EpisodeList';
import { Badge } from '../../components/ui/Badge';
import { buildPlayerHtml } from '../../utils/playerHtml';
import { WebView } from 'react-native-webview';
import { DetailSkeleton } from '../../components/ui/LoadingSkeletons';

const screenDimensions = Dimensions.get('window');

export default function WatchScreen() {
  const { slug, tap, server } = useLocalSearchParams<{ slug: string; tap?: string; server?: string }>();
  const router = useRouter();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const webViewRef = useRef<WebView>(null);

  // Reset orientation to portrait when leaving screen
  useEffect(() => {
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => {});
    };
  }, []);

  // Handle fullscreen messages from WebView player
  const handleWebViewMessage = useCallback((event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'fullscreen') {
        setIsFullscreen(data.value);
        if (data.value) {
          ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
          StatusBar.setHidden(true, 'fade');
        } else {
          ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => {});
          StatusBar.setHidden(false, 'fade');
        }
      }
    } catch {}
  }, []);

  const { data: movieData, isLoading } = useQuery({
    queryKey: ['movie', slug],
    queryFn: () => getMovieDetails(slug),
    enabled: !!slug,
  });

  const movie = movieData?.movie;
  const episodes = movieData?.episodes || [];

  // Find active server
  const activeServerName = server || episodes[0]?.server_name || '';
  const currentServer = episodes.find(s => s.server_name === activeServerName) || episodes[0];

  // Find active episode
  const episodeSlug = tap || currentServer?.server_data[0]?.slug || '';
  const currentEpisode = currentServer?.server_data?.find(e => e.slug === episodeSlug) || currentServer?.server_data?.[0];

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-[#1b1b1b] items-center justify-center">
        <DetailSkeleton />
      </SafeAreaView>
    );
  }

  if (!movie || !currentEpisode) {
    return (
      <SafeAreaView className="flex-1 bg-[#1b1b1b] items-center justify-center">
        <Text className="text-white text-lg">Không tìm thấy nguồn phim!</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-[#2a2a2a] px-6 py-2 rounded">
          <Text className="text-white">Quay lại</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Build video HTML using custom player
  const episodeName = currentEpisode.name;
  const videoHtml = buildPlayerHtml(
    currentEpisode.link_m3u8 || '',
    currentEpisode.link_embed || '',
    `${movie.name} - Tập ${episodeName}`
  );

  const stripHtmlText = movie.content?.replace(/<[^>]+>/g, '').trim() || '';
  const genres = movie.category?.map((c: any) => c.name).join(', ') || '';
  const country = movie.country?.map((c: any) => c.name).join(', ') || '';

  const handleShare = async () => {
    try {
      await Share.share({ message: `${movie.name} - Tập ${episodeName} | ThauPhim` });
    } catch {}
  };

  return (
    <View className="flex-1 bg-[#1b1b1b]">
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* ━━━ SECTION 1: Video Player (giống Web VideoPlayer) ━━━ */}
      {!isFullscreen && <SafeAreaView edges={['top']} className="bg-black" />}
      <View style={{
        width: isFullscreen ? Dimensions.get('screen').width : screenDimensions.width,
        height: isFullscreen ? Dimensions.get('screen').height : screenDimensions.width * 9 / 16,
        backgroundColor: '#000',
        position: isFullscreen ? 'absolute' : 'relative',
        top: 0, left: 0, zIndex: isFullscreen ? 100 : 1,
      }}>
          {videoHtml ? (
            <WebView
              ref={webViewRef}
              source={{ html: videoHtml }}
              style={{ flex: 1, backgroundColor: '#000' }}
              allowsFullscreenVideo
              mediaPlaybackRequiresUserAction={false}
              javaScriptEnabled
              domStorageEnabled
              allowsInlineMediaPlayback
              onMessage={handleWebViewMessage}
            />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Text className="text-gray-400 text-sm">Không tìm thấy nguồn phát. Thử server khác.</Text>
            </View>
          )}

          {/* Back button overlay on player */}
          {!isFullscreen && (
            <TouchableOpacity
              onPress={() => router.back()}
              className="absolute top-3 left-3 w-9 h-9 bg-black/60 border border-white/20 rounded-full items-center justify-center z-30"
            >
              <ChevronLeft size={20} color="white" />
            </TouchableOpacity>
          )}
        </View>

      {/* ━━━ Content below player ━━━ */}
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 50 }} showsVerticalScrollIndicator={false}>

        {/* ━━━ SECTION 2: Video Info Header (giống Web) ━━━ */}
        <View className="px-4 pt-4 pb-3 border-b border-white/10">
          {/* Badges */}
          <View className="flex-row items-center gap-2 mb-2">
            <Badge type="upcoming">MỚI</Badge>
            {movie.quality && <Badge type="quality">{movie.quality}</Badge>}
            {movie.lang && (
              <Badge type={movie.lang.toLowerCase().includes('thuyết minh') || movie.lang.toLowerCase().includes('lồng tiếng') ? 'dub' : 'sub'}>
                {movie.lang}
              </Badge>
            )}
          </View>

          {/* Title */}
          <Text className="text-white text-2xl font-black uppercase tracking-tight" style={{ fontFamily: 'OrbitronBold' }}>
            {movie.name}
          </Text>
          <Text className="text-gray-400 text-base mt-1">
            {movie.origin_name} — <Text className="text-white font-medium">Tập {episodeName}</Text>
          </Text>

          {/* Action buttons (giống Web: Thích, Lưu, Chia sẻ) */}
          <View className="flex-row gap-2 mt-4">
            <TouchableOpacity className="flex-1 bg-[#2a2a2a] border border-white/10 py-2.5 rounded-lg flex-row items-center justify-center gap-2" activeOpacity={0.7}>
              <ThumbsUp size={16} color="#fec93d" />
              <Text className="text-white text-xs font-bold">Thích</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-[#2a2a2a] border border-white/10 py-2.5 rounded-lg flex-row items-center justify-center gap-2" activeOpacity={0.7}>
              <Plus size={16} color="#fec93d" />
              <Text className="text-white text-xs font-bold">Lưu lại</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-[#2a2a2a] border border-white/10 py-2.5 rounded-lg flex-row items-center justify-center gap-2" activeOpacity={0.7} onPress={handleShare}>
              <Share2 size={16} color="#fec93d" />
              <Text className="text-white text-xs font-bold">Chia sẻ</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ━━━ SECTION 3: Server Selector (giống Web ServerSelector component) ━━━ */}
        {episodes.length > 0 && (
          <View className="mx-4 mt-4 bg-[#2a2a2a]/40 border border-white/5 rounded-lg overflow-hidden">
            {/* Header */}
            <View className="flex-row items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
              <Radio size={16} color="#fec93d" />
              <Text className="text-white text-sm uppercase tracking-widest font-bold">Nguồn phát (Servers)</Text>
            </View>
            {/* Server pills */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 12 }}>
              {episodes.map((srv, idx) => {
                const isActive = srv.server_name === activeServerName;
                return (
                  <TouchableOpacity
                    key={srv.server_name}
                    onPress={() => {
                      const firstEp = srv.server_data[0]?.slug;
                      if (firstEp) router.setParams({ server: srv.server_name, tap: firstEp });
                    }}
                    className={`px-4 py-2.5 rounded-lg border ${
                      isActive
                        ? 'bg-[#fec93d] border-[#fec93d]'
                        : 'bg-[#1b1b1b] border-white/10'
                    }`}
                    style={{ marginRight: idx < episodes.length - 1 ? 8 : 0 }}
                    activeOpacity={0.7}
                  >
                    <Text className={`text-sm font-bold ${isActive ? 'text-black' : 'text-gray-400'}`}>
                      {srv.server_name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

        {/* ━━━ SECTION 4: Episode List (giống Web EpisodeList) ━━━ */}
        <View className="px-4 mt-4">
          <EpisodeList
            episodes={currentServer?.server_data || []}
            movieSlug={slug as string}
            currentServer={activeServerName}
            episodeCurrent={movie.episode_current}
            episodeTotal={movie.episode_total}
            activeEpisodeSlug={episodeSlug}
          />
        </View>

        {/* ━━━ SECTION 5: Synopsis Panel (giống Web — với FileText icon header) ━━━ */}
        <View className="mx-4 mt-4 bg-[#2a2a2a]/40 border border-white/5 rounded-lg overflow-hidden">
          {/* Panel Header */}
          <View className="flex-row items-center gap-3 p-4 border-b border-white/5 bg-white/5">
            <FileText size={18} color="#fec93d" />
            <Text className="text-white text-sm uppercase tracking-widest font-bold">Nội dung phim</Text>
          </View>

          {/* Panel Body */}
          <View className="p-4">
            <Text className="text-gray-300 leading-6 text-sm">
              {stripHtmlText || 'Đang cập nhật nội dung...'}
            </Text>

            {/* Meta info row (giống Web) */}
            <View className="flex-row flex-wrap gap-x-8 gap-y-3 mt-5 pt-4 border-t border-white/10">
              <View>
                <Text className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Thể loại</Text>
                <Text className="text-gray-200 text-sm font-medium">{genres}</Text>
              </View>
              <View>
                <Text className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Quốc gia</Text>
                <Text className="text-gray-200 text-sm font-medium">{country}</Text>
              </View>
              <View>
                <Text className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Năm SX</Text>
                <Text className="text-gray-200 text-sm font-medium">{movie.year}</Text>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}
