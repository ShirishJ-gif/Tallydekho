// import React, {useState, useRef, useCallback, useEffect} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   TextInput,
//   Pressable,
// } from 'react-native';
// import {useNavigation} from '@react-navigation/native';
// import {SwipeRow} from 'react-native-swipe-list-view';
// import Feather from 'react-native-vector-icons/Feather';
// import StockMovementModal from './StockMovementModal';
// import EditStockModal from './EditStockModal';
// import AddNewItemModal from './AddNewItemModal';
// import BulkTransferModal from './BulkTransferModal';
// import Colors from '../../../../utils/Colors';
// import {Icons} from '../../../../utils/Icons';
// import {Header} from '../../../common';

// const TotalStockScreen = () => {
//   const navigation = useNavigation();
//   const [searchQuery, setSearchQuery] = useState('');
//   const [openRowId, setOpenRowId] = useState(null);
//   const swipeRowRefs = useRef({});

//   // Edit Stock Modal state
//   const [showEditStockModal, setShowEditStockModal] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   // Add New Item Modal state
//   const [showAddNewItemModal, setShowAddNewItemModal] = useState(false);

//   // Bulk Transfer Modal state
//   const [showBulkTransferModal, setShowBulkTransferModal] = useState(false);

//   const [stockItems] = useState([
//     {
//       id: '1',
//       name: 'iPhone 15 Pro',
//       productId: 'PRD-1001-IPH',
//       value: '₹89000.00',
//       quantity: '25 items',
//       status: 'In Stock',
//       statusColor: '#16C47F',
//       statusIcon: '•',
//     },
//     {
//       id: '2',
//       name: 'Samsung Galaxy S24',
//       productId: 'PRD-1002-SAM',
//       value: '₹75000.00',
//       quantity: '18 items',
//       status: 'In Stock',
//       statusColor: '#16C47F',
//       statusIcon: '•',
//     },
//     {
//       id: '3',
//       name: 'MacBook Air M2',
//       productId: 'PRD-1003-MAC',
//       value: '₹95000.00',
//       quantity: '12 items',
//       status: 'In Stock',
//       statusColor: '#16C47F',
//       statusIcon: '•',
//     },
//     {
//       id: '4',
//       name: 'Dell XPS 13',
//       productId: 'PRD-1004-DEL',
//       value: '₹65000.00',
//       quantity: '8 items',
//       status: 'Low stock',
//       statusColor: '#FFA500',
//       statusIcon: '•',
//     },
//     {
//       id: '5',
//       name: 'Sony WH-1000XM5',
//       productId: 'PRD-1005-SON',
//       value: '₹28000.00',
//       quantity: '32 items',
//       status: 'In Stock',
//       statusColor: '#16C47F',
//       statusIcon: '•',
//     },
//     {
//       id: '6',
//       name: 'Apple Watch Series 9',
//       productId: 'PRD-1006-APP',
//       value: '₹42000.00',
//       quantity: '15 items',
//       status: 'In Stock',
//       statusColor: '#16C47F',
//       statusIcon: '•',
//     },
//     {
//       id: '7',
//       name: 'iPad Air 5th Gen',
//       productId: 'PRD-1007-IPA',
//       value: '₹55000.00',
//       quantity: '0 Items',
//       status: 'Out of Stock',
//       statusColor: '#FF4444',
//       statusIcon: '•',
//     },
//     {
//       id: '8',
//       name: 'Google Pixel 8',
//       productId: 'PRD-1008-GOO',
//       value: '₹68000.00',
//       quantity: '7 items',
//       status: 'Low stock',
//       statusColor: '#FFA500',
//       statusIcon: '•',
//     },
//     {
//       id: '9',
//       name: 'Bose QuietComfort 45',
//       productId: 'PRD-1009-BOS',
//       value: '₹32000.00',
//       quantity: '22 items',
//       status: 'In Stock',
//       statusColor: '#16C47F',
//       statusIcon: '•',
//     },
//     {
//       id: '10',
//       name: 'Microsoft Surface Pro 9',
//       productId: 'PRD-1010-MIC',
//       value: '₹85000.00',
//       quantity: '5 items',
//       status: 'Low stock',
//       statusColor: '#FFA500',
//       statusIcon: '•',
//     },
//   ]);

//   const [movementModalVisible, setMovementModalVisible] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);

//   // Filter items based on search query
//   const filteredItems = stockItems.filter(
//     item =>
//       item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       item.productId.toLowerCase().includes(searchQuery.toLowerCase()),
//   );

