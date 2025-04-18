import React from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';

const warehouseData = [
  {
    name: 'B Warehouse',
    category: 'Stationary',
    location: 'Mumbai, India',
    stock: 20,
    color: '#FF6B6B',
    value: 12000,
    products: [
      {
        name: 'Black JBL Portable Bluetooth Speaker',
        quantity: 24,
        lastMove: '5 mins ago',
      },
      {
        name: 'Sony Extra Bass Wireless Headphones',
        quantity: 15,
        lastMove: '10 mins ago',
      },
      {
        name: 'Apple AirPods Pro (2nd Gen)',
        quantity: 30,
        lastMove: '1 hour ago',
      },
      {
        name: 'Boat Stone 1200 Wireless Speaker',
        quantity: 18,
        lastMove: '01/01/2025',
      },
      {
        name: 'Samsung Soundbar HW-Q990C',
        quantity: 9,
        lastMove: '01/01/2025',
      },
    ],
  },
  {
    name: 'B Warehouse',
    category: 'Electronics',
    location: 'Mumbai, India',
    stock: 24,
    color: '#A78BFA',
    value: 14000,
    products: [
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 24,
        lastMove: '5 mins ago',
      },
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 24,
        lastMove: '5 mins ago',
      },
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 24,
        lastMove: '01/01/2025',
      },
    ],
  },
  {
    name: 'C Warehouse',
    category: 'Tools',
    location: 'Mumbai, India',
    stock: 40,
    color: '#60A5FA',
    value: 20000,
    products: [
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 40,
        lastMove: '5 mins ago',
      },
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 40,
        lastMove: '5 mins ago',
      },
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 40,
        lastMove: '01/01/2025',
      },
    ],
  },
  {
    name: 'D Warehouse',
    category: 'Tools',
    location: 'Mumbai, India',
    stock: 50,
    color: '#60A5FA',
    value: 24000,
    products: [
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 50,
        lastMove: '5 mins ago',
      },
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 50,
        lastMove: '5 mins ago',
      },
      {
        name: 'Black JBL portable Bluetooth Speaker',
        quantity: 50,
        lastMove: '01/01/2025',
      },
    ],
  },
];

const CategoryBadge = ({category, color}) => (
  <View style={[styles.badge, {backgroundColor: `${color}20`}]}>
    <View style={[styles.dot, {backgroundColor: color}]} />
    <Text style={[styles.badgeText, {color}]}>{category}</Text>
  </View>
);

const WarehouseCard = ({item, onPress}) => {
  const {name, location, category, stock, color} = item;

  return (
    <TouchableOpacity
      onPress={() => onPress(item)}
      style={styles.itemContainer}>
      <View style={styles.leftSection}>
        <View style={styles.iconWrapper}>
          <MaterialCommunityIcons name="warehouse" size={24} color="#6F7C97" />
        </View>
        <View>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{name}</Text>
            <CategoryBadge category={category} color={color} />
          </View>
          <View style={styles.locationRow}>
            <MaterialCommunityIcons
              name="map-marker"
              size={16}
              color="#898E9A"
            />
            <Text style={styles.location}>{location}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.stockText}>
        <Text style={styles.stockCount}>{stock}</Text> in stocks
      </Text>
    </TouchableOpacity>
  );
};

const WarehouseList = () => {
  const navigation = useNavigation();

  const handleWarehousePress = item => {
    navigation.navigate('warehouseDetail', {warehouse: item});
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Warehouses</Text>
        <MaterialCommunityIcons
          name="dots-horizontal"
          size={22}
          color="#898E9A"
        />
      </View>
      <FlatList
        data={warehouseData}
        removeClippedSubviews={false}
        scrollEnabled={false}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({item}) => (
          <WarehouseCard item={item} onPress={handleWarehousePress} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  header: {
    fontSize: 16,
    fontWeight: '600',
    color: '#494D58',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    backgroundColor: '#ECEFF7',
    borderRadius: 20,
    padding: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F1F1F',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  location: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  dot: {
    width: 6,
    height: 12,
  },
  stockText: {
    fontSize: 14,
    color: '#8F939E',
  },
  stockCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#16C47F',
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },
});

export default WarehouseList;
