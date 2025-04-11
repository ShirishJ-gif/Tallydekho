import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, FlatList} from 'react-native';
import {IconButton} from 'react-native-paper';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Colors from '../../utils/Colors';

const ProductServices = () => {
  const allWarehouses = [
    'Mumbai Warehouse',
    'Delhi Warehouse',
    'Banglore Warehouse',
  ];
  const allProducts = [
    'Samsung Galaxy J1 Bluetooth',
    'Black JBL portable Bluetooth Speaker',
  ];

  const [selectedWarehouse, setSelectedWarehouse] =
    useState('Mumbai Warehouse');
  const [warehouseDropdownVisible, setWarehouseDropdownVisible] =
    useState(false);
  const [warehouseSearchQuery, setWarehouseSearchQuery] = useState('');
  const [warehouses, setWarehouses] = useState(allWarehouses);

  const [selectedProducts, setSelectedProducts] = useState(
    'Samsung Galaxy J1 Bluetooth',
  );
  const [productDropdownVisible, setProductDropdownVisible] = useState(false);
  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [products, setProducts] = useState(allProducts);

  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState(1);
  const unitPrice = 5000;
  const maxDescriptionLength = 5000;

  const handleWarehouseSearch = query => {
    setWarehouseSearchQuery(query);
    setWarehouses(
      query.trim() === ''
        ? allWarehouses
        : allWarehouses.filter(name =>
            name.toLowerCase().includes(query.toLowerCase()),
          ),
    );
  };

  const handleAddNewWarehouse = () => {
    if (
      warehouseSearchQuery.trim() &&
      !allWarehouses.includes(warehouseSearchQuery.trim())
    ) {
      allWarehouses.push(warehouseSearchQuery.trim());
      setWarehouses([...allWarehouses]);
      setSelectedWarehouse(warehouseSearchQuery.trim());
      setWarehouseSearchQuery('');
    }
    setWarehouseDropdownVisible(false);
  };

  const handleProductSearch = query => {
    setProductSearchQuery(query);
    setProducts(
      query.trim() === ''
        ? allProducts
        : allProducts.filter(name =>
            name.toLowerCase().includes(query.toLowerCase()),
          ),
    );
  };

  const handleAddNewProducts = () => {
    if (
      productSearchQuery.trim() &&
      !allProducts.includes(productSearchQuery.trim())
    ) {
      allProducts.push(productSearchQuery.trim());
      setProducts([...allProducts]);
      setSelectedProducts(productSearchQuery.trim());
      setProductSearchQuery('');
    }
    setProductDropdownVisible(false);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Product/Services</Text>

      {/* Warehouse Dropdown */}
      <Text style={styles.subLabel}>Select Warehouse</Text>
      {/* Warehouse Name Dropdown */}
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => {
          if (warehouseDropdownVisible) {
            setWarehouseSearchQuery('');
            setWarehouses(allWarehouses);
          }
          setWarehouseDropdownVisible(!warehouseDropdownVisible);
        }}>
        <View style={styles.selectedWarehouseContainer}>
          <Feather
            name="home"
            size={20}
            color="#8F939E"
            style={styles.homeIcon}
          />
          <Text style={styles.selectedWarehouse}>{selectedWarehouse}</Text>
        </View>
        <Feather name="chevron-down" size={24} color="#8F939E" />
      </TouchableOpacity>

      {/* Dropdown List with Search */}
      {warehouseDropdownVisible && (
        <View style={styles.dropdownContainer}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Feather
              name="search"
              size={18}
              color="#8F939E"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchBar}
              placeholder="Search for recent transactions"
              placeholderTextColor="#8F939E"
              value={warehouseSearchQuery}
              onChangeText={handleWarehouseSearch}
            />
          </View>

          {/* Add New Product Button */}
          <TouchableOpacity
            style={styles.addNewWarehouse}
            onPress={handleAddNewWarehouse}>
            <AntDesign name="plus" size={20} color="#898E9A" />
            <Text style={styles.addNewWarehouseText}>Add New Product</Text>
          </TouchableOpacity>

          {/* Warehouse List */}
          <FlatList
            data={warehouses}
            scrollEnabled={false}
            keyExtractor={item => item}
            removeClippedSubviews={false}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setSelectedWarehouse(item);
                  setWarehouseDropdownVisible(false);
                }}>
                <View style={styles.dropdownItemContainer}>
                  <Feather
                    name="home"
                    size={20}
                    color="#8F939E"
                    style={styles.homeIcon}
                  />
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Product Dropdown */}
      <Text style={styles.subLabel}>Select Product</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => {
          if (productDropdownVisible) {
            setProductSearchQuery('');
            setProducts(allProducts);
          }
          setProductDropdownVisible(!productDropdownVisible);
        }}>
        <View style={styles.selectedWarehouseContainer}>
          {/* <Feather
            name="home"
            size={20}
            color="#8F939E"
            style={styles.homeIcon}
          /> */}
          <Text style={styles.selectedWarehouse}>{selectedProducts}</Text>
        </View>
        <Feather name="chevron-down" size={24} color="#8F939E" />
      </TouchableOpacity>

      {/* Dropdown List with Search */}
      {productDropdownVisible && (
        <View style={styles.dropdownContainer}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Feather
              name="search"
              size={18}
              color="#8F939E"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchBar}
              placeholder="Search for recent transactions"
              placeholderTextColor="#8F939E"
              value={productSearchQuery}
              onChangeText={handleProductSearch}
            />
          </View>

          {/* Product List */}
          <FlatList
            data={products}
            keyExtractor={item => item}
            scrollEnabled={false}
            removeClippedSubviews={false}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setSelectedProducts(item);
                  setProductDropdownVisible(false);
                }}>
                <View style={styles.dropdownItemContainer}>
                  <Feather
                    name="home"
                    size={20}
                    color="#8F939E"
                    style={styles.homeIcon}
                  />
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
          {/* Add New Product Button */}
          <TouchableOpacity
            style={styles.addNewWarehouse}
            onPress={handleAddNewProducts}>
            <AntDesign
              name="plus"
              size={20}
              color="#898E9A"
              style={{marginLeft: 5}}
            />

            <Text style={styles.addNewWarehouseText}>Add New Product</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Product Description */}
      <Text style={styles.subLabel}>Product Description</Text>
      <View style={styles.descriptionContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter description"
          value={description}
          onChangeText={setDescription}
          maxLength={maxDescriptionLength}
        />
        <Text style={styles.charCount}>
          {description.length}/{maxDescriptionLength}
        </Text>
      </View>

      {/* Quantity and Unit Price */}
      <View style={styles.row}>
        {/* Quantity Section */}
        <View>
          <Text style={styles.subLabel}>Qty.</Text>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              onPress={() => setQuantity(Math.max(1, quantity - 1))}>
              <IconButton icon="minus" size={20} />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
              <IconButton icon="plus" size={20} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Unit Price Section */}
        <View>
          <Text style={styles.subLabel}>Unit Price</Text>
          <View style={styles.unitPriceContainer}>
            <Text style={styles.unitPriceText}>
              ₹{unitPrice.toLocaleString()}
            </Text>
            <Feather name="chevron-down" size={24} color="#8F939E" />
            <Text style={styles.currencyText}>INR</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = {
  container: {
    padding: 16,
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginTop: 10,
  },
  label: {fontSize: 16, fontWeight: 'bold', marginBottom: 8},
  subLabel: {fontSize: 12, color: Colors.secondaryText, marginTop: 5},
  descriptionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
  },
  input: {flex: 1},
  charCount: {fontSize: 12, color: '#999'},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    width: 155,
    height: 50,
    marginTop: 5,
  },
  quantityText: {
    fontSize: 16,
    marginHorizontal: 10,
    color: Colors.secondaryText,
  },
  unitPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    width: 155,
    height: 50,
    marginTop: 5,
  },
  unitPriceText: {fontSize: 16, color: Colors.secondaryText},
  currencyText: {fontSize: 14, color: '#555'},
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 5,
    marginBottom: 10,
    marginTop: 10,
  },
  selectedWarehouse: {
    color: Colors.secondaryText,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchBar: {
    flex: 1,
    color: Colors.black,
  },
  dropdownContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 5,
    backgroundColor: Colors.white,
    marginBottom: 10,
    paddingBottom: 5,
  },
  searchBar: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    color: Colors.black,
  },
  addNewWarehouse: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomColor: Colors.border,
  },
  addNewWarehouseText: {
    color: Colors.secondaryText,
    marginLeft: 15,
  },
  dropdownItem: {
    padding: 10,
    borderBottomColor: Colors.border,
  },
  selectedWarehouseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  homeIcon: {
    marginRight: 8,
  },
  dropdownItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomColor: Colors.border,
  },
  dropdownItemText: {
    fontSize: 14,
    color: Colors.black,
  },
};

export default ProductServices;