//   const handleEdit = useCallback(
//     itemId => {
//       // Close any open swipe row when opening modal
//       if (openRowId && swipeRowRefs.current[openRowId]) {
//         swipeRowRefs.current[openRowId].closeRow();
//         setOpenRowId(null);
//       }

//       // Find the product by ID and open the edit modal
//       const product = stockItems.find(item => item.id === itemId);
//       if (product) {
//         setSelectedProduct(product);
//         setShowEditStockModal(true);
//       }
//     },
//     [openRowId, stockItems],
//   );

//   const handleDelete = useCallback(itemId => {
//     console.log('Delete item:', itemId);
//   }, []);

//   const handleMovement = useCallback(
//     item => {
//       // Close any open swipe row when opening modal
//       if (openRowId && swipeRowRefs.current[openRowId]) {
//         swipeRowRefs.current[openRowId].closeRow();
//         setOpenRowId(null);
//       }
//       setSelectedItem(item);
//       setMovementModalVisible(true);
//     },
//     [openRowId],
//   );

//   const handleCloseMovementModal = () => {
//     setMovementModalVisible(false);
//     setSelectedItem(null);
//     // Close any open swipe row when modal closes
//     if (openRowId && swipeRowRefs.current[openRowId]) {
//       swipeRowRefs.current[openRowId].closeRow();
//       setOpenRowId(null);
//     }
//   };

//   const handleSaveAdjustment = adjustmentData => {
//     console.log('Stock adjustment:', adjustmentData);
//     // Handle the stock adjustment logic here
//   };

//   const handleCloseEditStockModal = () => {
//     setShowEditStockModal(false);
//     setSelectedProduct(null);
//   };

//   const handleAddNewItem = () => {
//     console.log('New item added');
//     setShowAddNewItemModal(false);
//   };

//   const handleStockTransfer = () => {
//     console.log('Stock transfer completed');
//     setMovementModalVisible(false);
//     setSelectedItem(null);
//   };

//   const handleBulkTransfer = () => {
//     console.log('Bulk transfer completed');
//     setShowBulkTransferModal(false);
//   };

//   const handleRowOpen = useCallback(
//     rowId => {
//       // Close previously open row if different
//       if (openRowId && openRowId !== rowId && swipeRowRefs.current[openRowId]) {
//         swipeRowRefs.current[openRowId].closeRow();
//       }
//       setOpenRowId(rowId);
//     },
//     [openRowId],
//   );

//   const handleRowClose = useCallback(
//     rowId => {
//       if (openRowId === rowId) {
//         setOpenRowId(null);
//       }
//     },
//     [openRowId],
//   );

//   // Cleanup effect to close any open rows when component unmounts
//   useEffect(() => {
//     return () => {
//       // Close any open row when component unmounts
//       if (openRowId && swipeRowRefs.current[openRowId]) {
//         swipeRowRefs.current[openRowId].closeRow();
//       }
//     };
//   }, [openRowId]);

//   const renderStockItem = useCallback(({item}) => (
//     <SwipeRow
//       leftOpenValue={90}
//       rightOpenValue={-90}
//       key={item.id}
//       ref={ref => {
//         if (ref) {
//           swipeRowRefs.current[item.id] = ref;
//         }
//       }}
//       onRowOpen={() => handleRowOpen(item.id)}
//       onRowClose={() => handleRowClose(item.id)}>
//       {/* Hidden row (swipe actions) */}
//       <View style={styles.hiddenRow}>
//         <View style={styles.leftAction}>
//           <TouchableOpacity
//             style={styles.actionButton}
//             onPress={() => handleEdit(item.id)}
//             activeOpacity={0.7}>
//             <Feather name="edit-2" size={20} color="#666" />
//           </TouchableOpacity>
//           <Text style={{fontSize: 10, marginTop: 4, marginLeft: 2}}>
//             Stock Edit
//           </Text>
//         </View>

//         <View style={styles.rightAction}>
//           <TouchableOpacity
//             style={styles.actionButton}
//             onPress={() => handleMovement(item)}
//             activeOpacity={0.7}>
//             <Feather name="move" size={20} color="#666" />
//           </TouchableOpacity>

//           <Text style={{fontSize: 10, marginTop: 4, marginLeft: 2}}>
//             Stock Transfer
//           </Text>
//         </View>
//       </View>

