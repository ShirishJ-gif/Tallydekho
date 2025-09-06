import React, {useState, useCallback, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../../../common/Header';
import Colors from '../../../../utils/Colors';

const ReorderQueueScreen = () => {
  const navigation = useNavigation();
  const [selectedItems, setSelectedItems] = useState(new Set(['1'])); // First item selected by default

  // Dummy data for reorder queue items
  const reorderItems = [
    {
      id: '1',
      name: 'Black JBL',
      productId: 'PRD-1002-ABC',
      onHand: '1392',
      suggestedQty: '2000',
      reorderPoint: 'DN-00045',
    },
    {
      id: '2',
      name: 'Black JBL',
      productId: 'PRD-1002-ABC',
      onHand: '856',
      suggestedQty: '1500',
      reorderPoint: 'DN-00046',
    },
    {
      id: '3',
      name: 'White JBL',
      productId: 'PRD-1003-XYZ',
      onHand: '432',
      suggestedQty: '1000',
      reorderPoint: 'DN-00047',
    },
  ];

  // State for editable input values - start with empty values
  const [inputValues, setInputValues] = useState({});

  const toggleItemSelection = useCallback(itemId => {
    setSelectedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  }, []);

  const handleInputChange = useCallback((itemId, field, value) => {
    setInputValues(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [field]: value,
      },
    }));
  }, []);

  const handleNewPurchaseOrder = useCallback(() => {
    const selectedItemIds = Array.from(selectedItems);
    const selectedItemsWithValues = selectedItemIds.map(id => ({
      id,
      ...inputValues[id],
      originalData: reorderItems.find(item => item.id === id),
    }));

    console.log('Creating purchase order for items:', selectedItemsWithValues);
    // Here you would typically navigate to purchase order creation or show a modal
    alert(
      `Creating purchase order for ${selectedItemIds.length} items with updated values`,
    );
  }, [selectedItems, inputValues]);

  const renderReorderItem = useCallback(
    ({item}) => {
      const isSelected = selectedItems.has(item.id);
      const currentInputValues = inputValues[item.id] || {
        onHand: '',
        suggestedQty: '',
        reorderPoint: '',
      };

      return (
        <View style={styles.itemCard}>
          {/* Product Header */}
          <View style={styles.productHeaderContainer}>
            <View style={styles.productHeader}>
              <View style={styles.itemIcon}>
                <Feather name="box" size={20} color="#16C47F" />
              </View>

              <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productId}>{item.productId}</Text>
              </View>
            </View>
          </View>

          {/* Quantity and Reorder Information */}
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <View style={styles.infoColumn}>
                <Text style={styles.infoLabel}>On-Hand</Text>
                <TextInput
                  style={styles.infoInput}
                  value={currentInputValues.onHand}
                  onChangeText={value =>
                    handleInputChange(item.id, 'onHand', value)
                  }
                  editable={true}
                  keyboardType="numeric"
                  placeholder={item.onHand}
                  placeholderTextColor="#999"
                />
              </View>
              <View style={styles.infoColumn}>
                <Text style={styles.infoLabel}>Suggested Qty *All</Text>
                <TextInput
                  style={styles.infoInput}
                  value={currentInputValues.suggestedQty}
                  onChangeText={value =>
                    handleInputChange(item.id, 'suggestedQty', value)
                  }
                  editable={true}
                  keyboardType="numeric"
                  placeholder={item.suggestedQty}
                  placeholderTextColor="#999"
                />
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoColumn}>
                <Text style={styles.infoLabel}>Reorder Point</Text>
                <TextInput
                  style={styles.infoInput}
                  value={currentInputValues.reorderPoint}
                  onChangeText={value =>
                    handleInputChange(item.id, 'reorderPoint', value)
                  }
                  editable={true}
                  placeholder={item.reorderPoint}
                  placeholderTextColor="#999"
                />
              </View>
              <View style={styles.infoColumn}>
                {/* Empty column for balance */}
              </View>
            </View>
          </View>

          {/* Action Checkbox */}
          <View style={styles.checkboxSection}>
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => toggleItemSelection(item.id)}
              activeOpacity={0.7}>
              <View
                style={[
                  styles.checkbox,
                  isSelected && styles.checkboxSelected,
                ]}>
                {isSelected && <Feather name="check" size={16} color="#FFF" />}
              </View>
              <Text style={styles.checkboxLabel}>Add to PO Basket</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    },
    [selectedItems, inputValues, toggleItemSelection, handleInputChange],
  );

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <Header
        title="Reorder Queue"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      {/* Reorder Items List */}
      <FlatList
        data={reorderItems}
        renderItem={renderReorderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        removeClippedSubviews={false}
      />

      {/* New Purchase Order Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.newPurchaseButton}
          onPress={handleNewPurchaseOrder}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>New Purchase order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingTop: 12,
    paddingBottom: 80, // Space for bottom button
  },
  itemCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  productHeaderContainer: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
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
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productId: {
    fontSize: 14,
    color: '#666',
  },
  infoSection: {
    marginBottom: 16,
    marginTop: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoColumn: {
    flex: 0.48,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 6,
  },
  infoInput: {
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: '#333',
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 36,
  },
  checkboxSection: {},
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#16C47F',
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  checkboxSelected: {
    backgroundColor: '#16C47F',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#8F939E',
    fontWeight: '400',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  newPurchaseButton: {
    backgroundColor: '#07624C',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ReorderQueueScreen;
