// DOSYA: app/_layout.tsx
// KONUM: En dıştaki app klasörünün içinde (app/context ile aynı seviyede)

import React from 'react';
import { Stack } from 'expo-router';
import { FavoritesProvider } from './context/FavoritesContext'; 

export default function RootLayout() {
  return (
    <FavoritesProvider>
      <Stack
        screenOptions={{
          headerShown: false, // BURASI ÇOK ÖNEMLİ: Tüm tepe başlıklarını kapatır
          contentStyle: { backgroundColor: '#F5F5DC' }
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category" options={{ headerShown: false }} />
        <Stack.Screen name="recipe/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </FavoritesProvider>
  );
}