import React, {useState, useRef, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Dimensions,
  PanResponder,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../../../common/Header';
import Colors from '../../../../utils/Colors';

const {width} = Dimensions.get('window');

const AgingItemsScreen = () => {
  const navigation = useNavigation();
  const [selectedPeriod, setSelectedPeriod] = useState('30');

  // Dummy data for aging items
  const agingItems = [
    {
      id: '1',
      name: 'Black JBL',
      stock: '1,208',
      price: '₹125,000',
      daysAged: 30,
    },
    {
      id: '2',
      name: 'Black JBL',
      stock: '856',
      price: '₹89,000',
      daysAged: 30,
    },
    {
      id: '3',
      name: 'Black JBL',
      stock: '1,024',
      price: '₹98,000',
      daysAged: 30,
    },
    {
      id: '4',
      name: 'Black JBL',
      stock: '732',
      price: '₹76,000',
      daysAged: 30,
    },
    {
      id: '5',
      name: 'Black JBL',
      stock: '1,156',
      price: '₹112,000',
      daysAged: 30,
    },
    {
      id: '6',
      name: 'Black JBL',
      stock: '943',
      price: '₹87,000',
      daysAged: 30,
    },
    {
      id: '7',
      name: 'Black JBL',
      stock: '1,387',
      price: '₹134,000',
      daysAged: 30,
    },
    {
      id: '8',
      name: 'Black JBL',
      stock: '678',
      price: '₹65,000',
      daysAged: 30,
    },
  ];

  const agingPeriods = [
    {key: '30', label: '30 Day'},
    {key: '60', label: '60 Day'},
    {key: '90', label: '90 Day'},
    {key: '120+', label: '120+ Day'},
  ];

  const handlePeriodSelect = useCallback(period => {
    setSelectedPeriod(period);
    // Here you would typically filter items based on the selected period
    console.log('Selected period:', period);
  }, []);

  const renderAgingItem = useCallback(({item}) => (
    <View style={styles.itemCard}>
      {/* Left Side - Icon and Product Info */}
      <View style={styles.leftSection}>
        <View style={styles.itemIcon}>
          <Feather name="box" size={20} color="#16C47F" />
        </View>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.stockText}>{item.stock} Stock</Text>
        </View>
      </View>

      {/* Right Side - Price */}
      <View style={styles.rightSection}>
        <Text style={styles.priceText}>{item.price}</Text>
      </View>
    </View>
  ));

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <Header
        title="Aging Items"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      {/* Aging Period Filter Tabs */}
      <View style={styles.filterContainer}>
        {agingPeriods.map((period, index) => (
          <View key={period.key} style={styles.filterWrapper}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                selectedPeriod === period.key && styles.activeFilterButton,
              ]}
              onPress={() => handlePeriodSelect(period.key)}
              activeOpacity={0.7}>
              <Text
                style={[
                  styles.filterText,
                  selectedPeriod === period.key && styles.activeFilterText,
                ]}>
                {period.label}
              </Text>
            </TouchableOpacity>
            {index < agingPeriods.length - 1 && (
              <View style={styles.separator} />
            )}
          </View>
        ))}
      </View>

      {/* List Item Header */}
      <View style={styles.listHeader}>
        <Text style={styles.listHeaderText}>List Item</Text>
      </View>

      {/* Aging Items List */}
      <FlatList
        data={agingItems}
        renderItem={renderAgingItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        removeClippedSubviews={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  filterWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
  activeFilterButton: {
    backgroundColor: '#FFFFFF',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    letterSpacing: 0.2,
  },
  activeFilterText: {
    color: '#1A1A1A',
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  separator: {
    width: 1,
    height: 24,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 4,
    borderRadius: 0.5,
  },
  listHeader: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  listHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  listContainer: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  itemCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: '#F0F0F0',
    borderWidth: 1,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8FFFE',
    borderWidth: 2,
    borderColor: '#16C47F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  stockText: {
    fontSize: 12,
    color: '#667085',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});

export default AgingItemsScreen;
