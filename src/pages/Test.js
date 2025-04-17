import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // For icons
import RNPickerSelect from 'react-native-picker-select'; // For dropdowns
import Colors from '../utils/Colors';

const TestScreen = () => {
  // State for form data
  const [formData, setFormData] = useState({
    type: 'Customer A',
    isOptional: true,
    selectedCustomer: null,
    email: '',
    phone: '',
    countryCode: '+91',
    address1: '',
    address2: '',
    products: [
      {
        name: 'Samsung Galaxy J7 Bluetooth Ear...',
        description: 'Testing 123',
        qty: 1,
        unitPrice: 5000,
        currency: 'INR',
      },
    ],
  });

  // Sample data for dropdowns
  const customers = [
    {label: 'John Doe', value: 'John Doe'},
    {label: 'John Doemastik', value: 'John Doemastik'},
  ];

  const countryCodes = [
    {label: '+91 (India)', value: '+91'},
    {label: '+1 (USA)', value: '+1'},
    {label: '+44 (UK)', value: '+44'},
  ];

  const currencies = [
    {label: 'INR', value: 'INR'},
    {label: 'USD', value: 'USD'},
    {label: 'GBP', value: 'GBP'},
  ];

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData({...formData, [field]: value});
  };

  // Handle product changes
  const handleProductChange = (index, field, value) => {
    const updatedProducts = [...formData.products];
    updatedProducts[index][field] = value;
    setFormData({...formData, products: updatedProducts});
  };

  // Add a new product
  const addProduct = () => {
    setFormData({
      ...formData,
      products: [
        ...formData.products,
        {name: '', description: '', qty: 1, unitPrice: 0, currency: 'INR'},
      ],
    });
  };

  // Remove a product
  const removeProduct = index => {
    const updatedProducts = formData.products.filter((_, i) => i !== index);
    setFormData({...formData, products: updatedProducts});
  };

  // Handle quantity change
  const updateQuantity = (index, increment) => {
    const updatedProducts = [...formData.products];
    const newQty = updatedProducts[index].qty + (increment ? 1 : -1);
    if (newQty >= 1) {
      updatedProducts[index].qty = newQty;
      setFormData({...formData, products: updatedProducts});
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Party Information Section */}
        <Text style={styles.sectionTitle}>Party Information</Text>
        <Text style={styles.subTitle}>Entry Mode</Text>

        {/* Type Dropdown */}
        <View style={styles.row}>
          <Text style={styles.label}>Type</Text>
          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Optional (Default)</Text>
            <Switch
              value={formData.isOptional}
              onValueChange={value => handleInputChange('isOptional', value)}
              trackColor={{false: '#767577', true: '#81b0ff'}}
              thumbColor={formData.isOptional ? '#4CAF50' : '#f4f3f4'}
            />
          </View>
        </View>
        <RNPickerSelect
          onValueChange={value => handleInputChange('type', value)}
          items={[
            {label: 'Customer A', value: 'Customer A'},
            {label: 'Customer B', value: 'Customer B'},
          ]}
          style={pickerSelectStyles}
          value={formData.type}
          placeholder={{}}
        />

        {/* Customer Search */}
        <Text style={styles.label}>Customer Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Search for customer..."
          placeholderTextColor="#888"
        />
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Add New Customer</Text>
        </TouchableOpacity>

        {/* Customer List */}
        {customers.map((customer, index) => (
          <TouchableOpacity
            key={index}
            style={styles.customerItem}
            onPress={() =>
              handleInputChange('selectedCustomer', customer.value)
            }>
            <Icon name="account-circle" size={24} color="#4CAF50" />
            <Text style={styles.customerText}>{customer.label}</Text>
          </TouchableOpacity>
        ))}

        {/* Personal Information */}
        <Text style={styles.subTitle}>Personal Information *optional</Text>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          value={formData.email}
          onChangeText={text => handleInputChange('email', text)}
        />

        {/* Phone with Country Code */}
        <View style={styles.row}>
          <RNPickerSelect
            onValueChange={value => handleInputChange('countryCode', value)}
            items={countryCodes}
            style={pickerSelectStyles}
            value={formData.countryCode}
            placeholder={{}}
          />
          <TextInput
            style={[styles.input, styles.phoneInput]}
            placeholder="**********"
            value={formData.phone}
            onChangeText={text => handleInputChange('phone', text)}
            keyboardType="phone-pad"
          />
        </View>

        {/* Address Fields */}
        <Text style={styles.label}>Address 1</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          value={formData.address1}
          onChangeText={text => handleInputChange('address1', text)}
        />
        <Text style={styles.label}>Address 2</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          value={formData.address2}
          onChangeText={text => handleInputChange('address2', text)}
        />

        {/* Product/Services Section */}
        <Text style={styles.sectionTitle}>Product/Services</Text>
        {formData.products.map((product, index) => (
          <View key={index} style={styles.productContainer}>
            {/* Product Selection */}
            <View style={styles.productRow}>
              <TextInput
                style={[styles.input, {flex: 1}]}
                placeholder="Select Product"
                value={product.name}
                onChangeText={text => handleProductChange(index, 'name', text)}
              />
              <TouchableOpacity onPress={() => removeProduct(index)}>
                <Icon name="close" size={24} color="#FF0000" />
              </TouchableOpacity>
            </View>

            {/* Product Description */}
            <Text style={styles.label}>Product Description</Text>
            <TextInput
              style={styles.input}
              placeholder=""
              value={product.description}
              onChangeText={text =>
                handleProductChange(index, 'description', text)
              }
            />

            {/* Quantity and Unit Price */}
            <View style={styles.quantityRow}>
              <Text style={styles.label}>Qty.</Text>
              <View style={styles.quantityControl}>
                <TouchableOpacity onPress={() => updateQuantity(index, false)}>
                  <Icon name="remove" size={20} color="#000" />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{product.qty}</Text>
                <TouchableOpacity onPress={() => updateQuantity(index, true)}>
                  <Icon name="add" size={20} color="#000" />
                </TouchableOpacity>
              </View>
              <Text style={styles.label}>Unit Price</Text>
              <TextInput
                style={[styles.input, styles.priceInput]}
                value={product.unitPrice.toString()}
                onChangeText={text =>
                  handleProductChange(index, 'unitPrice', parseFloat(text) || 0)
                }
                keyboardType="numeric"
              />
              <RNPickerSelect
                onValueChange={value =>
                  handleProductChange(index, 'currency', value)
                }
                items={currencies}
                style={pickerSelectStyles}
                value={product.currency}
                placeholder={{}}
              />
            </View>
          </View>
        ))}

        {/* Add Product Button */}
        <TouchableOpacity style={styles.addButton} onPress={addProduct}>
          <Text style={styles.addButtonText}>+ Add Product</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  scrollContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 16,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  addButton: {
    alignItems: 'center',
    marginBottom: 16,
  },
  addButtonText: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '600',
  },
  customerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  customerText: {
    fontSize: 16,
    color: Colors.black,
    marginLeft: 12,
  },
  phoneInput: {
    flex: 1,
    marginLeft: 12,
  },
  productContainer: {
    marginBottom: 16,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  quantityText: {
    fontSize: 16,
    color: Colors.black,
    marginHorizontal: 12,
  },
  priceInput: {
    width: 100,
    marginHorizontal: 8,
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    height: 40,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 12,
  },
  inputAndroid: {
    height: 40,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 12,
  },
});

export default TestScreen;
