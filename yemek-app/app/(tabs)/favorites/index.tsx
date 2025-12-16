// app/(tabs)/favorites/index.tsx - FAVORİLER EKRANI

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
// KRİTİK KONTROL: Göreceli yol (İki klasör yukarı çık: /app/(tabs)/favorites -> /app/context)
import { useFavorites } from '../../context/FavoritesContext'; 
// Veri dosyanız app klasörünün hemen yanındaysa Path Alias (@/) kullanın.
import { TUM_TARIFLER } from '@/data/tarifler'; 

const FavoritesScreen: React.FC = () => {
    // FavoritesProvider, app/_layout.tsx dosyasında tüm uygulamayı sarmalamalıdır!
    const { favoriteIds, toggleFavorite } = useFavorites(); 
    const router = useRouter();

    // Sadece favori olan tarifleri filtrele
    const favoriteRecipes = TUM_TARIFLER.filter(tarif => favoriteIds.includes(tarif.id));

    const renderItem = ({ item }: { item: typeof TUM_TARIFLER[0] }) => (
        <TouchableOpacity
            style={styles.recipeCard}
            // Tarif detay sayfasına yönlendirme (URL yapınıza göre /recipe/123)
            onPress={() => router.push(`/recipe/${item.id}`)} 
        >
            <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.isim}</Text>
                <Text style={styles.cardSubtitle}>
                    {item.hazırlık_süresi} dk | {item.porsiyon} Porsiyon
                </Text>
            </View>
            
            <TouchableOpacity 
                onPress={() => toggleFavorite(item.id)} 
                style={styles.removeButton}
            >
                {/* Kalp simgesi burada dislike olarak ayarlandı, çünkü favorilerden çıkarma işlemi yapılıyor */}
                <Ionicons name="heart-dislike" size={24} color="#FF6347" /> 
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen 
                options={{ 
                    headerTitle: 'Favori Tariflerim', 
                    headerShown: true,
                    headerStyle: { backgroundColor: '#FF6347' },
                    headerTintColor: '#fff',
                }} 
            />
            
            <View style={styles.container}>
                {favoriteRecipes.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="heart-outline" size={60} color="#ccc" />
                        <Text style={styles.emptyText}>Henüz favori tarifiniz yok.</Text>
                        <Text style={styles.emptySubText}>Beğendiğiniz tarifleri kalp simgesine dokunarak ekleyin!</Text>
                    </View>
                ) : (
                    <FlatList
                        data={favoriteRecipes}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderItem}
                        contentContainerStyle={styles.listContent}
                    />
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F5F5DC' },
    container: { flex: 1, padding: 15 },
    listContent: { paddingBottom: 20 },
    
    // Kart Stilleri
    recipeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    cardSubtitle: {
        fontSize: 13,
        color: '#666',
        marginTop: 4,
    },
    removeButton: {
        marginLeft: 15,
        padding: 5,
    },

    // Boş Ekran Stilleri
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#666',
        marginTop: 20,
    },
    emptySubText: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
        marginTop: 5,
        paddingHorizontal: 40,
    }
});

export default FavoritesScreen;