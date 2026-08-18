import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type CustomTabBarProps = Parameters<NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>>[0];

// 🎨 BẢNG MÀU CHO LIGHT VÀ DARK MODE
const PALETTE = {
  light: {
    barBackground: '#635BFF',     // Tím đậm nổi bật cho Light Mode
    textActive: '#FFFFFF',
    textInactive: 'rgba(255, 255, 255, 0.6)',
    circleBg: '#FFFFFF',
    circleIcon: '#635BFF',
    shadow: '#635BFF',
  },
  dark: {
    barBackground: '#1E293B',     // Xám đen Slate hiện đại cho Dark Mode
    textActive: '#38BDF8',        // Xanh Xanh Sky bừng sáng
    textInactive: 'rgba(148, 163, 184, 0.6)',
    circleBg: '#38BDF8',
    circleIcon: '#0F172A',
    shadow: '#000000',
  },
};

const ALLOWED_TABS = ['profile', 'search', 'favorite'];

export function CustomTabBar({ state, descriptors, navigation }: CustomTabBarProps) {
  const insets = useSafeAreaInsets();
  
  // 1. Lấy chế độ giao diện hệ thống (light hoặc dark)
  const systemColorScheme = useColorScheme();
  const theme = systemColorScheme === 'dark' ? PALETTE.dark : PALETTE.light;

  const visibleRoutes = state.routes.filter((route) => ALLOWED_TABS.includes(route.name));

  return (
    <View style={[styles.container, { bottom: Math.max(insets.bottom + 12, 28) }]}>
      <View style={[
        styles.bar, 
        { 
          backgroundColor: theme.barBackground,
          shadowColor: theme.shadow 
        }
      ]}>
        {visibleRoutes.map((route) => {
          const { options } = descriptors[route.key];
          const isFocused = state.routes[state.index].key === route.key;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let iconName: keyof typeof Ionicons.glyphMap = 'person-outline';
          if (route.name === 'profile') iconName = isFocused ? 'person' : 'person-outline';
          if (route.name === 'search') iconName = isFocused ? 'search' : 'search-outline';
          if (route.name === 'favorite') iconName = isFocused ? 'heart' : 'heart-outline';

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.8}
              style={styles.tabItem}
            >
              {/* Nút Search đổi màu linh hoạt */}
              {isFocused && route.name === 'search' ? (
                <View style={[styles.activeSearchCircle, { backgroundColor: theme.circleBg }]}>
                  <Ionicons name="search" size={20} color={theme.circleIcon} />
                </View>
              ) : (
                <Ionicons
                  name={iconName}
                  size={22}
                  color={isFocused ? theme.textActive : theme.textInactive}
                />
              )}

              <Text
                style={[
                  styles.label,
                  { color: isFocused ? theme.textActive : theme.textInactive },
                  isFocused && styles.activeLabel,
                ]}
              >
                {options.title ?? route.name}
              </Text>

              {/* Vạch chỉ báo đổi màu theo theme */}
              {isFocused && (
                <View style={[styles.activeIndicator, { backgroundColor: theme.textActive }]} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  bar: {
    flexDirection: 'row',
    borderRadius: 35,
    height: 64,
    width: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 12,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  label: {
    fontSize: 11,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  activeLabel: {
    fontWeight: '600',
  },
  activeSearchCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIndicator: {
    width: 14,
    height: 3,
    borderRadius: 2,
    marginTop: 3,
  },
});