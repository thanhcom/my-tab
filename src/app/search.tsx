import Ionicons from '@expo/vector-icons/Ionicons';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TAGS = ['UI Design', 'React Native', 'Expo Router', 'Mobile App', 'Tailwind'];

const CATEGORIES = [
  { id: '1', title: 'Khám phá', icon: 'compass', color: '#635BFF' },
  { id: '2', title: 'Xu hướng', icon: 'trending-up', color: '#EC4899' },
  { id: '3', title: 'Sự kiện', icon: 'calendar', color: '#10B981' },
  { id: '4', title: 'Cộng đồng', icon: 'people', color: '#F59E0B' },
];

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tìm kiếm</Text>
      </View>

      {/* Input Search */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color="#94A3B8" style={{ marginRight: 10 }} />
        <TextInput placeholder="Tìm ứng dụng, bài viết..." placeholderTextColor="#94A3B8" style={styles.input} />
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Quick Tags */}
        <Text style={styles.sectionTitle}>Từ khóa hot</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsContainer}>
          {TAGS.map((tag, index) => (
            <TouchableOpacity key={index} style={styles.tagChip}>
              <Text style={styles.tagText}>#{tag}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Categories Grid */}
        <Text style={styles.sectionTitle}>Danh mục nổi bật</Text>
        <View style={styles.grid}>
          {CATEGORIES.map((item) => (
            <TouchableOpacity key={item.id} style={styles.categoryCard}>
              <View style={[styles.iconCircle, { backgroundColor: item.color + '15' }]}>
                <Ionicons name={item.icon as any} size={24} color={item.color} />
              </View>
              <Text style={styles.categoryTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', paddingHorizontal: 20 },
  header: { marginTop: 10, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#0F172A' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, paddingLeft: 14, paddingRight: 6, paddingVertical: 6, elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  input: { flex: 1, fontSize: 15, color: '#0F172A' },
  filterBtn: { backgroundColor: '#635BFF', padding: 10, borderRadius: 12 },
  scrollContent: { paddingTop: 20, paddingBottom: 100 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#334155', marginBottom: 12, marginTop: 12 },
  tagsContainer: { flexDirection: 'row', marginBottom: 10 },
  tagChip: { backgroundColor: '#EEF2FF', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  tagText: { color: '#635BFF', fontSize: 13, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryCard: { width: '48%', backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, alignItems: 'center', marginBottom: 14, elevation: 2 },
  iconCircle: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  categoryTitle: { fontSize: 14, fontWeight: '600', color: '#1E293B' },
});