import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [catRes, prodRes] = await Promise.all([
        fetch('https://fakestoreapi.com/products/categories'),
        fetch('https://fakestoreapi.com/products')
      ]);
      const catData = await catRes.json();
      const prodData = await prodRes.json();
      
      setCategories(catData);
      setProducts(prodData);
      setLoading(false);
    } catch (error) {
      console.error("Error cargando datos:", error);
      setLoading(false);
    }
  };

  const fetchByCategory = (category) => {
    setLoading(true);
    setSelectedCategory(category);
    const url = category === 'all' 
      ? 'https://fakestoreapi.com/products' 
      : `https://fakestoreapi.com/products/category/${category}`;
    
    fetch(url)
      .then(res => res.json())
      .then(json => {
        setProducts(json);
        setLoading(false);
      });
  };

  return (
    <View style={styles.container}>
      {/* 1. Header con Logo Estilo Prueba */}
      <View style={styles.header}>
        <Text style={styles.logoSymbol}>⚛️</Text>
        <Text style={styles.headerText}>Fake Store</Text>
      </View>

      <View style={styles.divider} />

      {/* 2. Selector de Categoría (Exacto a la imagen) */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Categoría:</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={selectedCategory}
            onValueChange={(itemValue) => fetchByCategory(itemValue)}
            style={styles.picker}
            mode="dropdown"
          >
            <Picker.Item label="--- Todos los productos ---" value="all" />
            {categories.map(cat => (
              <Picker.Item key={cat} label={cat.toUpperCase()} value={cat} />
            ))}
          </Picker>
        </View>
      </View>

      {/* 3. Grid de Productos */}
      {loading ? (
        <ActivityIndicator size="large" color="#4a148c" style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.productCard}
              onPress={() => navigation.navigate('Details', { product: item })}
            >
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
              </View>
              <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
              <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {/* 4. Footer Morado (Requerimiento 2) */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Primera Prueba Parcial</Text>
        <Text style={styles.footerSubtext}>Desarrollado por:</Text>
        <Text style={styles.footerName}>Merlina Addams</Text> 
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    paddingHorizontal: 20, 
    paddingTop: 20,
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  logoSymbol: { fontSize: 40, marginRight: 10 },
  headerText: { fontSize: 32, fontWeight: 'bold', color: '#4a148c' },
  divider: { height: 1, backgroundColor: '#000', marginHorizontal: 20, marginBottom: 10 },
  
  filterContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    marginBottom: 15 
  },
  filterLabel: { fontWeight: 'bold', fontSize: 18 },
  pickerWrapper: { 
    flex: 1, 
    marginLeft: 10, 
    borderWidth: 2, 
    borderColor: '#000',
    height: 40,
    justifyContent: 'center'
  },
  picker: { width: '100%' },

  listContent: { paddingHorizontal: 10 },
  productCard: { 
    flex: 1, 
    margin: 10, 
    padding: 10, 
    alignItems: 'center', 
    backgroundColor: '#fff',
    // Simulación de icono de caja
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 5,
    minHeight: 200
  },
  imageContainer: {
    width: '100%',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10
  },
  productImage: { width: 80, height: 80, resizeMode: 'contain' },
  productPrice: { fontWeight: 'bold', fontSize: 16, color: '#000' },
  productTitle: { fontSize: 11, color: '#333', textAlign: 'center', marginTop: 5 },

  footer: { 
    backgroundColor: '#4a148c', 
    paddingVertical: 15, 
    alignItems: 'center' 
  },
  footerText: { color: '#fff', fontSize: 16, marginBottom: 5 },
  footerSubtext: { color: '#fff', fontSize: 12 },
  footerName: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});

export default HomeScreen;