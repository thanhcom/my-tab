import Ionicons from '@expo/vector-icons/Ionicons';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FAVORITES = [
  { id: '1', title: 'Thiết kế giao diện Mobile App với React Native', category: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=400' },
  { id: '2', title: 'Tối ưu hiệu năng Expo Router 2026', category: 'Development', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400' },
  { id: '3', title: 'Bộ sưu tập Color Palette tông Tím quyến rũ', category: 'Inspiration', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=400' },
];

export default function FavoriteScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mục yêu thích</Text>
        <Text style={styles.subtitle}>{FAVORITES.length} mục đã lưu</Text>
      </View>

      <FlatList
        data={FAVORITES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
              <View style={styles.cardFooter}>
                <TouchableOpacity style={styles.readBtn}>
                  <Text style={styles.readText}>Xem chi tiết</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Ionicons name="heart" size={22} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', paddingHorizontal: 20 },
  header: { marginTop: 10, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#0F172A' },
  subtitle: { fontSize: 13, color: '#64748B', marginTop: 2 },
  listContent: { paddingBottom: 100 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, overflow: 'hidden', marginBottom: 16, elevation: 3, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10 },
  cardImage: { width: '100%', height: 140 },
  cardContent: { padding: 16 },
  category: { fontSize: 12, fontWeight: '600', color: '#635BFF', marginBottom: 4 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A', lineHeight: 20 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  readBtn: { backgroundColor: '#F1F5F9', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10 },
  readText: { fontSize: 12, fontWeight: '600', color: '#475569' },
});