//       {/* Visible row */}
//       <Pressable
//         style={styles.stockCard}
//         onPress={() => navigation.navigate('itemDetail', {item})}
//         activeOpacity={0.7}>
//         {/* Status Label - Above the card */}
//         <View style={[styles.statusLabel, {backgroundColor: item.statusColor}]}>
//           <Text style={styles.statusLabelText}>
//             {item.statusIcon} {item.status}
//           </Text>
//         </View>

//         {/* Main Card Content */}
//         <View style={styles.cardContent}>
//           <View style={styles.leftSection}>
//             <View style={styles.iconContainer}>
//               <Feather name="box" size={20} color="#16C47F" />
//             </View>
//             <View style={styles.productInfo}>
//               <Text style={styles.productName}>{item.name}</Text>
//               <Text style={styles.productId}>{item.productId}</Text>
//             </View>
//           </View>

//           <View style={styles.rightSection}>
//             <Text style={styles.valueText}>{item.value}</Text>
//             <Text style={styles.quantityText}>{item.quantity}</Text>
//           </View>
//         </View>
//       </Pressable>
//     </SwipeRow>
//   ));

//   return (
//     <>
//       <Header
//         title={'Total Stock'}
//         leftIcon={'chevron-left'}
//         rightIcon={'plus'}
//         rightIconColor="#6f7c97"
//         onRightPress={() => setShowAddNewItemModal(true)}
//         rightIconType="Feather"
//         rightIcon2={Icons.ArrowUpDown}
//         onRightPress2={() => setShowBulkTransferModal(true)}
//         rightIcon2Size={18}
//         showBackgroundContainer="true"
//       />
//       <View style={styles.container}>
//         {/* Search Bar */}
//         <View style={styles.section2}>
//           <View style={styles.searchContainer}>
//             <View style={styles.searchBar}>
//               <Feather
//                 name="search"
//                 size={20}
//                 color="#666"
//                 style={styles.searchIcon}
//               />
//               <TextInput
//                 style={styles.searchInput}
//                 placeholder="Search"
//                 placeholderTextColor="#999"
//                 value={searchQuery}
//                 onChangeText={setSearchQuery}
//               />
//               {searchQuery.length > 0 && (
//                 <TouchableOpacity
//                   style={styles.clearButton}
//                   onPress={() => setSearchQuery('')}>
//                   <Feather name="x" size={18} color="#666" />
//                 </TouchableOpacity>
//               )}
//             </View>
//           </View>

//           {/* Filter Buttons */}
//           <View style={styles.filterContainer}>
//             <TouchableOpacity style={styles.filterButton}>
//               <Text style={styles.filterText}>Warehouse</Text>
//               <Feather name="chevron-down" size={16} color="#666" />
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.filterButton}>
//               <Text style={styles.filterText}>Category</Text>
//               <Feather name="chevron-down" size={16} color="#666" />
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.filterButton}>
//               <Text style={styles.filterText}>Item Group</Text>
//               <Feather name="chevron-down" size={16} color="#666" />
//             </TouchableOpacity>
//           </View>
//         </View>
//         <View style={styles.section}>
//           <FlatList
//             data={filteredItems}
//             removeClippedSubviews={false}
//             renderItem={renderStockItem}
//             keyExtractor={item => item.id}
//             showsVerticalScrollIndicator={false}
//             contentContainerStyle={styles.listContainer}
//           />
//         </View>
//       </View>

//       {/* Stock Transfer Modal */}
//       <StockMovementModal
//         visible={movementModalVisible}
//         onClose={handleCloseMovementModal}
//         onTransfer={handleStockTransfer}
//         item={selectedItem}
//       />

//       {/* Edit Stock Modal */}
//       <EditStockModal
//         visible={showEditStockModal}
//         onClose={handleCloseEditStockModal}
//         product={selectedProduct}
//         onSave={handleSaveAdjustment}
//       />

//       {/* Add New Item Modal */}
//       <AddNewItemModal
//         visible={showAddNewItemModal}
//         onClose={() => setShowAddNewItemModal(false)}
//         onSave={handleAddNewItem}
//       />

