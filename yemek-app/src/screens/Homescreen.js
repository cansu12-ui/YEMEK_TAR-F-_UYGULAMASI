// src/screens/HomeScreen.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

const kategoriler = [
  { isim: 'Diyet', renk: '#4CAF50' }, // Yeşil
  { isim: 'Gluten Hassasiyeti', renk: '#FFC107' }, // Sarı
  { isim: 'Vegan', renk: '#00BCD4' }, // Açık Mavi
  { isim: 'Vejetaryen', renk: '#FF9800' }, // Turuncu
];

const KategoriKarti = ({ isim, renk, onPress }) => (
  <TouchableOpacity 
    onPress={onPress} 
    style={[styles.kart, { backgroundColor: renk }]}
  >
    <Text style={styles.kartText}>{isim}</Text>
  </TouchableOpacity>
);

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={kategoriler}
        keyExtractor={(item) => item.isim}
        renderItem={({ item }) => (
          <KategoriKarti
            isim={item.isim}
            renk={item.renk}
            // Tıklandığında Kategori Adını parametre olarak gönderiyoruz
            onPress={() => navigation.navigate('CategoryDetail', { kategori: item.isim })} 
          />
        )}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    padding: 10,
  },
  kart: {
    padding: 20,
    marginVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
    elevation: 3, // Android gölge
    shadowColor: '#000', // iOS gölge
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
  },
  kartText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default HomeScreen;