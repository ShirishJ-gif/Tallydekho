import React, {useState, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Keyboard,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const BulkTransferModal = ({visible, onClose, onTransfer}) => {
  const [sourceWarehouse, setSourceWarehouse] = useState('');
  const [sourceRack, setSourceRack] = useState('');
  const [destinationWarehouse, setDestinationWarehouse] = useState(
    'Deltamas Logistics Center',
  );
  const [destinationRack, setDestinationRack] = useState('');
  const [narration, setNarration] = useState('');

  // Item search functionality
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);

  // Destination warehouse dropdown
  const [showDestinationDropdown, setShowDestinationDropdown] = useState(false);
  const destinationWarehouses = [
    'Deltamas Logistics Center',
    'Central Distribution Hub',
    'North Regional Warehouse',
    'South Regional Warehouse',
  ];

  // Keyboard state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  // Available products from TotalStockScreen
  const availableProducts = [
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
      quantity: '20 items',
      status: 'In Stock',
      statusColor: '#16C47F',
      statusIcon: '•',
    },
  ];

  const filteredProducts = availableProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleItemSelect = product => {
    if (selectedItems.find(item => item.id === product.id)) {
      // Remove item if already selected
      setSelectedItems(selectedItems.filter(item => item.id !== product.id));
    } else {
      // Add item if not selected with initialized fields
      const newItem = {
        ...product,
        onHandQty: '',
        batchSerial: '',
        transferQty: '',
      };
      setSelectedItems([...selectedItems, newItem]);
    }
    setSearchQuery('');
  };

  const removeSelectedItem = itemId => {
    setSelectedItems(selectedItems.filter(item => item.id !== itemId));
  };

  const handleTransfer = useCallback(() => {
    console.log('Bulk transfer data:', {
      selectedItems,
      sourceWarehouse,
      sourceRack,
      destinationWarehouse,
      destinationRack,
      narration,
    });
    onTransfer();
  }, [
    selectedItems,
    sourceWarehouse,
    sourceRack,
    destinationWarehouse,
    destinationRack,
    narration,
    onTransfer,
  ]);

  const handleOutsidePress = useCallback(() => {
    onClose();
  }, [onClose]);

  const handleClose = useCallback(() => {
    setSourceWarehouse('');
    setSourceRack('');
    setDestinationWarehouse('Deltamas Logistics Center');
    setDestinationRack('');
    setNarration('');
    setSelectedItems([]);
    setSearchQuery('');
    onClose();
  }, [onClose]);

  const handleSourceWarehouseChange = useCallback(text => {
    setSourceWarehouse(text);
  }, []);

  const handleSourceRackChange = useCallback(text => {
    setSourceRack(text);
  }, []);

  const handleDestinationRackChange = useCallback(text => {
    setDestinationRack(text);
  }, []);

  const handleDestinationWarehouseSelect = useCallback(warehouse => {
    setDestinationWarehouse(warehouse);
    setShowDestinationDropdown(false);
  }, []);

  // Keyboard event listeners
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidShowListener?.remove();
      keyboardDidHideListener?.remove();
    };
  }, []);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
      statusBarTranslucent={true}
      hardwareAccelerated={true}>
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={handleOutsidePress}>
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={() => {}}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Bulk Transfer</Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <Feather name="x" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            bounces={false}
            scrollEventThrottle={16}
            removeClippedSubviews={false}
            nestedScrollEnabled={true}
            overScrollMode="never"
            decelerationRate="normal"
            snapToAlignment="start">
            {/* Item Name (SKU) */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Item Name (SKU)</Text>
                <View style={styles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    style={styles.searchInput}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder="Search items..."
                    placeholderTextColor="#8F939E"
                    autoCorrect={false}
                    autoCapitalize="none"
                    clearButtonMode="while-editing"
                  />
                </View>

                {/* Search Results Dropdown */}
                {searchQuery.length > 0 && (
                  <View style={styles.searchResultsDropdown}>
                    <ScrollView
                      style={styles.searchResultsScroll}
                      showsVerticalScrollIndicator={false}
                      nestedScrollEnabled={true}
                      scrollEventThrottle={16}
                      bounces={false}
                      removeClippedSubviews={false}
                      keyboardShouldPersistTaps="always">
                      {filteredProducts.map(product => (
                        <TouchableOpacity
                          key={product.id}
                          style={styles.searchResultItem}
                          activeOpacity={0.7}
                          onPress={() => handleItemSelect(product)}>
                          <View style={styles.searchResultContent}>
                            <Text style={styles.searchResultName}>
                              {product.name}
                            </Text>
                            <Text style={styles.searchResultId}>
                              {product.productId}
                            </Text>
                          </View>
                          {selectedItems.find(
                            item => item.id === product.id,
                          ) && (
                            <Feather name="check" size={20} color="#16C47F" />
                          )}
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}

                {/* Selected Items Chips */}
                {selectedItems.length > 0 && (
                  <View style={styles.selectedItemsContainer}>
                    {selectedItems.map((item, index) => (
                      <View key={item.id} style={styles.selectedItemChip}>
                        <Text style={styles.chipText}>{item.name}</Text>
                        <TouchableOpacity
                          style={styles.removeChipButton}
                          onPress={() => removeSelectedItem(item.id)}>
                          <Feather name="x" size={18} color="#13A76D" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Dynamic Item Cards based on selected items */}
            {selectedItems.map((item, index) => (
              <View key={item.id} style={styles.section}>
                <View style={styles.itemSection}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.itemTitle}>{item.name}</Text>
                  </View>

                  <View style={styles.detailRow}>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>On-hand Qty</Text>
                      <TextInput
                        style={styles.textInput}
                        value={item.onHandQty || ''}
                        onChangeText={value => {
                          const updatedItems = selectedItems.map(selectedItem =>
                            selectedItem.id === item.id
                              ? {...selectedItem, onHandQty: value}
                              : selectedItem,
                          );
                          setSelectedItems(updatedItems);
                        }}
                        placeholder="Enter quantity"
                        placeholderTextColor="#8F939E"
                        keyboardType="numeric"
                      />
                    </View>
                    <View style={styles.detailItemLast}>
                      <Text style={styles.detailLabel}>
                        Batch / Serial Picker
                      </Text>
                      <TextInput
                        style={styles.textInput}
                        value={item.batchSerial || ''}
                        onChangeText={value => {
                          const updatedItems = selectedItems.map(selectedItem =>
                            selectedItem.id === item.id
                              ? {...selectedItem, batchSerial: value}
                              : selectedItem,
                          );
                          setSelectedItems(updatedItems);
                        }}
                        placeholder="Enter batch/serial"
                        placeholderTextColor="#8F939E"
                      />
                    </View>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>
                      Quantity to Transfer{' '}
                      <Text style={styles.required}>**required</Text>
                    </Text>
                    <View style={styles.quantityInputContainer}>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => {
                          const current = parseInt(item.transferQty) || 0;
                          const updatedItems = selectedItems.map(selectedItem =>
                            selectedItem.id === item.id
                              ? {
                                  ...selectedItem,
                                  transferQty: Math.max(
                                    0,
                                    current - 1,
                                  ).toString(),
                                }
                              : selectedItem,
                          );
                          setSelectedItems(updatedItems);
                        }}>
                        <Feather name="minus" size={16} color="#666" />
                      </TouchableOpacity>
                      <TextInput
                        style={styles.quantityTextInput}
                        value={item.transferQty}
                        onChangeText={value => {
                          // Only allow numeric input and empty string
                          if (value === '' || /^\d+$/.test(value)) {
                            const updatedItems = selectedItems.map(
                              selectedItem =>
                                selectedItem.id === item.id
                                  ? {...selectedItem, transferQty: value}
                                  : selectedItem,
                            );
                            setSelectedItems(updatedItems);
                          }
                        }}
                        placeholder="0"
                        placeholderTextColor="#8F939E"
                        keyboardType="numeric"
                      />
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => {
                          const current = parseInt(item.transferQty) || 0;
                          const updatedItems = selectedItems.map(selectedItem =>
                            selectedItem.id === item.id
                              ? {
                                  ...selectedItem,
                                  transferQty: (current + 1).toString(),
                                }
                              : selectedItem,
                          );
                          setSelectedItems(updatedItems);
                        }}>
                        <Feather name="plus" size={16} color="#666" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}

            {/* Source Warehouse */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Source Warehouse</Text>
                <View style={styles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    style={styles.searchInput}
                    value={sourceWarehouse}
                    onChangeText={handleSourceWarehouseChange}
                    placeholder="Search Warehouse"
                    placeholderTextColor="#8F939E"
                    autoCorrect={false}
                    autoCapitalize="none"
                    clearButtonMode="while-editing"
                  />
                </View>
              </View>
            </View>

            {/* Source Rack */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Source Rack</Text>
                <View style={styles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    style={styles.searchInput}
                    value={sourceRack}
                    onChangeText={handleSourceRackChange}
                    placeholder="Search Rack"
                    placeholderTextColor="#8F939E"
                    autoCorrect={false}
                    autoCapitalize="none"
                    clearButtonMode="while-editing"
                  />
                </View>
              </View>
            </View>

            {/* Destination Warehouse */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Destination Warehouse{' '}
                  <Text style={styles.required}>*required</Text>
                </Text>
                <TouchableOpacity
                  style={styles.dropdownField}
                  onPress={() =>
                    setShowDestinationDropdown(!showDestinationDropdown)
                  }>
                  <View style={styles.dropdownContent}>
                    <Feather name="home" size={16} color="#666" />
                    <Text style={styles.dropdownText}>
                      {destinationWarehouse}
                    </Text>
                  </View>
                  <Feather
                    name={
                      showDestinationDropdown ? 'chevron-up' : 'chevron-down'
                    }
                    size={16}
                    color="#666"
                  />
                </TouchableOpacity>

                {/* Dropdown Options */}
                {showDestinationDropdown && (
                  <View style={styles.dropdownOptions}>
                    {destinationWarehouses.map((warehouse, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.dropdownOption,
                          destinationWarehouse === warehouse &&
                            styles.dropdownOptionSelected,
                        ]}
                        onPress={() =>
                          handleDestinationWarehouseSelect(warehouse)
                        }>
                        <Text
                          style={[
                            styles.dropdownOptionText,
                            destinationWarehouse === warehouse &&
                              styles.dropdownOptionTextSelected,
                          ]}>
                          {warehouse}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Destination Rack */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Destination Rack</Text>
                <View style={styles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    style={styles.searchInput}
                    value={destinationRack}
                    onChangeText={handleDestinationRackChange}
                    placeholder="Search Rack"
                    placeholderTextColor="#8F939E"
                    autoCorrect={false}
                    autoCapitalize="none"
                    clearButtonMode="while-editing"
                  />
                </View>
              </View>
            </View>

            {/* Narration */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Narration</Text>
                <TextInput
                  style={styles.narrationInput}
                  value={narration}
                  onChangeText={setNarration}
                  placeholder="-"
                  placeholderTextColor="#8F939E"
                  multiline
                  numberOfLines={3}
                />
              </View>
            </View>
          </ScrollView>

          {/* Action Buttons */}
          {!isKeyboardVisible && (
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.transferButton}
                onPress={handleTransfer}>
                <Feather
                  name="check"
                  size={20}
                  color="#FFF"
                  style={styles.buttonIcon}
                />
                <Text style={styles.transferButtonText}>Transferred</Text>
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginBottom: 4,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  required: {
    color: '#8F939E',
    fontWeight: '400',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 0,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
    justifyContent: 'center',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#111111',
    paddingVertical: 0,
    paddingHorizontal: 0,
    textAlignVertical: 'center',
    includeFontPadding: false,
    textDecorationLine: 'none',
    textDecorationStyle: 'solid',
  },
  searchResultsDropdown: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    maxHeight: 150,
    marginTop: 8,
    zIndex: 1000,
  },
  searchResultsScroll: {
    maxHeight: 150,
  },
  searchResultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchResultContent: {
    flex: 1,
  },
  searchResultName: {
    fontSize: 14,
    color: '#111111',
    fontWeight: '500',
  },
  searchResultId: {
    fontSize: 12,
    color: '#8F939E',
    marginTop: 2,
  },
  selectedItemsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    justifyContent: 'space-between',
  },
  selectedItemChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#16C47F',
    marginTop: 8,
    width: '49%',
  },
  chipText: {
    fontSize: 12,
    color: '#16C47F',
    marginRight: 4,
    fontWeight: '500',
    flex: 1,
  },
  removeChipButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#111111',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
    textDecorationLine: 'none',
    textDecorationStyle: 'solid',
  },
  quantityTextInput: {
    flex: 1,
    fontSize: 14,
    color: '#111111',
    textAlign: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    textDecorationLine: 'none',
    textDecorationStyle: 'solid',
  },
  itemSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailItem: {
    flex: 1,
    marginRight: 12,
  },
  detailItemLast: {
    flex: 1,
    marginRight: 0,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 6,
  },
  dropdownField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
  },
  dropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dropdownText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  dropdownOptions: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 4,
    maxHeight: 200,
    zIndex: 1000,
    elevation: 2,
  },
  dropdownOption: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownOptionSelected: {
    backgroundColor: '#F0F2F9',
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#666',
  },
  dropdownOptionTextSelected: {
    color: '#07624C',
    fontWeight: '500',
  },
  narrationInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111111',
    borderWidth: 1,
    borderColor: Colors.border,
    height: 80,
    textAlignVertical: 'top',
    marginBottom: 8,
    includeFontPadding: false,
    textDecorationLine: 'none',
    textDecorationStyle: 'solid',
  },
  buttonContainer: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  transferButton: {
    backgroundColor: '#07624C',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    marginRight: 8,
  },
  transferButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  quantityInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
    overflow: 'hidden',
  },
  quantityButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});

export default BulkTransferModal;
