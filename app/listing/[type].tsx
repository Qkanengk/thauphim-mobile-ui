import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react-native';
import { getMoviesByFilter, getMoviesByCountry } from '../../services/endpoints/movies.service';
import { MovieCard } from '../../components/ui/MovieCard';
import { AppHeader } from '../../components/layout/AppHeader';
import { ListingSkeleton } from '../../components/ui/LoadingSkeletons';
import type { OphimMovieMeta } from '../../types/movie.types';

// Map display titles
const TITLE_MAP: Record<string, string> = {
  'phim-moi': 'Phim Mới Cập Nhật',
  'phim-bo': 'Phim Bộ Mới Nhất',
  'phim-le': 'Phim Lẻ Đặc Sắc',
  'hoat-hinh': 'Anime & Hoạt Hình',
  'han-quoc': 'Phim Hàn Quốc',
  'trung-quoc': 'Phim Trung Quốc',
  'thai-lan': 'Phim Thái Lan',
};

// Country slugs that use /quoc-gia/ endpoint
const COUNTRY_SLUGS = ['han-quoc', 'trung-quoc', 'thai-lan', 'nhat-ban', 'au-my', 'viet-nam'];

export default function ListingScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const router = useRouter();
  const [page, setPage] = useState(1);

  const isCountry = COUNTRY_SLUGS.includes(type);
  const title = TITLE_MAP[type] || type;

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['listing', type, page],
    queryFn: () => isCountry ? getMoviesByCountry(type, page) : getMoviesByFilter(type, page),
    enabled: !!type,
  });

  const movies = data?.items || [];
  const totalPages = data?.totalPages || 1;
  const currentPage = data?.currentPage || page;

  const goToPage = (p: number) => {
    if (p >= 1 && p <= totalPages && p !== page) {
      setPage(p);
    }
  };

  // Generate page numbers to show
  const getPageNumbers = (): number[] => {
    const pages: number[] = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  const renderMovie = ({ item }: { item: OphimMovieMeta }) => (
    <View className="w-1/3 px-1.5 mb-3">
      <MovieCard
        title={item.name}
        slug={item.slug}
        img={item.thumb_url}
        lang={item.lang}
        episode_current={item.episode_current}
        year={item.year}
      />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#1b1b1b]">
      {/* Header with back */}
      <View className="flex-row items-center px-4 py-3 border-b border-white/5">
        <TouchableOpacity onPress={() => router.back()} className="mr-3" activeOpacity={0.7}>
          <ChevronLeft size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-bold flex-1" numberOfLines={1}>
          {title}
        </Text>
        {isFetching && <ActivityIndicator size="small" color="#fec93d" />}
      </View>

      {isLoading ? (
        <ListingSkeleton />
      ) : (
        <FlatList
          data={movies}
          renderItem={renderMovie}
          keyExtractor={(item) => item._id || item.slug}
          numColumns={3}
          contentContainerStyle={{ padding: 8, paddingBottom: 80 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="items-center justify-center py-20">
              <Text className="text-gray-400">Không tìm thấy phim nào.</Text>
            </View>
          }
          ListFooterComponent={
            totalPages > 1 ? (
              <View className="mt-6 mb-4">
                {/* Pagination */}
                <View className="flex-row items-center justify-center gap-1.5">
                  {/* First page */}
                  <TouchableOpacity
                    onPress={() => goToPage(1)}
                    disabled={currentPage === 1}
                    className={`w-9 h-9 rounded-lg items-center justify-center ${
                      currentPage === 1 ? 'bg-[#2a2a2a]/50' : 'bg-[#2a2a2a] border border-white/10'
                    }`}
                    activeOpacity={0.7}
                  >
                    <ChevronsLeft size={16} color={currentPage === 1 ? '#555' : '#fec93d'} />
                  </TouchableOpacity>

                  {/* Prev */}
                  <TouchableOpacity
                    onPress={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`w-9 h-9 rounded-lg items-center justify-center ${
                      currentPage === 1 ? 'bg-[#2a2a2a]/50' : 'bg-[#2a2a2a] border border-white/10'
                    }`}
                    activeOpacity={0.7}
                  >
                    <ChevronLeft size={16} color={currentPage === 1 ? '#555' : 'white'} />
                  </TouchableOpacity>

                  {/* Page numbers */}
                  {getPageNumbers().map((p) => (
                    <TouchableOpacity
                      key={p}
                      onPress={() => goToPage(p)}
                      className={`w-9 h-9 rounded-lg items-center justify-center ${
                        p === currentPage
                          ? 'bg-[#fec93d]'
                          : 'bg-[#2a2a2a] border border-white/10'
                      }`}
                      activeOpacity={0.7}
                    >
                      <Text className={`text-sm font-bold ${p === currentPage ? 'text-black' : 'text-white'}`}>
                        {p}
                      </Text>
                    </TouchableOpacity>
                  ))}

                  {/* Next */}
                  <TouchableOpacity
                    onPress={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`w-9 h-9 rounded-lg items-center justify-center ${
                      currentPage === totalPages ? 'bg-[#2a2a2a]/50' : 'bg-[#2a2a2a] border border-white/10'
                    }`}
                    activeOpacity={0.7}
                  >
                    <ChevronRight size={16} color={currentPage === totalPages ? '#555' : 'white'} />
                  </TouchableOpacity>

                  {/* Last page */}
                  <TouchableOpacity
                    onPress={() => goToPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className={`w-9 h-9 rounded-lg items-center justify-center ${
                      currentPage === totalPages ? 'bg-[#2a2a2a]/50' : 'bg-[#2a2a2a] border border-white/10'
                    }`}
                    activeOpacity={0.7}
                  >
                    <ChevronsRight size={16} color={currentPage === totalPages ? '#555' : '#fec93d'} />
                  </TouchableOpacity>
                </View>

                {/* Page info */}
                <Text className="text-gray-500 text-xs text-center mt-3">
                  Trang {currentPage} / {totalPages}
                </Text>
              </View>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}
