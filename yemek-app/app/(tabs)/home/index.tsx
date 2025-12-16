// app/(tabs)/home/index.tsx - ANA SAYFA

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// HATA ÇÖZÜMÜ: 3 Seviye yukarı çıkıyoruz (Home -> Tabs -> App -> ROOT)
import { KATEGORI_DETAYLARI } from '../../../data/tarifler'; 

const { width } = Dimensions.get('window');
const CARD_WIDTH = width / 2 - 30;

interface CategoryCardProps {
    title: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    onPress: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, description, icon, color, onPress }) => (
    <TouchableOpacity 
        style={[styles.card, { backgroundColor: color }]} 
        onPress={onPress}
    >
        <Ionicons name={icon} size={40} color="white" style={styles.cardIcon} />
        <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.cardDescription}>{description}</Text>
        </View>
    </TouchableOpacity>
);

export default function HomeScreen() {
    const router = useRouter();

    const renderItem = ({ item }: { item: typeof KATEGORI_DETAYLARI[0] }) => {
        const handlePress = () => {
            router.push(`/category/${item.kategori}`);
        };

        return (
            <CategoryCard
                title={item.isim}
                description={item.açıklama}
                icon={item.icon as keyof typeof Ionicons.glyphMap}
                color={item.renk}
                onPress={handlePress}
            />
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen 
                options={{ 
                    headerTitle: 'Lezzet Haritası',
                    headerShown: true,
                    headerStyle: { backgroundColor: '#FF6347' },
                    headerTintColor: '#fff',
                }} 
            />
            <View style={styles.container}>
                <Text style={styles.header}>⭐ Popüler Kategoriler</Text>
                
                <FlatList
                    data={KATEGORI_DETAYLARI}
                    keyExtractor={(item) => item.kategori}
                    renderItem={renderItem}
                    numColumns={2}
                    columnWrapperStyle={styles.row}
                    contentContainerStyle={styles.listContainer}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { 
        flex: 1, 
        backgroundColor: '#F5F5DC' 
    },
    container: {
        flex: 1,
        paddingHorizontal: 10,
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        paddingHorizontal: 10,
        marginTop: 15,
        marginBottom: 10,
    },
    listContainer: {
        paddingBottom: 20,
    },
    row: {
        justifyContent: 'space-around',
    },
    card: {
        width: CARD_WIDTH,
        height: CARD_WIDTH * 1.1, 
        borderRadius: 15,
        padding: 15,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    cardIcon: {
        marginBottom: 10,
    },
    cardTextContainer: {
        width: '100%',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    cardDescription: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.8)',
    },
});