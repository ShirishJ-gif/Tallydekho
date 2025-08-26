import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
} from 'react-native';
import Header from '../../../common/Header';
import GeneralSettings from './GeneralSettings';
import WarehouseSettings from './WarehouseSettings';
import ItemsSettings from './ItemsSettings';
import AlertSettings from './AlertSettings';
import AddWarehouseModal from './AddWarehouseModal';
import Colors from '../../../../utils/Colors';

const StockSettings = ({navigation}) => {
  const [isWarehouseModalVisible, setIsWarehouseModalVisible] = useState(false);
  const [newWarehouse, setNewWarehouse] = useState(null);

  const handleSave = () => {
    // Handle save logic here
    console.log('Saving stock settings...');
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const handleWarehouseSave = warehouse => {
    setNewWarehouse(warehouse);
    setIsWarehouseModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Header
        title="Stock Settings"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <GeneralSettings />
        <WarehouseSettings
          onAddWarehouse={() => setIsWarehouseModalVisible(true)}
          newWarehouse={newWarehouse}
        />
        <ItemsSettings />
        <AlertSettings />
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      {/* Add Warehouse Modal */}
      <AddWarehouseModal
        visible={isWarehouseModalVisible}
        onClose={() => setIsWarehouseModalVisible(false)}
        onSave={handleWarehouseSave}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 140, // Increased padding for bottom buttons (2 rows + spacing)
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 12,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#07624C',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F7F9FC',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default StockSettings;
