import React, { memo, useCallback } from 'react';
import { View, FlatList, Animated, Text } from 'react-native';
import { SectionHeader } from './SectionHeader';
import { HorizontalMovieCard } from '../ui/HorizontalMovieCard';
import { MovieCard } from '../ui/MovieCard';
import { OphimMovieMeta } from '../../types/movie.types';
import { ReactNode } from 'react';

interface MovieSectionProps {
  title: string | ReactNode;
  movies: OphimMovieMeta[];
  loading?: boolean;
  type?: 'vertical' | 'horizontal';
  onPressViewAll?: () => void;
}

// Memo-ized card renderers to avoid re-renders
const MemoMovieCard = memo(MovieCard);
const MemoHorizontalCard = memo(HorizontalMovieCard);

export function MovieSection({ title, movies, loading, type = 'vertical', onPressViewAll }: MovieSectionProps) {
  const displayMovies = movies.slice(0, 10);

  const renderVerticalItem = useCallback(({ item }: { item: OphimMovieMeta }) => (
    <MemoMovieCard
      title={item.name}
      slug={item.slug}
      img={item.poster_url || item.thumb_url}
      originName={item.origin_name}
      year={item.year}
      lang={item.lang}
      episode_current={item.episode_current}
      time={item.time}
    />
  ), []);

  const renderHorizontalItem = useCallback(({ item }: { item: OphimMovieMeta }) => (
    <MemoHorizontalCard
      title={item.name}
      slug={item.slug}
      img={item.thumb_url}
      lang={item.lang}
      episode_current={item.episode_current}
      time={item.time}
    />
  ), []);

  const keyExtractor = useCallback((item: OphimMovieMeta, idx: number) => `${item.slug}-${idx}`, []);

  return (
    <View className="mt-6 px-4">
      <SectionHeader 
        title={title} 
        onPressRight={onPressViewAll} 
        rightContent={onPressViewAll ? (
          <Text className="text-[#fec93d] text-xs font-bold uppercase tracking-wider">Xem tất cả ›</Text>
        ) : undefined}
      />
      
      {loading ? (
        <View className="flex-row gap-3 my-2">
          {[1, 2, 3, 4].map((i) => (
            <View key={i} className="w-32">
              <View className="w-32 h-48 rounded-md bg-[#2a2a2a] opacity-40" />
              <View className="w-24 h-3 rounded bg-[#2a2a2a] mt-2 opacity-40" />
              <View className="w-16 h-2.5 rounded bg-[#2a2a2a] mt-1 opacity-40" />
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          data={displayMovies}
          keyExtractor={keyExtractor}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={type === 'vertical' ? renderVerticalItem : renderHorizontalItem}
          initialNumToRender={4}
          maxToRenderPerBatch={3}
          windowSize={5}
          removeClippedSubviews
          contentContainerStyle={{ paddingRight: 16 }}
          className="pb-4 -mx-4 px-4"
        />
      )}
    </View>
  );
}
