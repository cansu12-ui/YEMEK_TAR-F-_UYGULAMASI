// app/category/[kategori]/(tabs)/_layout.tsx

import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { withLayoutContext } from 'expo-router';

// Expo Router ile Material Top Tabs bağlantısını kuruyoruz
const { Navigator } = createMaterialTopTabNavigator();
const MaterialTopTabs = withLayoutContext(Navigator);

export default function KategoriTabsLayout() {
  return (
    <MaterialTopTabs
      screenOptions={{
        tabBarActiveTintColor: '#FF6347', // Seçili sekme rengi (Turuncu)
        tabBarInactiveTintColor: '#666',  // Seçili olmayan renk
        tabBarIndicatorStyle: { backgroundColor: '#FF6347', height: 3 }, // Alt çizgi
        tabBarLabelStyle: { fontWeight: 'bold', fontSize: 13, textTransform: 'capitalize' },
        tabBarStyle: { backgroundColor: '#FFF' }, // Arka plan rengi
      }}
    >
      {/* Sekmelerin İsimlerini Burada Ayarlıyoruz */}
      <MaterialTopTabs.Screen name="sabah" options={{ title: 'Sabah' }} />
      <MaterialTopTabs.Screen name="ogle" options={{ title: 'Öğle' }} />
      <MaterialTopTabs.Screen name="aksam" options={{ title: 'Akşam' }} />
    </MaterialTopTabs>
  );
}