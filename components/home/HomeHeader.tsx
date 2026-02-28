import { View, Text } from 'react-native';

export function HomeHeader() {
  return (
    <View className="flex-row items-center justify-between px-4 py-3">
      <Text className="text-[#fec93d] text-2xl" style={{ fontFamily: 'OrbitronBold' }}>
        THAUPHIM
      </Text>
      <View className="w-8 h-8 rounded-full bg-[#2a2a2a] items-center justify-center">
         <Text className="text-white">🔍</Text>
      </View>
    </View>
  );
}
