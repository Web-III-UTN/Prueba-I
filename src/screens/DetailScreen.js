import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useCart } from '../context/CartContext';

const DetailScreen = ({ route }) => {
  const { product } = route.params; // Recibimos el producto de la pantalla anterior
  const { addToCart } = useCart();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: product.image }} style={styles.image} />
        
        <View style={styles.infoContainer}>
          <Text style={styles.category}>{product.category.toUpperCase()}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          
          <View style={styles.descriptionBox}>
            <Text style={styles.descriptionTitle}>Descripción:</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>

          <TouchableOpacity 
            style={styles.buyButton} 
            onPress={() => addToCart(product)}
          >
            <Text style={styles.buyButtonText}>COMPRAR AHORA</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', margin: 15, borderRadius: 20, overflow: 'hidden', elevation: 5 },
  image: { width: '100%', height: 300, resizeMode: 'contain', backgroundColor: '#fff', marginTop: 20 },
  infoContainer: { padding: 20 },
  category: { color: '#4a148c', fontWeight: 'bold', fontSize: 14, marginBottom: 5 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  price: { fontSize: 28, fontWeight: 'bold', color: '#27ae60', marginBottom: 20 },
  descriptionBox: { borderTopWidth: 1, borderColor: '#eee', paddingTop: 15, marginBottom: 25 },
  descriptionTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  descriptionText: { lineHeight: 22, color: '#666', textAlign: 'justify' },
  buyButton: { backgroundColor: '#4a148c', padding: 18, borderRadius: 12, alignItems: 'center' },
  buyButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default DetailScreen;