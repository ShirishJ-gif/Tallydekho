import React from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import {Card, Avatar} from 'react-native-paper';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const stockData = [
  {
    id: '1',
    name: 'Black JBL portable Bluetooth Speaker',
    sku: 'PRD-1002-ABC',
    stock: '24 in stock',
    warehouse: 'A Warehouse',
    icon: '🎤',
  },
  {
    id: '2',
    name: 'Black JBL portable Bluetooth Speaker',
    sku: 'PRD-1001-XYZ',
    stock: '24 in stock',
    warehouse: 'A Warehouse',
    icon: '📀',
  },
  {
    id: '3',
    name: 'Black JBL portable Bluetooth Speaker',
    sku: 'PRD-1002-ABC',
    stock: '24 in stock',
    warehouse: 'A Warehouse',
    icon: '🎤',
  },
  {
    id: '4',
    name: 'Black JBL portable Bluetooth Speaker',
    sku: 'PRD-1001-XYZ',
    stock: '24 in stock',
    warehouse: 'A Warehouse',
    icon: '📀',
  },
  {
    id: '5',
    name: 'Black JBL portable Bluetooth Speaker',
    sku: 'PRD-1001-XYZ',
    stock: '24 in stock',
    warehouse: 'A Warehouse',
    icon: '📀',
  },
];

const ProductList = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.productsHeader}>
        <Text style={styles.subHeader}>Products</Text>
        <TouchableOpacity onPress={() => navigation.navigate('filter3')}>
          <Feather name="more-horizontal" size={24} color="#898E9A" />
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <FlatList
        removeClippedSubviews={false}
        scrollEnabled={false}
        data={stockData}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('stockMovement')}>
            <Card
              style={[
                styles.productCard,
                index !== stockData.length - 1 && styles.productBorder,
              ]}
              mode="contained">
              <View style={styles.productRow}>
                <Avatar.Text size={40} label={item.icon} />
                <View style={styles.productDetails}>
                  <Text style={styles.productTitle}>{item.name}</Text>
                  <Text style={styles.productSku}>SKU: {item.sku}</Text>
                </View>
                <View style={styles.productRight}>
                  <View style={styles.warehouseTag}>
                    <Feather
                      name="map-pin"
                      size={18}
                      color="#6F7C97"
                      style={styles.warehouseIcon}
                    />
                    <Text style={styles.warehouseText}>{item.warehouse}</Text>
                  </View>
                  <Text style={styles.stockStatus}>{item.stock}</Text>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    padding: 10,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  productsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  productCard: {
    paddingVertical: 10,
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  productBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingBottom: 10,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productDetails: {
    flex: 1,
    marginLeft: 10,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F1F1F',
  },
  productSku: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  productRight: {
    alignItems: 'flex-end',
  },
  warehouseTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5FA', // Light blue background
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 4,
    marginBottom: 4,
  },
  warehouseIcon: {
    marginRight: 5,
  },
  warehouseText: {
    fontSize: 12,
    color: Colors.secondaryText,
  },
  stockStatus: {
    fontSize: 12,
    color: '#16C47F',
  },
});

export default ProductList;
