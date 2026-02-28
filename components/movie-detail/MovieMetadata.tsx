import React from 'react';
import { View, Text } from 'react-native';
import { Video, Clock, Calendar, Eye, Languages, Star, Film, Tv } from 'lucide-react-native';
import type { OphimMovie } from '../../types/movie.types';

export function MovieMetadata({ movie }: { movie: OphimMovie }) {
  const director = movie.director?.length > 0 && movie.director[0] !== "" ? movie.director.join(', ') : 'Đang cập nhật';
  const actors = movie.actor?.length > 0 && movie.actor[0] !== "" ? movie.actor.join(', ') : 'Đang cập nhật';
  const genres = movie.category?.map(c => c.name).join(' • ') || 'Đang cập nhật';
  const country = movie.country?.map(c => c.name).join(', ') || 'Đang cập nhật';
  const tmdbRating = movie.tmdb?.vote_average ? movie.tmdb.vote_average.toFixed(1) : 'N/A';
  const viewCount = movie.view ? movie.view.toLocaleString('vi-VN') : '0';

  return (
    <View className="mb-6 mt-2">
      {/* Lưới Meta Cơ Bản (Đạo diễn, Thời lượng, Năm Phát Hành, Lượt Xem...) */}
      <View className="flex-row flex-wrap justify-between bg-[#2a2a2a]/40 p-4 rounded-lg border border-white/5 mb-4">
        <View className="w-[48%] mb-4 flex-row items-center gap-2">
           <Video size={16} color="#fec93d" />
           <View className="flex-1">
             <Text className="text-gray-400 text-[10px] font-bold uppercase">Đạo diễn</Text>
             <Text className="text-white text-xs font-medium" numberOfLines={1}>{director}</Text>
           </View>
        </View>

        <View className="w-[48%] mb-4 flex-row items-center gap-2">
           <Clock size={16} color="#fec93d" />
           <View className="flex-1">
             <Text className="text-gray-400 text-[10px] font-bold uppercase">Thời lượng</Text>
             <Text className="text-white text-xs font-medium">{movie.time || 'N/A'}</Text>
           </View>
        </View>

        <View className="w-[48%] mb-4 flex-row items-center gap-2">
           <Calendar size={16} color="#fec93d" />
           <View className="flex-1">
             <Text className="text-gray-400 text-[10px] font-bold uppercase">Phát hành</Text>
             <Text className="text-white text-xs font-medium">{movie.year || 'N/A'}</Text>
           </View>
        </View>

        <View className="w-[48%] mb-4 flex-row items-center gap-2">
           <Languages size={16} color="#fec93d" />
           <View className="flex-1">
             <Text className="text-gray-400 text-[10px] font-bold uppercase">Ngôn ngữ</Text>
             <Text className="text-white text-xs font-medium">{movie.lang || 'N/A'}</Text>
           </View>
        </View>

        <View className="w-[48%] flex-row items-center gap-2">
           <Eye size={16} color="#fec93d" />
           <View className="flex-1">
             <Text className="text-gray-400 text-[10px] font-bold uppercase">Lượt xem</Text>
             <Text className="text-white text-xs font-medium">{viewCount}</Text>
           </View>
        </View>

        <View className="w-[48%] flex-row items-center gap-2">
           {movie.type === 'series' ? <Tv size={16} color="#fec93d" /> : <Film size={16} color="#fec93d" />}
           <View className="flex-1">
             <Text className="text-gray-400 text-[10px] font-bold uppercase">Định dạng</Text>
             <Text className="text-white text-xs font-medium">
               {movie.type === 'series' ? 'Phim Bộ' : 'Phim Lẻ'} {movie.chieurap ? '(Rạp)' : ''}
             </Text>
           </View>
        </View>
      </View>

      {/* Box Thông tin thêm (Tags, Đánh giá, Diễn viên) */}
      <View className="bg-[#2a2a2a]/20 p-4 rounded-lg border border-white/5">
         
         <View className="flex-row items-center justify-between mb-4">
            <View>
               <Text className="text-gray-400 text-[10px] font-bold uppercase mb-1">Thể loại</Text>
               <Text className="text-[#fec93d] text-xs font-medium">{genres}</Text>
            </View>
         </View>

         <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
               <Text className="text-gray-400 text-[10px] font-bold uppercase mb-1">Quốc gia</Text>
               <Text className="text-white text-xs font-medium">{country}</Text>
            </View>
            <View className="items-end">
               <Text className="text-gray-400 text-[10px] font-bold uppercase mb-1">Đánh giá TMDB</Text>
               <View className="flex-row items-center gap-1">
                  <Star size={14} color="#fec93d" fill="#fec93d" />
                  <Text className="text-white font-bold">{tmdbRating}</Text>
                  <Text className="text-gray-500 text-xs">/ 10</Text>
               </View>
            </View>
         </View>

         {/* Diễn viên */}
         <View className="border-t border-white/10 pt-3">
             <Text className="text-gray-400 text-[10px] font-bold uppercase mb-1">Diễn viên</Text>
             <Text className="text-gray-300 text-xs leading-5">
               {actors}
             </Text>
         </View>
      </View>

    </View>
  );
}