//       {/* Bulk Transfer Modal */}
//       <BulkTransferModal
//         visible={showBulkTransferModal}
//         onClose={() => setShowBulkTransferModal(false)}
//         onTransfer={handleBulkTransfer}
//       />
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f6f8fa',
//   },
//   section: {
//     marginTop: 8,
//     flex: 1,
//   },
//   listContainer: {
//     paddingHorizontal: 8,
//     paddingTop: 12,
//     paddingBottom: 10,
//   },
//   hiddenRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     height: 80,
//     marginBottom: 8,
//     paddingHorizontal: 12,
//     marginTop: 10,
//   },
//   leftAction: {
//     flex: 1,
//     alignItems: 'flex-start',
//   },
//   rightAction: {
//     flex: 1,
//     alignItems: 'flex-end',
//   },
//   actionButton: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#FFF',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginLeft: 8,
//   },
//   stockCard: {
//     backgroundColor: '#FFF',
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 8,
//   },
//   statusLabel: {
//     paddingVertical: 4,
//     paddingHorizontal: 8,
//     borderRadius: 4,
//     alignSelf: 'flex-start',
//     marginBottom: 8,
//   },
//   statusLabelText: {
//     fontSize: 12,
//     fontWeight: '400',
//     color: '#FFF',
//   },
//   cardContent: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   leftSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//   },
//   iconContainer: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#FFF',
//     borderWidth: 1,
//     borderColor: '#16C47F',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   productInfo: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   productName: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 2,
//   },
//   productId: {
//     fontSize: 10,
//     color: '#667085',
//   },
//   rightSection: {
//     alignItems: 'flex-end',
//   },
//   valueText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 2,
//   },
//   quantityText: {
//     fontSize: 10,
//     color: '#667085',
//   },
//   searchContainer: {
//     paddingHorizontal: 12,
//     marginTop: 10,
//     marginHorizontal: 8,
//     backgroundColor: '#FFF',
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   searchBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     paddingHorizontal: 8,
//     paddingVertical: 8,
//   },
//   searchIcon: {
//     marginRight: 8,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 14,
//     color: '#333',
//   },
//   clearButton: {
//     padding: 4,
//   },
//   filterContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginTop: 12,
//   },
//   filterButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     borderRadius: 20,
//     backgroundColor: '#fff',
//   },
//   filterText: {
//     fontSize: 12,
//     fontWeight: '400',
//     color: '#6F7C97',
//     marginRight: 8,
//   },
// });

// export default TotalStockScreen;

// with api

