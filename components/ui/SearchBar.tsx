import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';

interface SearchBarProps {
  placeholder?: string;
  autoFocus?: boolean;
}

export function SearchBar({ placeholder = 'Tìm kiếm phim...', autoFocus = false }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <View className="flex-row items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden">
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={placeholder}
        placeholderTextColor="#6b7280"
        autoFocus={autoFocus}
        onSubmitEditing={handleSearch}
        returnKeyType="search"
        className="flex-1 text-white text-sm py-2.5 px-4"
      />
      <TouchableOpacity onPress={handleSearch} className="px-4 py-2.5" activeOpacity={0.7}>
        <Text className="text-gray-400 text-lg">🔍</Text>
      </TouchableOpacity>
    </View>
  );
}
