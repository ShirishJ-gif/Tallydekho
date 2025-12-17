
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
        rightOpenValue={-130}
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
            <View style={styles.filterButtonWrapper}>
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
              {openDropdown === 'warehouse' && (
                <View style={styles.dropdownCard}>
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
                    renderItem={({item, index}) => {
                      const data =
                        stockFilters?.warehouses ||
                        stockFilters?.data?.warehouses ||
                        [];
                      const isLastItem = index === data.length - 1;
                      return (
                        <TouchableOpacity
                          style={[
                            styles.dropdownItem,
                            isLastItem && styles.lastDropdownItem,
                          ]}
                          onPress={() => handleSelectWarehouse(item)}>
                          <Text style={styles.dropdownText}>{item.name}</Text>
                        </TouchableOpacity>
                      );
                    }}
                    ListFooterComponent={
                      <TouchableOpacity
                        style={[
                          styles.dropdownItem,
                          styles.lastDropdownItem,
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
            </View>

            <View style={styles.filterButtonWrapper}>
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
              {openDropdown === 'category' && (
                <View style={styles.dropdownCard}>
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
                    renderItem={({item, index}) => {
                      const data =
                        stockFilters?.categories ||
                        stockFilters?.data?.categories ||
                        [];
                      const isLastItem = index === data.length - 1;
                      return (
                        <TouchableOpacity
                          style={[
                            styles.dropdownItem,
                            isLastItem && styles.lastDropdownItem,
                          ]}
                          onPress={() => handleSelectCategory(item)}>
                          <Text style={styles.dropdownText}>{item.name}</Text>
                        </TouchableOpacity>
                      );
                    }}
                    ListFooterComponent={
                      <TouchableOpacity
                        style={[
                          styles.dropdownItem,
                          styles.lastDropdownItem,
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
            </View>

            <View style={styles.filterButtonWrapper}>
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
              {openDropdown === 'group' && (
                <View style={styles.dropdownCard}>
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
                    showsVerticalScrollIndicator={false}
                    renderItem={({item, index}) => {
                      const data =
                        stockFilters?.groups ||
                        stockFilters?.itemGroups ||
                        stockFilters?.data?.groups ||
                        [];
                      const isLastItem = index === data.length - 1;
                      return (
                        <TouchableOpacity
                          style={[
                            styles.dropdownItem,
                            isLastItem && styles.lastDropdownItem,
                          ]}
                          onPress={() => handleSelectGroup(item)}>
                          <Text style={styles.dropdownText}>{item.name}</Text>
                        </TouchableOpacity>
                      );
                    }}
                    ListFooterComponent={
                      <TouchableOpacity
                        style={[
                          styles.dropdownItem,
                          styles.lastDropdownItem,
                          {borderTopWidth: 1, borderTopColor: Colors.border},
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
          </View>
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
    paddingHorizontal: 8,
    zIndex: 10,
  },
  filterButtonWrapper: {
    flex: 1,
    position: 'relative',
    zIndex: 10,
    marginHorizontal: 4,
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
  dropdownCard: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 6,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    maxHeight: 280,
    overflow: 'hidden',
    zIndex: 10,
   
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
    borderBottomColor: Colors.border,
    backgroundColor: '#fff',
  },
  lastDropdownItem: {
    borderBottomWidth: 0,
  },
  dropdownText: {
    fontSize: 13,
    color: '#111',
  },
});

export default TotalStockScreen;