import React, {useState, useRef, useCallback, useEffect, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Pressable,
  ActivityIndicator,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {useNavigation} from '@react-navigation/native';
import {SwipeRow} from 'react-native-swipe-list-view';
import Feather from 'react-native-vector-icons/Feather';
import StockMovementModal from './StockMovementModal';
import EditStockModal from './EditStockModal';
import AddNewItemModal from './AddNewItemModal';
import BulkTransferModal from './BulkTransferModal';
import Colors from '../../../../utils/Colors';
import {Icons} from '../../../../utils/Icons';
import {Header} from '../../../common';
import apiService from '../../../../services/api/apiService';
import {Logger} from '../../../../services/utils/logger';
import {useAuth} from '../../../../hooks/useAuth';

const TotalStockScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [openRowId, setOpenRowId] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [totalStocks, setTotalStocks] = useState(0);
  const [page, setPage] = useState(1);
  const {selectedGuid} = useAuth();

  const swipeRowRefs = useRef({});
  const searchTimeoutRef = useRef(null);
  const fetchAbortControllerRef = useRef(null);

  // Edit Stock Modal state
  const [showEditStockModal, setShowEditStockModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Add New Item Modal state
  const [showAddNewItemModal, setShowAddNewItemModal] = useState(false);

  // Bulk Transfer Modal state
  const [showBulkTransferModal, setShowBulkTransferModal] = useState(false);

  const [stockItems, setStockItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const [movementModalVisible, setMovementModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const Shimmer = useMemo(() => createShimmerPlaceholder(LinearGradient), []);

  // Stock filters (warehouses, categories, item groups)
  const [stockFilters, setStockFilters] = useState(null);
  const [selectedWarehouse, setSelectedWarehouse] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null); // 'warehouse' | 'category' | 'group' | null

  // Memoized filtered items to prevent unnecessary recalculations
  // const filteredItems = useMemo(() => {
  //   if (!searchQuery.trim()) return stockItems;

  //   const query = searchQuery.toLowerCase();
  //   return stockItems.filter(item =>
  //     item.name.toLowerCase().includes(query),
  //   );
  // }, [stockItems, searchQuery]);

  const handleEdit = useCallback(
    itemId => {
      if (openRowId && swipeRowRefs.current[openRowId]) {
        swipeRowRefs.current[openRowId].closeRow();
        setOpenRowId(null);
      }

      const product = stockItems.find(item => item.guid === itemId);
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
    if (openRowId && swipeRowRefs.current[openRowId]) {
      swipeRowRefs.current[openRowId].closeRow();
      setOpenRowId(null);
    }
  };

  const handleSaveAdjustment = adjustmentData => {
    console.log('Stock adjustment:', adjustmentData);
  };

  const handleCloseEditStockModal = () => {
    setShowEditStockModal(false);
    setSelectedProduct(null);
  };

  const handleAddNewItem = () => {
    console.log('New item added');
    setShowAddNewItemModal(false);
  };

  const handleStockTransfer = () => {
    console.log('Stock transfer completed');
    setMovementModalVisible(false);
    setSelectedItem(null);
  };

  const handleBulkTransfer = () => {
    console.log('Bulk transfer completed');
    setShowBulkTransferModal(false);
  };

  const handleRowOpen = useCallback(
    rowId => {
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

  const fetchStocks = useCallback(
    async (pageNumber = 1, overrides = {}) => {
      // Cancel previous request if still pending
      if (fetchAbortControllerRef.current) {
        fetchAbortControllerRef.current.abort();
      }
      fetchAbortControllerRef.current = new AbortController();

      if (loadingMore || loading) return;

      try {
        pageNumber === 1 ? setLoading(true) : setLoadingMore(true);

        const resolveGuid = v => (typeof v === 'string' ? v : v?.guid || v?.id || '');
        const warehouse = overrides.warehouse ?? selectedWarehouse;
        const category = overrides.category ?? selectedCategory;
        const group = overrides.group ?? selectedGroup;
        const search = overrides.searchText ?? searchQuery;

        const body = {
          companyGuid: selectedGuid,
          page: pageNumber,
          searchText: search,
          warehouseGuid: resolveGuid(warehouse),
          categoryGuid: resolveGuid(category),
          groupGuid: resolveGuid(group),
        };

        Logger.debug('Fetching stocks', {
          companyGuid: body.companyGuid,
          page: body.page,
          searchText: body.searchText?.substring(0, 20),
          warehouse: body.warehouseGuid,
          category: body.categoryGuid,
        });

        const response = await apiService.fetchStocks(body);

        Logger.debug('Stocks received', {
          count: response?.data?.stocks?.length,
          total: response?.data?.totalStocks,
        });

        if (response?.status && Array.isArray(response?.data?.stocks)) {
          const newStocks = response.data.stocks;
          setTotalStocks(response.data.totalStocks ?? 0);

          // ✅ If no stocks returned
          if (newStocks.length === 0 && pageNumber === 1) {
            setStockItems([]); // Clear list
            setPage(1);
            return; // stop further processing
          }

          setStockItems(prev =>
            pageNumber === 1 ? newStocks : [...prev, ...newStocks],
          );

          if (pageNumber === 1) {
            setPage(1);
          }
        } else {
          // ✅ When API doesn't return the expected structure
          setStockItems([]);
        }
      } catch (error) {
        if (error.name !== 'AbortError' && error.name !== 'CanceledError') {
          Logger.error('Fetch stocks error', error);
          // Better error handling with new API service
          if (error.isNetworkError) {
            Logger.warn('Network error fetching stocks');
          } else if (error.isTimeout) {
            Logger.warn('Stock fetch timed out');
          }
        } else {
          Logger.debug('Stock fetch cancelled');
        }
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [loading, loadingMore, searchQuery, selectedGuid, selectedWarehouse, selectedCategory, selectedGroup],
  );

  // Debounced search handler
  const handleSearchChange = useCallback(
    text => {
      setSearchQuery(text);

      // Clear previous timeout
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }

      // Debounce API call by 500ms
      searchTimeoutRef.current = setTimeout(() => {
        setPage(1);
        fetchStocks(1, {searchText: text});
      }, 500);
    },
    [fetchStocks],
  );

  // Handle infinite scroll with optimized conditions
  const handleEndReached = useCallback(() => {
    // Prevent multiple simultaneous requests
    if (loadingMore || loading) return;

    // Check if we've loaded all available items
    if (stockItems.length >= totalStocks) return;

    // Don't load more if we have very few items (likely an error state)
    if (stockItems.length === 0) return;

    setPage(prevPage => {
      const nextPage = prevPage + 1;
      fetchStocks(nextPage);
      return nextPage;
    });
  }, [loadingMore, loading, stockItems.length, totalStocks, fetchStocks]);

  // Initial fetch and cleanup
  useEffect(() => {
    fetchStocks(1);

    return () => {
      // Cancel any pending requests on unmount
      if (fetchAbortControllerRef.current) {
        fetchAbortControllerRef.current.abort();
      }
      // Clear search timeout on unmount
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  // Fetch stock filters once company is available
  useEffect(() => {
    const fetchFilters = async () => {
      if (!selectedGuid) return;
      try {
        const res = await apiService.fetchStockFilters(selectedGuid);
        // Expecting shape like { data: { warehouses: [], categories: [], groups: [] }, status: true }
        const payload = res?.data || res;
        setStockFilters(payload);
        console.log('📦 Stock Filters:', JSON.stringify(payload, null, 2));
      } catch (e) {
        console.log('❌ Stock Filters Fetch Error:', e?.message || e);
      }
    };
    fetchFilters();
  }, [selectedGuid]);

  const handleSelectWarehouse = item => {
    console.log('🔽 Selected Warehouse:', item ? JSON.stringify(item) : 'CLEARED');
    setSelectedWarehouse(item);
    setOpenDropdown(null);
    setPage(1);
    fetchStocks(1, {warehouse: item});
  };

  const handleSelectCategory = item => {
    console.log('🔽 Selected Category:', item ? JSON.stringify(item) : 'CLEARED');
    setSelectedCategory(item);
    setOpenDropdown(null);
    setPage(1);
    fetchStocks(1, {category: item});
  };

  const handleSelectGroup = item => {
    console.log('🔽 Selected Item Group:', item ? JSON.stringify(item) : 'CLEARED');
    setSelectedGroup(item);
    setOpenDropdown(null);
    setPage(1);
    fetchStocks(1, {group: item});
  };

  // Cleanup swipe rows on unmount
  useEffect(() => {
    return () => {
      if (openRowId && swipeRowRefs.current[openRowId]) {
        swipeRowRefs.current[openRowId].closeRow();
      }
    };
  }, [openRowId]);

  // Memoized render function to prevent unnecessary re-renders
  const renderStockItem = useCallback(
    ({item}) => (
      <SwipeRow
        leftOpenValue={110}
        rightOpenValue={-120}
        ref={ref => {
          if (ref) {
            swipeRowRefs.current[item.guid] = ref;
          }
        }}
        onRowOpen={() => handleRowOpen(item.guid)}
        onRowClose={() => handleRowClose(item.guid)}>
        <View style={styles.hiddenRow}>
          <View style={styles.leftAction}>
            <TouchableOpacity
              onPress={() => handleEdit(item.guid)}
              activeOpacity={0.7}
              style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={styles.actionButton}>
                <Feather name="edit-2" size={16} color="#444" />
              </View>
              <Text style={styles.actiontext}>Stock Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.rightAction}>
            <TouchableOpacity
              onPress={() => handleMovement(item)}
              activeOpacity={0.7}
              style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={styles.actionButton}>
                <Feather name="move" size={16} color="#444" />
              </View>
              <Text style={styles.actiontext}>Stock Transfer</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Pressable
          style={styles.stockCard}
          onPress={() => navigation.navigate('itemDetail', {item})}
          activeOpacity={0.7}>
          <View style={styles.cardContent}>
            <View style={styles.leftSection}>
              {/* <View style={styles.iconContainer}>
                <Feather name="box" size={20} color="#13A76D" />
              </View> */}
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
              </View>
            </View>

            <View style={styles.rightSection}>
              <Text style={styles.valueText}>
                ₹{Number(item.amount).toLocaleString('en-IN')}
              </Text>
              <Text style={styles.quantityText}>
                {item.currentQuantity} {item.unit}
              </Text>
            </View>
          </View>
        </Pressable>
      </SwipeRow>
    ),
    [handleEdit, handleMovement, navigation],
  );

  const renderShimmerRow = key => (
    <View key={key} style={styles.stockCard}>
      <View style={styles.cardContent}>
        <View style={styles.leftSection}>
          {/* <Shimmer
            style={{width: 36, height: 36, borderRadius: 18, marginRight: 10}}
            shimmerColors={["#E9EDF3", "#F4F7FB", "#E9EDF3"]}
          /> */}
          <View style={styles.productInfo}>
            <Shimmer
              style={{width: 160, height: 12, borderRadius: 6}}
              shimmerColors={["#E9EDF3", "#F4F7FB", "#E9EDF3"]}
            />
          </View>
        </View>
        <View style={styles.rightSection}>
          <Shimmer
            style={{width: 80, height: 12, borderRadius: 6, marginBottom: 6}}
            shimmerColors={["#E9EDF3", "#F4F7FB", "#E9EDF3"]}
          />
          <Shimmer
            style={{width: 60, height: 10, borderRadius: 6}}
            shimmerColors={["#E9EDF3", "#F4F7FB", "#E9EDF3"]}
          />
        </View>
      </View>
    </View>
  );

  const renderFooter = useCallback(() => {
    if (!loadingMore) return null;
    return (
      <View style={{paddingVertical: 8}}>
        {Array.from({length: 3}).map((_, i) => renderShimmerRow(`footer-${i}`))}
      </View>
    );
  }, [loadingMore]);

  return (
    <>
      <Header
        title={'Total Stock'}
        leftIcon={'chevron-left'}
        rightIcon={'plus'}
        rightIconColor="#6f7c97"
        onRightPress={() => setShowAddNewItemModal(true)}
        rightIconType="Feather"
        rightIcon2={Icons.ArrowUpDown}
        onRightPress2={() => setShowBulkTransferModal(true)}
        rightIcon2Size={18}
        showBackgroundContainer="true"
      />
      <View style={styles.container}>
        <View style={styles.section2}>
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
                onChangeText={handleSearchChange}
                editable={!loading}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity
                  style={styles.clearButton}
                  onPress={() => {
                    setSearchQuery('');
                    if (searchTimeoutRef.current) {
                      clearTimeout(searchTimeoutRef.current);
                    }
                    setPage(1);
                    fetchStocks(1, {searchText: ''}); // ✅ Fetch fresh data after clearing
                  }}>
                  <Feather name="x" size={18} color="#666" />
                </TouchableOpacity>
              )}
            </View>
          </View>

          <View style={styles.filterContainer}>
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() =>
                setOpenDropdown(prev =>
                  prev === 'warehouse' ? null : 'warehouse',
                )
              }
              disabled={!stockFilters}>
              <Text style={styles.filterText}>
                {selectedWarehouse?.name || 'Warehouse'}
              </Text>
              <Feather name="chevron-down" size={16} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.filterButton}
              onPress={() =>
                setOpenDropdown(prev =>
                  prev === 'category' ? null : 'category',
                )
              }
              disabled={!stockFilters}>
              <Text style={styles.filterText}>
                {selectedCategory?.name || 'Category'}
              </Text>
              <Feather name="chevron-down" size={16} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.filterButton}
              onPress={() =>
                setOpenDropdown(prev => (prev === 'group' ? null : 'group'))
              }
              disabled={!stockFilters}>
              <Text style={styles.filterText}>
                {selectedGroup?.name || 'Item Group'}
              </Text>
              <Feather name="chevron-down" size={16} color="#666" />
            </TouchableOpacity>
          </View>

          {openDropdown === 'warehouse' && (
            <View style={styles.dropdownPanel}>
              <FlatList
                removeClippedSubviews={false}
                data={
                  stockFilters?.warehouses ||
                  stockFilters?.data?.warehouses ||
                  []
                }
                keyExtractor={(item, idx) =>
                  item.guid?.toString?.() ||
                  item.id?.toString?.() ||
                  idx.toString()
                }
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleSelectWarehouse(item)}>
                    <Text style={styles.dropdownText}>{item.name}</Text>
                  </TouchableOpacity>
                )}
                ListFooterComponent={
                  <TouchableOpacity
                    style={[
                      styles.dropdownItem,
                      {borderTopWidth: 1, borderTopColor: '#eee'},
                    ]}
                    onPress={() => handleSelectWarehouse(null)}>
                    <Text style={[styles.dropdownText, {color: '#EF4444'}]}>
                      Clear
                    </Text>
                  </TouchableOpacity>
                }
              />
            </View>
          )}
          {openDropdown === 'category' && (
            <View style={styles.dropdownPanel}>
              <FlatList
                removeClippedSubviews={false}
                data={
                  stockFilters?.categories ||
                  stockFilters?.data?.categories ||
                  []
                }
                keyExtractor={(item, idx) =>
                  item.guid?.toString?.() ||
                  item.id?.toString?.() ||
                  idx.toString()
                }
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleSelectCategory(item)}>
                    <Text style={styles.dropdownText}>{item.name}</Text>
                  </TouchableOpacity>
                )}
                ListFooterComponent={
                  <TouchableOpacity
                    style={[
                      styles.dropdownItem,
                      {borderTopWidth: 1, borderTopColor: '#eee'},
                    ]}
                    onPress={() => handleSelectCategory(null)}>
                    <Text style={[styles.dropdownText, {color: '#EF4444'}]}>
                      Clear
                    </Text>
                  </TouchableOpacity>
                }
              />
            </View>
          )}
          {openDropdown === 'group' && (
            <View style={styles.dropdownPanel}>
              <FlatList
                data={
                  stockFilters?.groups ||
                  stockFilters?.itemGroups ||
                  stockFilters?.data?.groups ||
                  []
                }
                removeClippedSubviews={false}
                keyExtractor={(item, idx) =>
                  item.guid?.toString?.() ||
                  item.id?.toString?.() ||
                  idx.toString()
                }
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleSelectGroup(item)}>
                    <Text style={styles.dropdownText}>{item.name}</Text>
                  </TouchableOpacity>
                )}
                ListFooterComponent={
                  <TouchableOpacity
                    style={[
                      styles.dropdownItem,
                      {borderTopWidth: 1, borderTopColor: '#eee'},
                    ]}
                    onPress={() => handleSelectGroup(null)}>
                    <Text style={[styles.dropdownText, {color: '#EF4444'}]}>
                      Clear
                    </Text>
                  </TouchableOpacity>
                }
              />
            </View>
          )}
        </View>

        <View style={styles.section}>
          {stockItems.length === 0 && !loading ? (
            <View style={{paddingTop: 40, alignItems: 'center'}}>
              <Text style={{fontSize: 16, color: '#666'}}>No Stocks Found</Text>
            </View>
          ) : loading ? (
            <View style={{paddingHorizontal: 8, paddingTop: 12}}>
              {Array.from({length: 10}).map((_, i) =>
                renderShimmerRow(`init-${i}`),
              )}
            </View>
          ) : (
            <FlatList
              showsVerticalScrollIndicator={false}
              data={stockItems}
              renderItem={renderStockItem}
              keyExtractor={item => item.guid.toString()}
              contentContainerStyle={styles.listContainer}
              ListFooterComponent={renderFooter}
              onEndReachedThreshold={0.3}
              onEndReached={handleEndReached}
              removeClippedSubviews={false}
              maxToRenderPerBatch={20}
              updateCellsBatchingPeriod={50}
              initialNumToRender={20}
            />
          )}
        </View>
      </View>

      <StockMovementModal
        visible={movementModalVisible}
        onClose={handleCloseMovementModal}
        onTransfer={handleStockTransfer}
        item={selectedItem}
      />
      <EditStockModal
        visible={showEditStockModal}
        onClose={handleCloseEditStockModal}
        product={selectedProduct}
        onSave={handleSaveAdjustment}
      />
      <AddNewItemModal
        visible={showAddNewItemModal}
        onClose={() => setShowAddNewItemModal(false)}
        onSave={handleAddNewItem}
      />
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
    backgroundColor: Colors.backgroundColorPrimary,
  },
  section: {
    marginTop: 8,
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingTop: 12,
    paddingBottom: 10,
  },
  hiddenRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 80,
    marginBottom: 8,
    paddingHorizontal: 12,
    marginTop: 10,
  },
  leftAction: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightAction: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actiontext: {
    fontSize: 10,
    marginLeft: 8,
    color: '#111',
    fontWeight: '500',
  },
  stockCard: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 12,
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
    fontWeight: '400',
    color: '#FFF',
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  loadingContainer: {
    marginTop: 20,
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
    backgroundColor: '#fff',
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
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  productId: {
    fontSize: 10,
    color: '#667085',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  valueText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  quantityText: {
    fontSize: 10,
    color: '#667085',
  },
  searchContainer: {
    paddingHorizontal: 12,
    marginTop: 10,
    marginHorizontal: 8,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    minHeight: Platform.OS === 'ios' ? 44 : undefined,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    ...(Platform.OS === 'ios' && {
      paddingVertical: 8,
      fontSize: 16,
    }),
  },
  clearButton: {
    padding: 4,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#6F7C97',
    marginRight: 8,
  },
  dropdownPanel: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    marginHorizontal: 8,
    marginTop: 8,
    maxHeight: 280,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
    backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 13,
    color: '#111',
  },
});

export default TotalStockScreen;
