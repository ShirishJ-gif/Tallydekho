import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';

const TransferStockModal = ({visible, onClose}) => {
  const [quantity, setQuantity] = useState(0);
  const [reason, setReason] = useState('');
  const [products] = useState([
    'Samsung Galaxy J1 Bluetooth',
    'Earphone',
    'Charger',
    'Cable',
  ]);
  const [selectedProducts, setSelectedProducts] = useState([
    'Samsung Galaxy J1 Bluetooth',
    'Earphone',
  ]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchText, setSearchText] = useState('');

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 0 ? prev - 1 : 0));

  const toggleProduct = product => {
    if (!selectedProducts.includes(product)) {
      setSelectedProducts([...selectedProducts, product]);
    }
    setShowDropdown(false);
  };

  const removeProduct = product => {
    setSelectedProducts(selectedProducts.filter(p => p !== product));
  };
  const filteredProducts = products.filter(product =>
    product.toLowerCase().includes(searchText.toLowerCase()),
  );


  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Transfer Stock</Text>

          <View style={styles.row}>
            <View style={styles.iconInputContainer}>
              <Icon
                name="location-outline"
                size={20}
                color="#8F939E"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.inputWithIcon}
                placeholder="From warehouse"
                placeholderTextColor="#8F939E"
              />
            </View>
            <View style={styles.iconInputContainer}>
              <Icon
                name="location-outline"
                size={20}
                color="#8F939E"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.inputWithIcon}
                placeholder="To warehouse"
                placeholderTextColor="#8F939E"
              />
            </View>
          </View>

          <Text style={styles.label}>Select Product</Text>

          <TouchableOpacity
            style={styles.productDropdown}
            onPress={() => setShowDropdown(!showDropdown)}
            activeOpacity={0.8}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.tagRow}>
                {selectedProducts.length > 0 ? (
                  selectedProducts.map((product, index) => (
                    <View style={styles.tag} key={index}>
                      <Text style={styles.tagText}>{product}</Text>
                      <TouchableOpacity onPress={() => removeProduct(product)}>
                        <Icon name="close" size={14} color="#000" />
                      </TouchableOpacity>
                    </View>
                  ))
                ) : (
                  <Text style={styles.placeholderText}>Select Product</Text>
                )}
              </View>
            </ScrollView>
            <Icon name="chevron-down" size={20} color="#333" />
          </TouchableOpacity>

          {showDropdown && (
            <View style={styles.dropdownList}>
              <TextInput
                placeholder="Search product"
                placeholderTextColor="#8F939E"
                style={styles.searchInput}
                value={searchText}
                onChangeText={setSearchText}
              />
              <ScrollView style={{maxHeight: 150}}>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => toggleProduct(product)}
                      style={styles.dropdownItem}>
                      <Text>{product}</Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text style={styles.noResultText}>No matching products</Text>
                )}
              </ScrollView>
            </View>
          )}

          <Text style={styles.label}>Qty.</Text>
          <View style={styles.qtyBox}>
            <TouchableOpacity onPress={decrement}>
              <Icon name="remove" size={20} color="#6F7C97" />
            </TouchableOpacity>

            <Text style={styles.qtyValue}>{quantity}</Text>

            <TouchableOpacity onPress={increment}>
              <Icon name="add" size={20} color="#6F7C97" />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Transfer Reason</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            placeholderTextColor="#8F939E"
            placeholder="Describe the item or service, including quantity, rate, and any special notes."
            value={reason}
            onChangeText={setReason}
            maxLength={1000}
          />

          <TouchableOpacity style={styles.submitBtn} onPress={onClose}>
            <Text style={styles.submitBtnText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default TransferStockModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    width: '100%',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: '#F4F5FA',
    padding: 16,
    maxHeight: '90%',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconInputContainer: {
    flex: 0.48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  inputIcon: {
    marginRight: 8,
  },
  inputWithIcon: {
    flex: 1,
    height: 40,
  },
  label: {
    fontSize: 12,
    fontWeight: '400',
    marginVertical: 8,
    color: '#8F939E',
  },
  productDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginVertical: 8,
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },

  noResultText: {
    padding: 10,
    color: '#888',
    textAlign: 'center',
  },

  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 16,
    marginRight: 8,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    gap: 6,
  },

  placeholderText: {
    color: '#8F939E',
    fontSize: 14,
  },
  tagText: {
    fontSize: 13,
    marginRight: 6,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 12,
  },
  qtyBtnText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  qtyValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  textArea: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    textAlignVertical: 'top',
    padding: 10,
    height: 120,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  submitBtn: {
    backgroundColor: '#07624C',
    paddingVertical: 12,
    borderRadius: 8,
  },
  submitBtnText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});
