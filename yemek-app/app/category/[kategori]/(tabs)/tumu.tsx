// app/category/[kategori]/(tabs)/tumu.tsx

import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TUM_TARIFLER } from '../../../../data/tarifler';

export default function TumuScreen() {
  const { kategori } = useLocalSearchParams();
  const router = useRouter();
  const kategoriAdi = Array.isArray(kategori) ? kategori[0] : kategori;

  // DÜZELTME: Sadece Kategoriye bakıyoruz, TÜR FİLTRESİ YOK (Hepsini getirir)
  const tarifler = TUM_TARIFLER.filter(tarif => 
    tarif.kategori_slug === kategoriAdi
  );

  const renderItem = ({ item }: { item: typeof TUM_TARIFLER[0] }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => router.push(`/recipe/${item.id}`)}
    >
      <Image source={{ uri: item.gorsel }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{item.isim}</Text>
        <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={14} color="#666" />
                <Text style={styles.metaText}>{item.hazırlık_süresi} dk</Text>
            </View>
            {/* Küçük bir ekleme: Türü de gösterelim ki karışmasın */}
            <View style={styles.badge}>
                <Text style={styles.badgeText}>
                    {item.tur === 'kahvalti' ? 'Kahvaltı' : item.tur === 'yemek' ? 'Yemek' : 'Tatlı'}
                </Text>
            </View>
        </View>
      </View>
      <View style={styles.arrowContainer}>
        <Ionicons name="chevron-forward" size={20} color="#ccc" />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {tarifler.length > 0 ? (
        <FlatList
          data={tarifler}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Bu kategoride henüz tarif eklenmemiş.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5DC' },
  listContent: { padding: 15 },
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: 'cover',
  },
  infoContainer: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 10
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  badge: {
    backgroundColor: '#FFEFD5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
  },
  badgeText: {
    fontSize: 10,
    color: '#FF6347',
    fontWeight: 'bold',
    textTransform: 'capitalize'
  },
  arrowContainer: {
    paddingRight: 15,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  }
});