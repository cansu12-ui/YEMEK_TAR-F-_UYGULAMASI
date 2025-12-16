// app/category/[kategori]/_layout.tsx
// (Bu dosya Kategori Başlığını yönetir ve sekmeleri aşağı iter)

import React from 'react';
import { Stack, useLocalSearchParams } from 'expo-router';

export default function CategoryStackLayout() {
    // URL'den kategori adını alıyoruz (Örn: diyet)
    const params = useLocalSearchParams();
    const kategoriAdi = Array.isArray(params.kategori) ? params.kategori[0] : params.kategori;

    return (
        <Stack>
            <Stack.Screen
                name="(tabs)" // Sekmelerin olduğu dosyayı hedefliyoruz
                options={{
                    headerShown: true, // İŞTE ÇÖZÜM: Başlığı açıyoruz
                    title: kategoriAdi ? kategoriAdi.toUpperCase() : 'KATEGORİ', // Başlığa kategori adını yazıyoruz
                    headerStyle: { backgroundColor: '#FF6347' }, // Turuncu arka plan
                    headerTintColor: '#fff', // Beyaz yazı rengi
                    headerBackTitleVisible: false, // Geri butonunda sadece ok olsun
                    headerShadowVisible: false, // Altındaki gölgeyi kaldır (Sekmelerle bütünleşsin)
                    headerTitleStyle: { fontWeight: 'bold' }
                }}
            />
        </Stack>
    );
}