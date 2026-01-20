import React, {useState, useCallback, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Keyboard,
  ActivityIndicator,
  Platform,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';
import ModalStyles from '../../../../utils/ModalStyles';
import useKeyboardVisibility from '../../../../hooks/useKeyboardVisibility';
import { useInputNavigation } from './Components/inputNavigation';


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

  // Close all dropdowns helper
  const closeAllDropdowns = useCallback(() => {
    setShowDestinationDropdown(false);
  }, []);

  // Keyboard and scroll management
  const isKeyboardVisible = useKeyboardVisibility();
  const scrollViewRef = useRef(null);
  const [transferState, setTransferState] = useState('transfer'); // 'transfer', 'transferring', 'transferred'

  // Field names in order (main fields only, dynamic item fields handled separately)
  const fieldNames = [
    'searchQuery',
    'sourceWarehouse',
    'sourceRack',
    'destinationRack',
    'narration',
  ];

  // Use common input navigation hook
  const {
    getInputRef,
    getContainerRef,
    handleInputFocus,
    handleContainerLayout,
    clearInputRefs,
    getKeyboardType,
    handleSubmitEditing,
  } = useInputNavigation(fieldNames.length, scrollViewRef);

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

  const handleTransfer = useCallback(async () => {
    setTransferState('transferring');

    // Simulate API call
    setTimeout(() => {
      setTransferState('transferred');

      const transferData = {
        selectedItems,
        sourceWarehouse,
        sourceRack,
        destinationWarehouse,
        destinationRack,
        narration,
      };

      // Keep transferred state visible for 1.5 seconds, then transfer (parent will close with animation)
      setTimeout(() => {
        console.log('Bulk transfer data:', transferData);
        onTransfer(); // Parent will close modal, triggering animation
        
        // Clear all fields immediately
        setSourceWarehouse('');
        setSourceRack('');
        setDestinationWarehouse('Deltamas Logistics Center');
        setDestinationRack('');
        setNarration('');
        setSelectedItems([]);
        setSearchQuery('');
        setShowDestinationDropdown(false);
        
        // Clear all input refs
        clearInputRefs();
        
        // Reset state after a delay to allow animation to complete
        setTimeout(() => {
          setTransferState('transfer');
        }, 300);
      }, 1500);
    }, 1500);
  }, [
    selectedItems,
    sourceWarehouse,
    sourceRack,
    destinationWarehouse,
    destinationRack,
    narration,
    onTransfer,
    onClose,
  ]);

  const handleClose = useCallback(() => {
    if (transferState !== 'transferring') {
      setSourceWarehouse('');
      setSourceRack('');
      setDestinationWarehouse('Deltamas Logistics Center');
      setDestinationRack('');
      setNarration('');
      setSelectedItems([]);
      setSearchQuery('');
      setTransferState('transfer'); // Reset transfer state
      onClose();
    }
  }, [onClose, transferState]);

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


  return (
    <CustomAnimatedModal
      visible={visible}
      onClose={handleClose}
      showCloseButton={false}
      scrollable={true}
      statusBarTranslucent={true}
      maxHeight={isKeyboardVisible ? '90%' : '85%'}>
      {/* Header */}
      <View style={ModalStyles.header}>
        <Text style={ModalStyles.headerTitle}>Bulk Transfer</Text>
        <TouchableOpacity
          style={ModalStyles.closeButton}
          onPress={handleClose}
          disabled={transferState === 'transferring'}>
          <Feather name="x" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={ModalStyles.content}
        contentContainerStyle={ModalStyles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        nestedScrollEnabled={true}
        scrollEnabled={true}
        bounces={true}
        scrollEventThrottle={32}>
            {/* Item Name (SKU) */}
            <View 
              ref={getContainerRef(0)}
              onLayout={e => handleContainerLayout(0, e)}
              style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Item Name (SKU)</Text>
                <View style={ModalStyles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    ref={getInputRef(0)}
                    style={ModalStyles.searchInput}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder="Search items..."
                    placeholderTextColor="#8F939E"
                    autoCorrect={false}
                    autoCapitalize="none"
                    clearButtonMode="while-editing"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onFocus={() => handleInputFocus(0)}
                    onSubmitEditing={() => handleSubmitEditing(0, 1, 'next')}
                  />
                </View>

                {/* Search Results Dropdown */}
                {searchQuery.length > 0 && (
                  <View style={ModalStyles.searchResultsDropdown}>
                    <ScrollView
                      style={ModalStyles.searchResultsScroll}
                      showsVerticalScrollIndicator={false}
                      scrollEventThrottle={32}
                      bounces={true}>
                      {filteredProducts.map(product => (
                        <TouchableOpacity
                          key={product.id}
                          style={ModalStyles.searchResultItem}
                          activeOpacity={0.7}
                          onPress={() => handleItemSelect(product)}>
                          <View style={ModalStyles.searchResultContent}>
                            <Text style={ModalStyles.searchResultName}>
                              {product.name}
                            </Text>
                            <Text style={ModalStyles.searchResultId}>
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
                  <View style={ModalStyles.selectedItemsContainer}>
                    {selectedItems.map((item, index) => (
                      <View key={item.id} style={ModalStyles.selectedItemChip}>
                        <Text style={ModalStyles.chipText}>{item.name}</Text>
                        <TouchableOpacity
                          style={ModalStyles.removeChipButton}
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
              <View key={item.id} style={ModalStyles.section}>
                {/* Product Information Card */}
                <View style={ModalStyles.itemCard}>
                  <View style={ModalStyles.itemInfo}>
                    <View style={ModalStyles.itemIcon}>
                      <Feather name="box" size={20} color="#16C47F" />
                    </View>
                    <View style={ModalStyles.itemDetails}>
                      <Text style={ModalStyles.itemName}>{item.name}</Text>
                      <Text style={ModalStyles.itemId}>{item.productId}</Text>
                    </View>
                  </View>
                  <View style={ModalStyles.itemStatus}>
                    <Text
                      style={[
                        ModalStyles.statusText,
                        {color: item.statusColor || '#16C47F'},
                      ]}>
                      ▲ {item.status || 'In Stock'}
                    </Text>
                    <Text style={ModalStyles.stockQty}>
                      {item.quantity || '0 Stock'}
                    </Text>
                  </View>
                </View>

                <View style={ModalStyles.itemSection}>
                  <View style={ModalStyles.itemHeader}>
                    <Text style={ModalStyles.itemTitle}>{item.name}</Text>
                  </View>

                  <View style={ModalStyles.detailRow}>
                    <View style={ModalStyles.detailItem}>
                      <Text style={ModalStyles.detailLabel}>On-hand Qty</Text>
                      <TextInput
                        style={ModalStyles.textInput}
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
                    <View style={ModalStyles.detailItemLast}>
                      <Text style={ModalStyles.detailLabel}>
                        Batch / Serial Picker
                      </Text>
                      <TextInput
                        style={ModalStyles.textInput}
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
                  <View style={ModalStyles.detailItem}>
                    <Text style={ModalStyles.detailLabel}>
                      Quantity to Transfer{' '}
                      <Text style={ModalStyles.required}>*</Text>
                    </Text>
                    <View style={ModalStyles.quantityContainer}>
                      <TouchableOpacity
                        style={ModalStyles.quantityButton}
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
                        style={ModalStyles.quantityTextInput}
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
                        style={ModalStyles.quantityButton}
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
            <View style={{marginTop:10}}>
            <View 
              ref={getContainerRef(1)}
              onLayout={e => handleContainerLayout(1, e)}
              style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Source Warehouse</Text>
                <View style={ModalStyles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    ref={getInputRef(1)}
                    style={ModalStyles.searchInput}
                    value={sourceWarehouse}
                    onChangeText={handleSourceWarehouseChange}
                    placeholder="Search Warehouse"
                    placeholderTextColor="#8F939E"
                    autoCorrect={false}
                    autoCapitalize="none"
                    clearButtonMode="while-editing"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onFocus={() => handleInputFocus(1)}
                    onSubmitEditing={() => handleSubmitEditing(1, 2, 'next')}
                  />
                </View>
              </View>
            </View>
            </View>

            {/* Source Rack */}
            <View 
              ref={getContainerRef(2)}
              onLayout={e => handleContainerLayout(2, e)}
              style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Source Rack</Text>
                <View style={ModalStyles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    ref={getInputRef(2)}
                    style={ModalStyles.searchInput}
                    value={sourceRack}
                    onChangeText={handleSourceRackChange}
                    placeholder="Search Rack"
                    placeholderTextColor="#8F939E"
                    autoCorrect={false}
                    autoCapitalize="none"
                    clearButtonMode="while-editing"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onFocus={() => handleInputFocus(2)}
                    onSubmitEditing={() => handleSubmitEditing(2, 3, 'next')}
                  />
                </View>
              </View>
            </View>

            {/* Destination Warehouse */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>
                  Destination Warehouse{' '}
                  <Text style={ModalStyles.required}>* required</Text>
                </Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() => {
                    const newValue = !showDestinationDropdown;
                    closeAllDropdowns();
                    setShowDestinationDropdown(newValue);
                  }}>
                  <View style={ModalStyles.dropdownContent}>
                    <Feather name="home" size={16} color="#666" />
                    <Text
                      style={[
                        ModalStyles.dropdownText,
                        {marginLeft: 10},
                      ]}>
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
                  <View style={ModalStyles.dropdownList}>
                    <ScrollView
                      nestedScrollEnabled={true}
                      showsVerticalScrollIndicator={false}
                      bounces={false}>
                      {destinationWarehouses.map((warehouse, index) => (
                        <TouchableOpacity
                          key={index}
                          style={[
                            ModalStyles.dropdownItem,
                            destinationWarehouse === warehouse &&
                              ModalStyles.dropdownOptionSelected,
                            index === destinationWarehouses.length - 1 &&
                              ModalStyles.lastDropdownOption,
                          ]}
                          onPress={() =>
                            handleDestinationWarehouseSelect(warehouse)
                          }>
                          <Text
                            style={[
                              ModalStyles.dropdownItemText,
                              destinationWarehouse === warehouse &&
                                ModalStyles.dropdownOptionTextSelected,
                            ]}>
                            {warehouse}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>
            </View>

            {/* Destination Rack */}
            <View 
              ref={getContainerRef(3)}
              onLayout={e => handleContainerLayout(3, e)}
              style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Destination Rack</Text>
                <View style={ModalStyles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    ref={getInputRef(3)}
                    style={ModalStyles.searchInput}
                    value={destinationRack}
                    onChangeText={handleDestinationRackChange}
                    placeholder="Search Rack"
                    placeholderTextColor="#8F939E"
                    autoCorrect={false}
                    autoCapitalize="none"
                    clearButtonMode="while-editing"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onFocus={() => handleInputFocus(3)}
                    onSubmitEditing={() => handleSubmitEditing(3, 4, 'next')}
                  />
                </View>
              </View>
            </View>

            {/* Narration */}
            <View 
              ref={getContainerRef(4)}
              onLayout={e => handleContainerLayout(4, e)}
              style={[ModalStyles.section]}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Narration</Text>
                <TextInput
                  ref={getInputRef(4)}
                  style={[ModalStyles.textInput, ModalStyles.narrationInput]}
                  value={narration}
                  onChangeText={setNarration}
                  placeholder="-"
                  placeholderTextColor="#8F939E"
                  multiline
                  numberOfLines={3}
                  returnKeyType="done"
                  blurOnSubmit={true}
                  onFocus={() => handleInputFocus(4)}
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                />
              </View>
            </View>
      </ScrollView>

      {/* Action Buttons */}
      {!isKeyboardVisible && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.transferButton,
              transferState === 'transferring' && styles.transferringButton,
              transferState === 'transferred' && styles.transferredButton,
            ]}
            onPress={handleTransfer}
            disabled={transferState === 'transferring'}>
            {transferState === 'transferring' ? (
              <>
                <ActivityIndicator size="small" color={Colors.white} />
                <Text style={styles.transferButtonText}>Transferring...</Text>
              </>
            ) : transferState === 'transferred' ? (
              <>
                <Icon name="check" size={16} color={Colors.white} />
                <Text style={styles.transferButtonText}>Transferred</Text>
              </>
            ) : (
              <Text style={styles.transferButtonText}>Transfer</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'column',
    gap: 8,
  },
  transferButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#07624C',
    gap: 8,
  },
  transferringButton: {
    backgroundColor: '#059669',
  },
  transferredButton: {
    backgroundColor: '#059669',
  },
  transferButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  lastDropdownOption: {
    borderBottomWidth: 0,
  },
});

export default BulkTransferModal;
