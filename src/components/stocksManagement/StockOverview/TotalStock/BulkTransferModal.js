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
import CustomBottomButtons from '../../../common/CustomBottomButtons';
import ModalStyles from '../../../../utils/ModalStyles';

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
  const [transferState, setTransferState] = useState('transfer'); // 'transfer', 'transferring', 'transferred'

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
      setTimeout(() => {
        setTransferState('transfer');
        console.log('Bulk transfer data:', {
          selectedItems,
          sourceWarehouse,
          sourceRack,
          destinationWarehouse,
          destinationRack,
          narration,
        });
        onTransfer();
        onClose();
      }, 2000);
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

  const handleOutsidePress = useCallback(() => {
    // Reset state when closing
    setTransferState('transfer');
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
    setTransferState('transfer'); // Reset transfer state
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
        style={ModalStyles.modalOverlay}
        activeOpacity={1}
        onPress={handleOutsidePress}>
        <TouchableOpacity
          style={ModalStyles.modalContainer}
          activeOpacity={1}
          onPress={() => {}}>
          {/* Header */}
          <View style={ModalStyles.header}>
            <Text style={ModalStyles.headerTitle}>Bulk Transfer</Text>
            <TouchableOpacity
              style={ModalStyles.closeButton}
              onPress={handleClose}>
              <Feather name="x" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={ModalStyles.content}
            contentContainerStyle={ModalStyles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={true}
            scrollEventThrottle={32}>
            {/* Item Name (SKU) */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Item Name (SKU)</Text>
                <View style={ModalStyles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    style={ModalStyles.searchInput}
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
                      <Text style={ModalStyles.required}>**required</Text>
                    </Text>
                    <View style={ModalStyles.quantityInputContainer}>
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
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Source Warehouse</Text>
                <View style={ModalStyles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    style={ModalStyles.searchInput}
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
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Source Rack</Text>
                <View style={ModalStyles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    style={ModalStyles.searchInput}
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
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>
                  Destination Warehouse{' '}
                  <Text style={ModalStyles.required}>* required</Text>
                </Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() =>
                    setShowDestinationDropdown(!showDestinationDropdown)
                  }>
                  <View style={ModalStyles.dropdownContent}>
                    <View style={{flexDirection: 'row'}}>
                      <Feather name="home" size={16} color="#666" />
                      <Text
                        style={[ModalStyles.dropdownText, {marginLeft: 10}]}>
                        {destinationWarehouse}
                      </Text>
                    </View>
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
                  <View style={ModalStyles.dropdownOptions}>
                    {destinationWarehouses.map((warehouse, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          ModalStyles.dropdownOption,
                          destinationWarehouse === warehouse &&
                            ModalStyles.dropdownOptionSelected,
                        ]}
                        onPress={() =>
                          handleDestinationWarehouseSelect(warehouse)
                        }>
                        <Text
                          style={[
                            ModalStyles.dropdownOptionText,
                            destinationWarehouse === warehouse &&
                              ModalStyles.dropdownOptionTextSelected,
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
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Destination Rack</Text>
                <View style={ModalStyles.searchContainer}>
                  <Feather name="search" size={16} color="#8F939E" />
                  <TextInput
                    style={ModalStyles.searchInput}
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
            <View style={[ModalStyles.section]}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Narration</Text>
                <TextInput
                  style={[ModalStyles.textInput, ModalStyles.narrationInput]}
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
            <CustomBottomButtons
              onSave={handleTransfer}
              saveState={transferState}
              saveButtonText="Transfer"
              savingText="Transferring..."
              savedText="Transferred"
              showCancel={false}
            />
          )}
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default BulkTransferModal;
