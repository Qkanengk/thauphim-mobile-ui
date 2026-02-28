import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { SlidersHorizontal } from 'lucide-react-native';

const CATEGORIES = [
  { value: '', label: 'Tất cả thể loại' },
  { value: 'hanh-dong', label: 'Hành Động' },
  { value: 'tinh-cam', label: 'Tình Cảm' },
  { value: 'hai-huoc', label: 'Hài Hước' },
  { value: 'kinh-di', label: 'Kinh Dị' },
  { value: 'tam-ly', label: 'Tâm Lý' },
  { value: 'vien-tuong', label: 'Viễn Tưởng' },
  { value: 'hoat-hinh', label: 'Hoạt Hình' },
];

const COUNTRIES = [
  { value: '', label: 'Tất cả quốc gia' },
  { value: 'han-quoc', label: 'Hàn Quốc' },
  { value: 'trung-quoc', label: 'Trung Quốc' },
  { value: 'au-my', label: 'Âu Mỹ' },
  { value: 'nhat-ban', label: 'Nhật Bản' },
  { value: 'thai-lan', label: 'Thái Lan' },
];

const YEARS = [
  { value: '', label: 'Tất cả năm' },
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
  { value: '2023', label: '2023' },
  { value: '2022', label: '2022' },
];

const TYPES = [
  { value: '', label: 'Tất cả định dạng' },
  { value: 'phim-bo', label: 'Phim Bộ' },
  { value: 'phim-le', label: 'Phim Lẻ' },
  { value: 'hoat-hinh', label: 'Hoạt Hình' },
  { value: 'tv-shows', label: 'TV Shows' },
];

interface FilterChipProps {
  label: string;
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (value: string) => void;
}

function FilterChip({ label, options, selected, onSelect }: FilterChipProps) {
  const [visible, setVisible] = useState(false);
  const selectedLabel = options.find(o => o.value === selected)?.label || label;

  return (
    <>
      <TouchableOpacity
        onPress={() => setVisible(true)}
        className={`px-3 py-2 rounded-lg border mr-2 mb-2 ${
          selected ? 'bg-[#fec93d]/10 border-[#fec93d]/30' : 'bg-[#2a2a2a] border-white/10'
        }`}
      >
        <Text className={`text-xs font-bold ${selected ? 'text-[#fec93d]' : 'text-gray-300'}`}>
          {selectedLabel} ▾
        </Text>
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="slide">
        <Pressable className="flex-1 bg-black/60" onPress={() => setVisible(false)}>
          <View className="flex-1 justify-end">
            <View className="bg-[#1b1b1b] rounded-t-2xl border-t border-white/10 max-h-[50%]">
              <View className="p-4 border-b border-white/10">
                <Text className="text-white font-bold text-base">{label}</Text>
              </View>
              <ScrollView className="p-4">
                {options.map((opt) => (
                  <TouchableOpacity
                    key={opt.value}
                    onPress={() => { onSelect(opt.value); setVisible(false); }}
                    className={`py-3 px-4 rounded-lg mb-1 ${
                      selected === opt.value ? 'bg-[#fec93d]/10' : ''
                    }`}
                  >
                    <Text className={`text-sm font-medium ${
                      selected === opt.value ? 'text-[#fec93d]' : 'text-gray-300'
                    }`}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

interface FilterBarProps {
  initialKeyword?: string;
}

export function FilterBar({ initialKeyword }: FilterBarProps) {
  const router = useRouter();
  const [category, setCategory] = useState('');
  const [country, setCountry] = useState('');
  const [year, setYear] = useState('');
  const [type, setType] = useState('');

  const handleFilter = () => {
    const params: string[] = [];
    if (initialKeyword) params.push(`q=${encodeURIComponent(initialKeyword)}`);
    if (category) params.push(`category=${category}`);
    if (country) params.push(`country=${country}`);
    if (year) params.push(`year=${year}`);
    if (type) params.push(`type=${type}`);
    
    router.push(`/search?${params.join('&')}`);
  };

  return (
    <View className="bg-[#2a2a2a]/40 border border-white/5 rounded-lg p-4 mb-4">
      <View className="flex-row items-center gap-2 mb-3">
        <View className="flex-row items-center gap-2">
          <SlidersHorizontal size={16} color="#fec93d" />
          <Text className="text-[#fec93d] font-bold text-sm uppercase tracking-wider">Lọc Phim</Text>
        </View>
      </View>

      <View className="flex-row flex-wrap">
        <FilterChip label="Thể loại" options={CATEGORIES} selected={category} onSelect={setCategory} />
        <FilterChip label="Quốc gia" options={COUNTRIES} selected={country} onSelect={setCountry} />
        <FilterChip label="Năm" options={YEARS} selected={year} onSelect={setYear} />
        <FilterChip label="Định dạng" options={TYPES} selected={type} onSelect={setType} />
      </View>

      <TouchableOpacity
        onPress={handleFilter}
        className="bg-[#fec93d] py-2.5 rounded-lg items-center mt-2"
        activeOpacity={0.8}
      >
        <Text className="text-black font-bold text-sm uppercase tracking-wider">Lọc</Text>
      </TouchableOpacity>
    </View>
  );
}
