import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { searchMovies } from '../services/endpoints/movies.service';
import { MovieCard } from '../components/ui/MovieCard';
import { ListingSkeleton } from '../components/ui/LoadingSkeletons';

export default function SearchScreen() {
  const { q } = useLocalSearchParams<{ q?: string }>();
  const router = useRouter();
  const [localQuery, setLocalQuery] = useState(q || '');

  const keyword = q || '';

  const { data: results, isLoading } = useQuery({
    queryKey: ['search', keyword],
    queryFn: () => searchMovies(keyword),
    enabled: keyword.length > 0,
  });

  const searchResults = results || [];

  const handleSearch = () => {
    if (localQuery.trim()) {
      router.setParams({ q: localQuery.trim() });
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#1b1b1b]" edges={['top']}>
      {/* Header with Back + Search */}
      <View className="flex-row items-center px-4 py-3 gap-3">
        <TouchableOpacity 
          onPress={() => router.back()} 
          className="w-10 h-10 bg-[#2a2a2a] rounded-full items-center justify-center"
        >
          <Text className="text-white text-xl leading-5">‹</Text>
        </TouchableOpacity>
        
        <View className="flex-1 flex-row items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden">
          <TextInput
            value={localQuery}
            onChangeText={setLocalQuery}
            placeholder="Tìm kiếm phim..."
            placeholderTextColor="#6b7280"
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            autoFocus={!keyword}
            className="flex-1 text-white text-sm py-2.5 px-4"
          />
          <TouchableOpacity onPress={handleSearch} className="px-4 py-2.5">
            <Text className="text-[#fec93d] font-bold text-sm">Tìm</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Kết quả */}
      {isLoading ? (
          <ListingSkeleton />
      ) : keyword && searchResults.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-6xl mb-4">🔍</Text>
          <Text className="text-white text-lg font-bold text-center mb-2">KHÔNG TÌM THẤY DỮ LIỆU</Text>
          <Text className="text-gray-400 text-center">
            Không có mục nào khớp với "{keyword}". Hãy thử dùng từ khóa khác.
          </Text>
        </View>
      ) : searchResults.length > 0 ? (
        <FlatList
          data={searchResults}
          keyExtractor={(item) => item._id}
          numColumns={3}
          contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 40 }}
          columnWrapperStyle={{ gap: 8, marginBottom: 12 }}
          renderItem={({ item }) => (
            <View style={{ flex: 1, maxWidth: '33%' }}>
              <MovieCard
                title={item.name}
                img={item.thumb_url}
                slug={item.slug}
                originName={item.origin_name}
                lang={item.lang}
                episode_current={item.episode_current}
                time={item.time}
              />
            </View>
          )}
          ListHeaderComponent={
            <Text className="text-white text-lg font-bold mb-4 mt-2">
              Kết quả cho: <Text className="text-[#fec93d]">{keyword}</Text>
            </Text>
          }
        />
      ) : (
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-gray-500 text-base text-center">Nhập tên phim bạn muốn tìm kiếm</Text>
        </View>
      )}
    </SafeAreaView>
  );
}
