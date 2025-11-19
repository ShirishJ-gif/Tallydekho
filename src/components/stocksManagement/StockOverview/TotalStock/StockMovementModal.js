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
import CustomBottomButtons from '../../../common/CustomBottomButtons';
import ModalStyles from '../../../../utils/ModalStyles';

const StockMovementModal = ({visible, onClose, onTransfer, item}) => {
  const [sourceRack, setSourceRack] = useState('');
  const [destinationRack, setDestinationRack] = useState('');
  const [onHandQty, setOnHandQty] = useState('');
  const [batchSerial, setBatchSerial] = useState('');
  const [transferQty, setTransferQty] = useState('');
  const [narration, setNarration] = useState('');
  const [transferState, setTransferState] = useState('transfer'); // 'transfer', 'transferring', 'transferred'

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

  const handleTransfer = useCallback(async () => {
    setTransferState('transferring');

    // Simulate API call
    setTimeout(() => {
      setTransferState('transferred');
      setTimeout(() => {
        setTransferState('transfer');
        console.log('Transfer initiated:', {
          item,
          sourceRack,
          destinationRack,
          transferQty,
          narration,
        });
        onTransfer();
        onClose();
      }, 2000);
    }, 1500);
  }, [
    item,
    sourceRack,
    destinationRack,
    transferQty,
    narration,
    onTransfer,
    onClose,
  ]);

  const handleOutsidePress = useCallback(() => {
    // Reset state when closing
    setTransferState('transfer');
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
        style={ModalStyles.modalOverlay}
        activeOpacity={1}
        onPress={handleOutsidePress}>
        <TouchableOpacity
          style={ModalStyles.modalContainer}
          activeOpacity={1}
          onPress={() => {}}>
          {/* Header */}
          <View style={ModalStyles.header}>
            <Text style={ModalStyles.headerTitle}>Stock Transfer</Text>
            <TouchableOpacity style={ModalStyles.closeButton} onPress={onClose}>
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
            {/* Item Information Card */}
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
                  style={[ModalStyles.statusText, {color: item.statusColor}]}>
                  ▲ {item.status}
                </Text>
                <Text style={ModalStyles.stockQty}>12 Stock</Text>
              </View>
            </View>

            {/* Source Details */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Source Warehouse</Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() =>
                    setShowSourceWarehouseDropdown(!showSourceWarehouseDropdown)
                  }>
                  <View style={{flexDirection:'row'}}>
                    <Feather
                      name="home"
                      size={16}
                      color="#666"
                      style={styles.fieldIcon}
                    />
                    <Text style={ModalStyles.dropdownText}>
                      Deltamas Logistics Center
                    </Text>
                  </View>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showSourceWarehouseDropdown && (
                  <View style={ModalStyles.dropdownList}>
                    {warehouseOptions.map((warehouse, index) => (
                      <TouchableOpacity
                        key={index}
                        style={ModalStyles.dropdownItem}
                        onPress={() => handleWarehouseSelect(warehouse, true)}>
                        <Text style={ModalStyles.dropdownItemText}>
                          {warehouse}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Source Rack</Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() =>
                    setShowSourceRackDropdown(!showSourceRackDropdown)
                  }>
                  <Text
                    style={[
                      ModalStyles.dropdownText,
                      !sourceRack && ModalStyles.placeholderText,
                    ]}>
                    {sourceRack || 'Select rack'}
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showSourceRackDropdown && (
                  <View style={ModalStyles.dropdownList}>
                    {rackOptions.map((rack, index) => (
                      <TouchableOpacity
                        key={index}
                        style={ModalStyles.dropdownItem}
                        onPress={() => handleRackSelect(rack, true)}>
                        <Text style={ModalStyles.dropdownItemText}>{rack}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={ModalStyles.rowGroup}>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>On-hand Qty</Text>
                  <TextInput
                    style={ModalStyles.textInput}
                    value={onHandQty}
                    onChangeText={setOnHandQty}
                    keyboardType="numeric"
                    placeholder="Enter quantity"
                    placeholderTextColor="#8F939E"
                  />
                </View>

                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>
                    Batch / Serial Picker
                  </Text>
                  <TextInput
                    style={ModalStyles.textInput}
                    value={batchSerial}
                    onChangeText={setBatchSerial}
                    placeholder="Enter batch no."
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>
            </View>

            {/* Destination Details */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>
                  Destination Warehouse (required)
                </Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() =>
                    setShowDestinationWarehouseDropdown(
                      !showDestinationWarehouseDropdown,
                    )
                  }>
                  <Text style={ModalStyles.dropdownText}>
                    Deltamas Logistics Center
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showDestinationWarehouseDropdown && (
                  <View style={ModalStyles.dropdownList}>
                    {warehouseOptions.map((warehouse, index) => (
                      <TouchableOpacity
                        key={index}
                        style={ModalStyles.dropdownItem}
                        onPress={() => handleWarehouseSelect(warehouse, false)}>
                        <Text style={ModalStyles.dropdownItemText}>
                          {warehouse}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={ModalStyles.rowGroup}>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>Destination Rack</Text>
                  <TouchableOpacity
                    style={ModalStyles.dropdownField}
                    onPress={() =>
                      setShowDestinationRackDropdown(
                        !showDestinationRackDropdown,
                      )
                    }>
                    <Text
                      style={[
                        ModalStyles.dropdownText,
                        !destinationRack && ModalStyles.placeholderText,
                      ]}>
                      {destinationRack || 'Select rack'}
                    </Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </TouchableOpacity>

                  {showDestinationRackDropdown && (
                    <View style={ModalStyles.dropdownList}>
                      {rackOptions.map((rack, index) => (
                        <TouchableOpacity
                          key={index}
                          style={ModalStyles.dropdownItem}
                          onPress={() => handleRackSelect(rack, false)}>
                          <Text style={ModalStyles.dropdownItemText}>
                            {rack}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>
                    Quantity to Transfer (required)
                  </Text>
                  <TextInput
                    style={ModalStyles.textInput}
                    value={transferQty}
                    onChangeText={setTransferQty}
                    keyboardType="numeric"
                    placeholder="Enter quantity"
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>
            </View>

            {/* Narration */}
            <View style={ModalStyles.section}>
              <Text style={ModalStyles.inputLabel}>Narration</Text>
              <TextInput
                style={[ModalStyles.textInput, ModalStyles.narrationInput]}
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
          <CustomBottomButtons
            onSave={handleTransfer}
            saveState={transferState}
            saveButtonText="Transfer"
            savingText="Transferring..."
            savedText="Transferred"
            showCancel={false}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fieldIcon: {
    marginRight: 8,
  },
});

export default StockMovementModal;
