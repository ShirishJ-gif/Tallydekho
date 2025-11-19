import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Svg, {Circle} from 'react-native-svg';
import Header from '../../../common/Header';
import Colors from '../../../../utils/Colors';

const WarehousesListScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');

  // Dummy data for warehouses
  const warehouses = [
    {
      id: '1',
      name: 'Alpha Centauri Warehouse',
      location: 'New Delhi, India',
      racks: '18C',
      utilization: 67,
    },
    {
      id: '2',
      name: 'Beta Orion Warehouse',
      location: 'Mumbai, India',
      racks: '24A',
      utilization: 82,
    },
    {
      id: '3',
      name: 'Gamma Pegasus Warehouse',
      location: 'Bangalore, India',
      racks: '15B',
      utilization: 45,
    },
    {
      id: '4',
      name: 'Delta Andromeda Warehouse',
      location: 'Chennai, India',
      racks: '22D',
      utilization: 91,
    },
    {
      id: '5',
      name: 'Epsilon Cassiopeia Warehouse',
      location: 'Hyderabad, India',
      racks: '19E',
      utilization: 73,
    },
    {
      id: '6',
      name: 'Zeta Perseus Warehouse',
      location: 'Kolkata, India',
      racks: '16F',
      utilization: 58,
    },
    {
      id: '7',
      name: 'Eta Hercules Warehouse',
      location: 'Pune, India',
      racks: '21G',
      utilization: 89,
    },
    {
      id: '8',
      name: 'Theta Centaurus Warehouse',
      location: 'Ahmedabad, India',
      racks: '17H',
      utilization: 64,
    },
  ];

  // Filter warehouses based on search query
  const filteredWarehouses = warehouses.filter(
    warehouse =>
      warehouse.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      warehouse.location.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Circular progress component
  const CircularProgress = ({percentage, size = 100, strokeWidth = 10}) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <Svg width={size} height={size}>
        {/* Background circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#F4F4F4"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E76E50"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
    );
  };

  const renderWarehouseItem = useCallback(({item}) => (
    <TouchableOpacity
      style={styles.warehouseCard}
      onPress={() => {
        navigation.navigate('warehouseDetails', {warehouse: item});
      }}
      activeOpacity={0.7}>
      {/* Top Row - Icon, Name, and Racks */}
      <View style={styles.topRow}>
        <View style={styles.warehouseIcon}>
          <Feather name="home" size={20} color="#FFF" />
        </View>
        <View style={styles.warehouseInfo}>
          <Text style={styles.warehouseName}>{item.name}</Text>
          <Text style={styles.warehouseLocation}>{item.location}</Text>
        </View>
        <Text style={styles.racksText}>#Racks - {item.racks}</Text>
      </View>

      {/* Center Circular Graph */}
      <View style={styles.centerGraph}>
        <View style={styles.progressCircleContainer}>
          <CircularProgress percentage={item.utilization} />
          <Text style={styles.utilizationPercentage}>{item.utilization}%</Text>
          <Text style={styles.utilizationLabel}>Utilisation</Text>
        </View>
      </View>
    </TouchableOpacity>
  ));

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <Header
        title="Warehouses List"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      {/* Warehouse Icon Header
      <View style={styles.warehouseIconHeader}>
        <View style={styles.warehouseIconContainer}>
          <Feather name="home" size={32} color="#16C47F" />
        </View>
        <Text style={styles.warehouseIconText}>Manage Your Warehouses</Text>
      </View> */}

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Feather
            name="search"
            size={20}
            color="#666"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}>
              <Feather name="x" size={18} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Warehouses List */}
      <FlatList
        data={filteredWarehouses}
        renderItem={renderWarehouseItem}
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
    backgroundColor: '#f6f8fa',
  },
  warehouseIconHeader: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  warehouseIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F0F9F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#16C47F',
  },
  warehouseIconText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  searchContainer: {
    paddingHorizontal: 12,
    marginTop: 16,
    marginBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  clearButton: {
    padding: 4,
  },
  listContainer: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  warehouseCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2, // Reduced from 8 to 2 for tighter spacing
  },
  warehouseIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#16C47F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  warehouseInfo: {
    flex: 1,
    justifyContent: 'space-between', // Distribute space between name and location
    height: 40, // Match the height of the circular icon
  },
  warehouseName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 0, // Align with top of icon
  },
  warehouseLocation: {
    fontSize: 12,
    color: '#666',
    marginBottom: 0, // Align with bottom of icon
    marginLeft: 0, // Remove left margin since we're using justifyContent
  },
  racksText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  centerGraph: {
    alignItems: 'center',
    marginTop: 12,
  },
  progressCircleContainer: {
    width: 100,
    height: 100,
    marginBottom: 8,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  utilizationPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    position: 'absolute',
    top: '33%',
    zIndex: 1,
  },
  utilizationLabel: {
    fontSize: 10,
    color: '#666',
    fontWeight: '500',
    position: 'absolute',
    bottom: '33%',
    zIndex: 1,
  },
});

export default WarehousesListScreen;
