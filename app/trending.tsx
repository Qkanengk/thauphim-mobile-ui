import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getLatestMovies } from '../services/endpoints/movies.service';
import { MovieCard } from '../components/ui/MovieCard';
import { ListingSkeleton } from '../components/ui/LoadingSkeletons';
import { TouchableOpacity } from 'react-native';

export default function TrendingScreen() {
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ['trending'],
    queryFn: () => getLatestMovies(1),
  });

  const movies = data?.items || [];

  return (
    <SafeAreaView className="flex-1 bg-[#1b1b1b]" edges={['top']}>
      <View className="flex-row items-center px-4 py-3 gap-3">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-[#2a2a2a] rounded-full items-center justify-center">
          <Text className="text-white text-xl leading-5">‹</Text>
        </TouchableOpacity>
        <Text className="text-[#fec93d] text-xl font-bold" style={{ fontFamily: 'OrbitronBold' }}>
          PHIM MỚI
        </Text>
      </View>

      {isLoading ? (
          <ListingSkeleton />
      ) : (
        <FlatList
          data={movies}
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
        />
      )}
    </SafeAreaView>
  );
}
