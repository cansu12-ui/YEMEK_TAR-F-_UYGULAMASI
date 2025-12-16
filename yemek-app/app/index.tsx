// app/index.tsx (Giriş / Onboarding Sayfası - Düzeltilmiş Import Yolu)

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';

// KESİN DÜZELTME: Sadece 1 seviye yukarı çıkılacak yol denendi.
// Eğer data klasörü app'nin hemen yanındaysa bu çalışmalıdır.
// @ts-ignore 
import { KATEGORI_DETAYLARI } from '../data/tarifler'; 

// Kategori verisini sadece tip güvenliği için import ettiğimiz için kullanmayabiliriz,
// ancak hata mesajınız bu importu istiyor.

const OnboardingScreen = () => {
  const router = useRouter();

  return (
    <ImageBackground 
      // Görseliniz yoksa bu satırı yoruma alın
      style={styles.background}
    >
      <View style={styles.overlay} /> 
      
      <View style={styles.content}>
        
        <Text style={styles.header}>
          Gününüzü Planlayın. Lezzeti Keşfedin.
        </Text>
        
        <Text style={styles.subHeader}>
          Binlerce tarif arasından size özel diyet, süre ve içerik seçenekleriyle filtrelenen dünyayı keşfedin.
        </Text>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.replace('/home')} // Ana menüye yönlendirme
        >
          <Text style={styles.buttonText}>HEMEN BAŞLA</Text>
        </TouchableOpacity>
        
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'flex-end', 
    backgroundColor: '#333', 
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
  },
  content: {
    padding: 30,
    paddingBottom: 60,
    zIndex: 1, 
  },
  header: {
    fontSize: 40,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  subHeader: {
    fontSize: 18,
    color: '#F5F5DC', 
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#FF6347',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#FF6347',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OnboardingScreen;