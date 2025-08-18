import React, {useState, useRef, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {SwipeRow} from 'react-native-swipe-list-view';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../common/Header';
import Colors from '../../utils/Colors';
import StockMovementModal from './StockMovementModal';
import EditStockModal from './EditStockModal';
import AddNewItemModal from './AddNewItemModal';
import BulkTransferModal from './BulkTransferModal';

const TotalStockScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [openRowId, setOpenRowId] = useState(null);
  const swipeRowRefs = useRef({});

  // Edit Stock Modal state
  const [showEditStockModal, setShowEditStockModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Add New Item Modal state
  const [showAddNewItemModal, setShowAddNewItemModal] = useState(false);

  // Bulk Transfer Modal state
  const [showBulkTransferModal, setShowBulkTransferModal] = useState(false);

  const [stockItems] = useState([
    {
      id: '1',
      name: 'iPhone 15 Pro',
      productId: 'PRD-1001-IPH',
      value: '₹89000.00',
      quantity: '25 items',
      status: 'In Stock',
      statusColor: '#16C47F',
      statusIcon: '•',
    },
    {
      id: '2',
      name: 'Samsung Galaxy S24',
      productId: 'PRD-1002-SAM',
      value: '₹75000.00',
      quantity: '18 items',
      status: 'In Stock',
      statusColor: '#16C47F',
      statusIcon: '•',
    },
    {
      id: '3',
      name: 'MacBook Air M2',
      productId: 'PRD-1003-MAC',
      value: '₹95000.00',
      quantity: '12 items',
      status: 'In Stock',
      statusColor: '#16C47F',
      statusIcon: '•',
    },
    {
      id: '4',
      name: 'Dell XPS 13',
      productId: 'PRD-1004-DEL',
      value: '₹65000.00',
      quantity: '8 items',
      status: 'Low stock',
      statusColor: '#FFA500',
      statusIcon: '•',
    },
    {
      id: '5',
      name: 'Sony WH-1000XM5',
      productId: 'PRD-1005-SON',
      value: '₹28000.00',
      quantity: '32 items',
      status: 'In Stock',
      statusColor: '#16C47F',
      statusIcon: '•',
    },
    {
      id: '6',
      name: 'Apple Watch Series 9',
      productId: 'PRD-1006-APP',
      value: '₹42000.00',
      quantity: '15 items',
      status: 'In Stock',
      statusColor: '#16C47F',
      statusIcon: '•',
    },
    {
      id: '7',
      name: 'iPad Air 5th Gen',
      productId: 'PRD-1007-IPA',
      value: '₹55000.00',
      quantity: '0 Items',
      status: 'Out of Stock',
      statusColor: '#FF4444',
      statusIcon: '•',
    },
    {
      id: '8',
      name: 'Google Pixel 8',
      productId: 'PRD-1008-GOO',
      value: '₹68000.00',
      quantity: '7 items',
      status: 'Low stock',
      statusColor: '#FFA500',
      statusIcon: '•',
    },
    {
      id: '9',
      name: 'Bose QuietComfort 45',
      productId: 'PRD-1009-BOS',
      value: '₹32000.00',
      quantity: '22 items',
      status: 'In Stock',
      statusColor: '#16C47F',
      statusIcon: '•',
    },
    {
      id: '10',
      name: 'Microsoft Surface Pro 9',
      productId: 'PRD-1010-MIC',
      value: '₹85000.00',
      quantity: '5 items',
      status: 'Low stock',
      statusColor: '#FFA500',
      statusIcon: '•',
    },
  ]);

  const [movementModalVisible, setMovementModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Filter items based on search query
  const filteredItems = stockItems.filter(
    item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.productId.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleEdit = useCallback(
    itemId => {
      // Close any open swipe row when opening modal
      if (openRowId && swipeRowRefs.current[openRowId]) {
        swipeRowRefs.current[openRowId].closeRow();
        setOpenRowId(null);
      }

      // Find the product by ID and open the edit modal
      const product = stockItems.find(item => item.id === itemId);
      if (product) {
        setSelectedProduct(product);
        setShowEditStockModal(true);
      }
    },
    [openRowId, stockItems],
  );

  const handleDelete = useCallback(itemId => {
    console.log('Delete item:', itemId);
  }, []);

  const handleMovement = useCallback(
    item => {
      // Close any open swipe row when opening modal
      if (openRowId && swipeRowRefs.current[openRowId]) {
        swipeRowRefs.current[openRowId].closeRow();
        setOpenRowId(null);
      }
      setSelectedItem(item);
      setMovementModalVisible(true);
    },
    [openRowId],
  );

  const handleCloseMovementModal = () => {
    setMovementModalVisible(false);
    setSelectedItem(null);
    // Close any open swipe row when modal closes
    if (openRowId && swipeRowRefs.current[openRowId]) {
      swipeRowRefs.current[openRowId].closeRow();
      setOpenRowId(null);
    }
  };

  const handleSaveAdjustment = adjustmentData => {
    console.log('Stock adjustment:', adjustmentData);
    // Handle the stock adjustment logic here
  };

  const handleCloseEditStockModal = () => {
    setShowEditStockModal(false);
    setSelectedProduct(null);
  };

  const handleAddNewItem = () => {
    console.log('New item added');
    setShowAddNewItemModal(false);
  };

  const handleBulkTransfer = () => {
    console.log('Bulk transfer completed');
    setShowBulkTransferModal(false);
  };

  const handleRowOpen = useCallback(
    rowId => {
      // Close previously open row if different
      if (openRowId && openRowId !== rowId && swipeRowRefs.current[openRowId]) {
        swipeRowRefs.current[openRowId].closeRow();
      }
      setOpenRowId(rowId);
    },
    [openRowId],
  );

  const handleRowClose = useCallback(
    rowId => {
      if (openRowId === rowId) {
        setOpenRowId(null);
      }
    },
    [openRowId],
  );

  // Cleanup effect to close any open rows when component unmounts
  useEffect(() => {
    return () => {
      // Close any open row when component unmounts
      if (openRowId && swipeRowRefs.current[openRowId]) {
        swipeRowRefs.current[openRowId].closeRow();
      }
    };
  }, [openRowId]);

  const renderStockItem = useCallback(({item}) => (
    <SwipeRow
      leftOpenValue={90}
      rightOpenValue={-90}
      key={item.id}
      ref={ref => {
        if (ref) {
          swipeRowRefs.current[item.id] = ref;
        }
      }}
      onRowOpen={() => handleRowOpen(item.id)}
      onRowClose={() => handleRowClose(item.id)}>
      {/* Hidden row (swipe actions) */}
      <View style={styles.hiddenRow}>
        <View style={styles.leftAction}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleEdit(item.id)}
            activeOpacity={0.7}>
            <Feather name="edit-2" size={20} color="#666" />
          </TouchableOpacity>
          <Text style={{fontSize: 10, marginTop: 4, marginLeft: 2}}>
            Stock Edit
          </Text>
        </View>

        <View style={styles.rightAction}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleMovement(item)}
            activeOpacity={0.7}>
            <Feather name="move" size={20} color="#666" />
          </TouchableOpacity>

          <Text style={{fontSize: 10, marginTop: 4, marginLeft: 2}}>
            Stock Transfer
          </Text>
        </View>
      </View>

      {/* Visible row */}
      <TouchableOpacity
        style={styles.stockCard}
        onPress={() => navigation.navigate('itemDetail', {item})}
        activeOpacity={0.7}>
        {/* Status Label - Above the card */}
        <View style={[styles.statusLabel, {backgroundColor: item.statusColor}]}>
          <Text style={styles.statusLabelText}>
            {item.statusIcon} {item.status}
          </Text>
        </View>

        {/* Main Card Content */}
        <View style={styles.cardContent}>
          <View style={styles.leftSection}>
            <View style={styles.iconContainer}>
              <Feather name="box" size={20} color="#16C47F" />
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productId}>{item.productId}</Text>
            </View>
          </View>

          <View style={styles.rightSection}>
            <Text style={styles.valueText}>{item.value}</Text>
            <Text style={styles.quantityText}>{item.quantity}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </SwipeRow>
  ));

  return (
    <>
      {/* Custom Header */}
      <View style={styles.customHeader}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={24} color="#666" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Total Stock</Text>

        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setShowAddNewItemModal(true)}>
            <Feather name="plus" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setShowBulkTransferModal(true)}>
            <Feather name="arrow-up" size={20} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Original Header - Commented Out */}
      {/* <Header
        title="Total Stock"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      /> */}
      <View style={styles.container}>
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

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Warehouse</Text>
            <Feather name="chevron-down" size={16} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Category</Text>
            <Feather name="chevron-down" size={16} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Item Group</Text>
            <Feather name="chevron-down" size={16} color="#666" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredItems}
          removeClippedSubviews={false}
          renderItem={renderStockItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>

      {/* Stock Transfer Modal */}
      <StockMovementModal
        visible={movementModalVisible}
        onClose={handleCloseMovementModal}
        item={selectedItem}
      />

      {/* Edit Stock Modal */}
      <EditStockModal
        visible={showEditStockModal}
        onClose={handleCloseEditStockModal}
        product={selectedProduct}
        onSave={handleSaveAdjustment}
      />

      {/* Add New Item Modal */}
      <AddNewItemModal
        visible={showAddNewItemModal}
        onClose={() => setShowAddNewItemModal(false)}
        onSave={handleAddNewItem}
      />

      {/* Bulk Transfer Modal */}
      <BulkTransferModal
        visible={showBulkTransferModal}
        onClose={() => setShowBulkTransferModal(false)}
        onTransfer={handleBulkTransfer}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingTop: 16,
    paddingBottom: 20,
  },
  hiddenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 90,
    marginBottom: 8,
    paddingHorizontal: 16,
    marginTop: 10,
  },
  leftAction: {
    flex: 1,
    alignItems: 'flex-start',
  },
  rightAction: {
    flex: 1,
    alignItems: 'flex-end',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  stockCard: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
  },
  statusLabel: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  statusLabelText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFF',
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#16C47F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productId: {
    fontSize: 12,
    color: '#666',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  valueText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  quantityText: {
    fontSize: 12,
    color: '#666',
  },
  searchContainer: {
    paddingHorizontal: 12,
    marginTop: 10,
    marginHorizontal: 8,
    backgroundColor: '#FFF',
    borderRadius: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 8,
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
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    marginHorizontal: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginRight: 5,
  },
  customHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerActions: {
    flexDirection: 'row',
  },
});

export default TotalStockScreen;
