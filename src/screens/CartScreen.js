import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useCart } from '../context/CartContext';

const CartScreen = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  // Cálculo del Gran Total
  const grandTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    Alert.alert("Compra Exitosa", "Su pedido ha sido procesado.", [{ text: "OK", onPress: clearCart }]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemDetails}>
          P. Unit: ${item.price.toFixed(2)} | Cant: {item.quantity}
        </Text>
        <Text style={styles.subtotal}>Subtotal: ${(item.price * item.quantity).toFixed(2)}</Text>
      </View>
      <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.deleteBtn}>
        <Text style={styles.deleteText}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>El carrito está vacío</Text>}
      />

      <View style={styles.footer}>
        <Text style={styles.totalText}>GRAN TOTAL: ${grandTotal.toFixed(2)}</Text>
        
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={clearCart}>
            <Text style={styles.btnText}>Cancelar Compra</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.btn, styles.payBtn]} onPress={handleCheckout}>
            <Text style={styles.btnText}>Pagar Ahora</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  itemCard: { flexDirection: 'row', backgroundColor: '#fff', margin: 10, padding: 15, borderRadius: 8, elevation: 2 },
  itemInfo: { flex: 1 },
  itemTitle: { fontWeight: 'bold', fontSize: 14 },
  itemDetails: { color: '#666', marginVertical: 4 },
  subtotal: { color: '#4a148c', fontWeight: 'bold' },
  deleteBtn: { justifyContent: 'center', paddingLeft: 10 },
  deleteText: { color: '#e74c3c', fontWeight: 'bold' },
  footer: { backgroundColor: '#fff', padding: 20, borderTopWidth: 1, borderColor: '#ddd' },
  totalText: { fontSize: 22, fontWeight: 'bold', textAlign: 'right', marginBottom: 15 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  btn: { flex: 0.48, padding: 15, borderRadius: 8, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#95a5a6' },
  payBtn: { backgroundColor: '#4a148c' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 18, color: '#999' }
});

export default CartScreen;