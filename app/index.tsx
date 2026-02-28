import React, { memo, useCallback } from 'react';
import { ScrollView, StatusBar, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { Tv, Film, Clapperboard, Trophy, Star, TrendingUp, Play } from 'lucide-react-native';
import {
  getLatestMovies,
  getSeriesMovies,
  getSingleMovies,
  getMoviesByFilter,
  getMoviesByCountry,
} from '../services/endpoints/movies.service';
import { AppHeader } from '../components/layout/AppHeader';
import { AdsBanner } from '../components/layout/AdsBanner';
import { HeroBanner } from '../components/home/HeroBanner';
import { MovieSection } from '../components/home/MovieSection';
import { RankCard } from '../components/ui/RankCard';
import type { OphimMovieMeta } from '../types/movie.types';

const MemoRankCard = memo(RankCard);

export default function HomeScreen() {
  const router = useRouter();

  // ── Data Fetching (giống Web: Promise.all) ──
  const { data: latestData, isLoading: loadingLatest } = useQuery({
    queryKey: ['latestMovies'],
    queryFn: () => getLatestMovies(1),
  });

  const { data: seriesData, isLoading: loadingSeries } = useQuery({
    queryKey: ['seriesMovies'],
    queryFn: () => getSeriesMovies(1),
  });

  const { data: singleData, isLoading: loadingSingle } = useQuery({
    queryKey: ['singleMovies'],
    queryFn: () => getSingleMovies(1),
  });

  const { data: animeData, isLoading: loadingAnime } = useQuery({
    queryKey: ['animeMovies'],
    queryFn: () => getMoviesByFilter('hoat-hinh', 1),
  });

  const { data: krData, isLoading: loadingKr } = useQuery({
    queryKey: ['krMovies'],
    queryFn: () => getMoviesByCountry('han-quoc', 1),
  });

  const { data: cnData, isLoading: loadingCn } = useQuery({
    queryKey: ['cnMovies'],
    queryFn: () => getMoviesByCountry('trung-quoc', 1),
  });

  const { data: thData, isLoading: loadingTh } = useQuery({
    queryKey: ['thMovies'],
    queryFn: () => getMoviesByCountry('thai-lan', 1),
  });

  const latestMovies = latestData?.items || [];
  const seriesMovies = seriesData?.items || [];
  const singleMovies = singleData?.items || [];
  const animeMovies = animeData?.items || [];
  const krMovies = krData?.items || [];
  const cnMovies = cnData?.items || [];
  const thMovies = thData?.items || [];

  return (
    <SafeAreaView className="flex-1 bg-[#1b1b1b]" edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1b1b1b" />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
        {/* ━━━ HEADER ━━━ */}
        <AppHeader />

        {/* ━━━ 1. HERO CAROUSEL ━━━ */}
        <HeroBanner movies={latestMovies} />

        {/* ━━━ 2. PHIM MỚI CẬP NHẬT (horizontal scroll) ━━━ */}
        <MovieSection
          title="Phim Mới Cập Nhật"
          movies={latestMovies}
          loading={loadingLatest}
          type="vertical"
          onPressViewAll={() => router.push('/listing/phim-moi')}
        />

        {/* ━━━ 3. PHIM HÀN QUỐC (horizontal) ━━━ */}
        <MovieSection
          title="Phim Hàn Quốc"
          movies={krMovies}
          loading={loadingKr}
          type="horizontal"
          onPressViewAll={() => router.push('/listing/han-quoc')}
        />

        {/* ━━━ 4. PHIM TRUNG QUỐC (horizontal) ━━━ */}
        <MovieSection
          title="Phim Trung Quốc"
          movies={cnMovies}
          loading={loadingCn}
          type="horizontal"
          onPressViewAll={() => router.push('/listing/trung-quoc')}
        />

        {/* ━━━ 5. PHIM THÁI LAN (horizontal) ━━━ */}
        <MovieSection
          title="Phim Thái Lan"
          movies={thMovies}
          loading={loadingTh}
          type="horizontal"
          onPressViewAll={() => router.push('/listing/thai-lan')}
        />

        {/* ━━━ 6. PHIM BỘ MỚI NHẤT ━━━ */}
        <MovieSection
          title="Phim Bộ Mới Nhất"
          movies={seriesMovies}
          loading={loadingSeries}
          type="vertical"
          onPressViewAll={() => router.push('/listing/phim-bo')}
        />

        {/* ━━━ 7. PHIM LẺ ĐẶC SẮC ━━━ */}
        <MovieSection
          title="Phim Lẻ Đặc Sắc"
          movies={singleMovies}
          loading={loadingSingle}
          type="vertical"
          onPressViewAll={() => router.push('/listing/phim-le')}
        />

        {/* ━━━ 8. ANIME & HOẠT HÌNH ━━━ */}
        <MovieSection
          title="Anime & Hoạt Hình"
          movies={animeMovies}
          loading={loadingAnime}
          type="vertical"
          onPressViewAll={() => router.push('/listing/hoat-hinh')}
        />

        {/* ━━━ 9. BXH HÔM NAY (RankCard list) ━━━ */}
        <View className="mt-8 px-4">
          {/* Header */}
          <View className="flex-row items-center gap-3 border-b border-[#fec93d]/30 pb-3 mb-4">
            <Trophy size={22} color="#fec93d" />
            <Text className="text-white text-xl font-black uppercase tracking-wider" style={{ fontFamily: 'OrbitronBold' }}>
              BXH Hôm Nay
            </Text>
          </View>

          {latestMovies.slice(0, 8).map((movie, i) => (
            <MemoRankCard
              key={movie._id}
              rank={i + 1}
              title={movie.name}
              genre={`${movie.year} • ${movie.lang || 'HD'}`}
              rating={(movie.tmdb?.vote_average || 8.5).toFixed(1)}
              slug={movie.slug}
              image={movie.thumb_url}
            />
          ))}
        </View>

        {/* ━━━ 10. ADS BANNERS (giống Web AdsSidebar) ━━━ */}
        <AdsBanner />

        {/* ━━━ 10. FOOTER BANNER ━━━ */}
        <View className="mt-10 mx-4 p-6 bg-[#2a2a2a]/60 border border-[#fec93d]/20 rounded-xl items-center">
          <View className="flex-row items-center gap-2 mb-2">
            <Star size={20} color="#fec93d" fill="#fec93d" />
            <Text className="text-[#fec93d] text-lg font-black uppercase tracking-widest" style={{ fontFamily: 'OrbitronBold' }}>
              THAUPHIM VIP
            </Text>
          </View>
          <Text className="text-gray-400 text-sm text-center mb-4">
            Không quảng cáo, độ phân giải 4K sắc nét.
          </Text>
          <TouchableOpacity className="bg-[#fec93d] px-8 py-3 rounded-lg" activeOpacity={0.8}>
            <Text className="text-black font-bold text-sm uppercase tracking-wider">Nâng cấp ngay</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
