import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const StockMovementModal = ({visible, onClose, item}) => {
  const [sourceRack, setSourceRack] = useState('');
  const [destinationRack, setDestinationRack] = useState('');
  const [onHandQty, setOnHandQty] = useState('');
  const [batchSerial, setBatchSerial] = useState('');
  const [transferQty, setTransferQty] = useState('');
  const [narration, setNarration] = useState('');

  // Dropdown states
  const [showSourceRackDropdown, setShowSourceRackDropdown] = useState(false);
  const [showDestinationRackDropdown, setShowDestinationRackDropdown] =
    useState(false);
  const [showSourceWarehouseDropdown, setShowSourceWarehouseDropdown] =
    useState(false);
  const [
    showDestinationWarehouseDropdown,
    setShowDestinationWarehouseDropdown,
  ] = useState(false);

  // Dummy data for dropdowns
  const rackOptions = ['Rack A-01', 'Rack A-02', 'Rack A-03', 'Rack A-04'];
  const warehouseOptions = [
    'Deltamas Logistics Center',
    'Main Warehouse',
    'Secondary Storage',
    'Regional Hub',
  ];

  const handleTransfer = useCallback(() => {
    // Handle transfer logic here
    console.log('Transfer initiated:', {
      item,
      sourceRack,
      destinationRack,
      transferQty,
      narration,
    });
    onClose();
  }, [item, sourceRack, destinationRack, transferQty, narration, onClose]);

  const handleOutsidePress = useCallback(() => {
    onClose();
  }, [onClose]);

  // Dropdown handlers
  const handleRackSelect = useCallback((rack, isSource = true) => {
    if (isSource) {
      setSourceRack(rack);
      setShowSourceRackDropdown(false);
    } else {
      setDestinationRack(rack);
      setShowDestinationRackDropdown(false);
    }
  }, []);

  const handleWarehouseSelect = useCallback((warehouse, isSource = true) => {
    if (isSource) {
      setShowSourceWarehouseDropdown(false);
    } else {
      setShowDestinationWarehouseDropdown(false);
    }
  }, []);

  if (!item) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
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
            <Text style={styles.headerTitle}>Stock Transfer</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Feather name="x" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={false}
            scrollEventThrottle={16}>
            {/* Item Information Card */}
            <View style={styles.itemCard}>
              <View style={styles.itemInfo}>
                <View style={styles.itemIcon}>
                  <Feather name="box" size={20} color="#16C47F" />
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemId}>{item.productId}</Text>
                </View>
              </View>
              <View style={styles.itemStatus}>
                <Text style={[styles.statusText, {color: item.statusColor}]}>
                  ▲ {item.status}
                </Text>
                <Text style={styles.stockQty}>12 Stock</Text>
              </View>
            </View>

            {/* Source Details */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Source Warehouse</Text>
                <TouchableOpacity
                  style={styles.dropdownField}
                  onPress={() =>
                    setShowSourceWarehouseDropdown(!showSourceWarehouseDropdown)
                  }>
                  <Feather
                    name="home"
                    size={16}
                    color="#666"
                    style={styles.fieldIcon}
                  />
                  <Text style={styles.selectedText}>
                    Deltamas Logistics Center
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showSourceWarehouseDropdown && (
                  <View style={styles.dropdownList}>
                    {warehouseOptions.map((warehouse, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.dropdownItem}
                        onPress={() => handleWarehouseSelect(warehouse, true)}>
                        <Text style={styles.dropdownItemText}>{warehouse}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Source Rack</Text>
                <TouchableOpacity
                  style={styles.dropdownField}
                  onPress={() =>
                    setShowSourceRackDropdown(!showSourceRackDropdown)
                  }>
                  <Text
                    style={[
                      styles.dropdownText,
                      !sourceRack && styles.placeholderText,
                    ]}>
                    {sourceRack || 'Select rack'}
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showSourceRackDropdown && (
                  <View style={styles.dropdownList}>
                    {rackOptions.map((rack, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.dropdownItem}
                        onPress={() => handleRackSelect(rack, true)}>
                        <Text style={styles.dropdownItemText}>{rack}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={styles.rowGroup}>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>On-hand Qty</Text>
                  <TextInput
                    style={styles.textInput}
                    value={onHandQty}
                    onChangeText={setOnHandQty}
                    keyboardType="numeric"
                    placeholder="Enter quantity"
                    placeholderTextColor="#8F939E"
                  />
                </View>

                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>Batch / Serial Picker</Text>
                  <TextInput
                    style={styles.textInput}
                    value={batchSerial}
                    onChangeText={setBatchSerial}
                    placeholder="Enter batch number"
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>
            </View>

            {/* Destination Details */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Destination Warehouse (required)
                </Text>
                <TouchableOpacity
                  style={styles.dropdownField}
                  onPress={() =>
                    setShowDestinationWarehouseDropdown(
                      !showDestinationWarehouseDropdown,
                    )
                  }>
                  <Text style={styles.selectedText}>
                    Deltamas Logistics Center
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showDestinationWarehouseDropdown && (
                  <View style={styles.dropdownList}>
                    {warehouseOptions.map((warehouse, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.dropdownItem}
                        onPress={() => handleWarehouseSelect(warehouse, false)}>
                        <Text style={styles.dropdownItemText}>{warehouse}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={styles.rowGroup}>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>Destination Rack</Text>
                  <TouchableOpacity
                    style={styles.dropdownField}
                    onPress={() =>
                      setShowDestinationRackDropdown(
                        !showDestinationRackDropdown,
                      )
                    }>
                    <Text
                      style={[
                        styles.dropdownText,
                        !destinationRack && styles.placeholderText,
                      ]}>
                      {destinationRack || 'Select rack'}
                    </Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </TouchableOpacity>

                  {showDestinationRackDropdown && (
                    <View style={styles.dropdownList}>
                      {rackOptions.map((rack, index) => (
                        <TouchableOpacity
                          key={index}
                          style={styles.dropdownItem}
                          onPress={() => handleRackSelect(rack, false)}>
                          <Text style={styles.dropdownItemText}>{rack}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>
                    Quantity to Transfer (required)
                  </Text>
                  <TextInput
                    style={styles.textInput}
                    value={transferQty}
                    onChangeText={setTransferQty}
                    keyboardType="numeric"
                    placeholder="Enter transfer quantity"
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>
            </View>

            {/* Narration */}
            <View style={styles.section}>
              <Text style={styles.inputLabel}>Narration</Text>
              <TextInput
                style={[styles.textInput, styles.narrationInput]}
                value={narration}
                onChangeText={setNarration}
                multiline
                numberOfLines={3}
                placeholder="Enter transfer notes..."
                placeholderTextColor="#8F939E"
              />
            </View>
          </ScrollView>

          {/* Transfer Button */}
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
    maxHeight: '81%', // Reduced by 10% from 90%
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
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
    paddingBottom: 20, // Add padding at the bottom for the button
  },
  itemCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemIcon: {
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
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemId: {
    fontSize: 12,
    color: '#666',
  },
  itemStatus: {
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  stockQty: {
    fontSize: 12,
    color: '#666',
  },
  section: {
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 12,
  },
  rowGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  halfInputGroup: {
    flex: 0.48,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  selectedField: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  fieldIcon: {
    marginRight: 8,
  },
  selectedText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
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
    position: 'relative',
  },
  dropdownText: {
    fontSize: 14,
    color: '#666',
  },
  placeholderText: {
    color: '#8F939E',
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111111',
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
  },
  narrationInput: {
    height: 130,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  buttonContainer: {
    paddingHorizontal: 10,
    paddingVertical: 16,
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
  dropdownList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 4,
    maxHeight: 180,
    zIndex: 1000,
    elevation: 2,
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#111111',
  },
});

export default StockMovementModal;
