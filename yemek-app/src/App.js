// App.js

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// 1. Ekranları içe aktarın (şu an için boş olabilirler)
import HomeScreen from './src/screens/HomeScreen';
import CategoryDetailScreen from './src/screens/CategoryDetailScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen'; 

const Stack = createNativeStackNavigator();

// 2. Navigasyon yapısını tanımlayın
function App() {
  return (
    // NavigationContainer, uygulamanın navigasyon durumunu yönetir
    <NavigationContainer>
      {/* Stack.Navigator, ekranlar arasında yığın (stack) şeklinde geçiş sağlar */}
      <Stack.Navigator 
        initialRouteName="Home" // Uygulama açıldığında ilk görünecek ekran
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FF6347', // Başlık çubuğu rengi
          },
          headerTintColor: '#fff', // Başlık metni ve geri butonu rengi
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Ana Kategoriler' }} 
        />
        <Stack.Screen 
          name="CategoryDetail" 
          component={CategoryDetailScreen} 
          options={({ route }) => ({ title: route.params.kategori })} // Kategori adını başlığa yansıtır
        />
        <Stack.Screen 
          name="RecipeDetail" 
          component={RecipeDetailScreen} 
          options={{ title: 'Tarif Detayı' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;