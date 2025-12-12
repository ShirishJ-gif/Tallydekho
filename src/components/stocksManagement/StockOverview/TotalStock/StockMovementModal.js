import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';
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

      const transferData = {
        item,
        sourceRack,
        destinationRack,
        transferQty,
        narration,
      };

      // Keep transferred state visible for 1.5 seconds, then transfer (parent will close with animation)
      setTimeout(() => {
        console.log('Transfer initiated:', transferData);
        onTransfer(); // Parent will close modal, triggering animation
        // Reset state after a delay to allow animation to complete
        setTimeout(() => {
          setTransferState('transfer');
          setSourceRack('');
          setDestinationRack('');
          setOnHandQty('');
          setBatchSerial('');
          setTransferQty('');
          setNarration('');
        }, 300);
      }, 1500);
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

  const handleClose = useCallback(() => {
    if (transferState !== 'transferring') {
      setTransferState('transfer');
      setSourceRack('');
      setDestinationRack('');
      setOnHandQty('');
      setBatchSerial('');
      setTransferQty('');
      setNarration('');
      onClose();
    }
  }, [onClose, transferState]);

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
    <CustomAnimatedModal
      visible={visible}
      onClose={handleClose}
      showCloseButton={false}
      scrollable={true}
      maxHeight={'82%'}
      statusBarTranslucent={true}>
      {/* Header */}
      <View style={ModalStyles.header}>
        <Text style={ModalStyles.headerTitle}>Stock Transfer</Text>
        <TouchableOpacity
          style={ModalStyles.closeButton}
          onPress={handleClose}
          disabled={transferState === 'transferring'}>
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
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  fieldIcon: {
    marginRight: 8,
  },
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
});

export default StockMovementModal;
