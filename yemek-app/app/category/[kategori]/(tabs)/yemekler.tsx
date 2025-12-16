// app/category/[kategori]/(tabs)/yemekler.tsx

import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TUM_TARIFLER } from '../../../../data/tarifler';

export default function YemeklerScreen() {
  const { kategori } = useLocalSearchParams();
  const router = useRouter();
  
  // URL parametresini düzeltiyoruz
  const kategoriAdi = Array.isArray(kategori) ? kategori[0] : kategori;

  // FİLTRELEME: Kategori + Sadece 'yemek' türü
  const yemekTarifleri = TUM_TARIFLER.filter(tarif => 
    tarif.kategori_slug === kategoriAdi && tarif.tur === 'yemek'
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
            <View style={styles.metaItem}>
                <Ionicons name="people-outline" size={14} color="#666" />
                <Text style={styles.metaText}>{item.porsiyon} Kişilik</Text>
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
      {yemekTarifleri.length > 0 ? (
        <FlatList
          data={yemekTarifleri}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Bu kategoride henüz ana yemek tarifi yok.</Text>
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
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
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