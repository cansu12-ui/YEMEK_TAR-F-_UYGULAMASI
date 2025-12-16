// app/recipe/[id].tsx - TARİF DETAY SAYFASI

import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TUM_TARIFLER } from '../../data/tarifler'; // Yolu düzeltin!
import { useFavorites } from '../context/FavoritesContext'; // Yolu düzeltin!

const { height } = Dimensions.get('window');

export default function RecipeDetailScreen() {
    const { id } = useLocalSearchParams();
    const recipeId = typeof id === 'string' ? parseInt(id, 10) : undefined;
    
    // Favoriler Context'ini kullan
    const { favoriteIds, toggleFavorite } = useFavorites();
    const isFavorite = favoriteIds.includes(recipeId || 0);

    // Tarifi bul
    const recipe = TUM_TARIFLER.find(t => t.id === recipeId);

    // Başlık ve Favori Butonunu ayarlama
    useLayoutEffect(() => {
        if (!recipe) return;

        // Header'daki dinamik başlığı ve favori butonunu ayarlar
        Stack.setOptions({
            headerTitle: recipe.isim,
            headerRight: () => (
                <TouchableOpacity onPress={() => recipeId && toggleFavorite(recipeId)}>
                    <Ionicons 
                        name={isFavorite ? 'heart' : 'heart-outline'} 
                        size={26} 
                        color="white" 
                        style={{ marginRight: 15 }}
                    />
                </TouchableOpacity>
            ),
        });
    }, [recipe, isFavorite, recipeId, toggleFavorite]);

    if (!recipe) {
        return (
            <View style={styles.notFoundContainer}>
                <Text style={styles.notFoundText}>Tarif bulunamadı.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Resim Alanı */}
            <Image 
                source={{ uri: recipe.gorsel }} 
                style={styles.image} 
            />

            <View style={styles.contentContainer}>
                {/* Tarif Bilgileri */}
                <View style={styles.infoRow}>
                    <View style={styles.infoBox}>
                        <Ionicons name="time-outline" size={20} color="#FF6347" />
                        <Text style={styles.infoText}>{recipe.hazırlık_süresi} dk</Text>
                    </View>
                    <View style={styles.infoBox}>
                        <Ionicons name="people-outline" size={20} color="#FF6347" />
                        <Text style={styles.infoText}>{recipe.porsiyon} Porsiyon</Text>
                    </View>
                    <View style={styles.infoBox}>
                        <Ionicons name="restaurant-outline" size={20} color="#FF6347" />
                        <Text style={styles.infoText}>{recipe.ogun_slug.toUpperCase()}</Text>
                    </View>
                </View>

                {/* Malzemeler */}
                <Text style={styles.sectionTitle}>Malzemeler</Text>
                {recipe.malzemeler.map((malzeme, index) => (
                    <View key={index} style={styles.listItem}>
                        <View style={styles.bullet} />
                        <Text style={styles.listText}>{malzeme}</Text>
                    </View>
                ))}

                {/* Hazırlanış */}
                <Text style={styles.sectionTitle}>Hazırlanış Adımları</Text>
                {recipe.adımlar.map((adim, index) => (
                    <View key={index} style={styles.listItem}>
                        <Text style={styles.stepNumber}>{index + 1}.</Text>
                        <Text style={styles.listText}>{adim}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5DC',
    },
    image: {
        width: '100%',
        height: height * 0.3, 
        resizeMode: 'cover',
    },
    contentContainer: {
        padding: 20,
    },
    notFoundContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    notFoundText: {
        fontSize: 18,
        color: '#333',
    },
    // Bilgi Kutuları
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        elevation: 2,
    },
    infoBox: {
        alignItems: 'center',
    },
    infoText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
        marginTop: 5,
    },
    // Başlıklar ve Listeler
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 15,
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingBottom: 5,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    bullet: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FF6347',
        marginRight: 10,
        marginTop: 6,
    },
    stepNumber: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF6347',
        marginRight: 10,
    },
    listText: {
        fontSize: 16,
        color: '#555',
        flexShrink: 1,
    }
});