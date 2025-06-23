// import React, {useState} from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Switch,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import Colors from '../../utils/Colors';
// import CustomSwitch from '../common/CustomSwitch';
// import CustomBottomButton from '../common/BottomButton';

// const AddProductModal = ({visible, onClose}) => {
//   const [qty, setQty] = useState('');
//   const [unit, setUnit] = useState('KG');
//   const [unitPrice, setUnitPrice] = useState('');
//   const [currency, setCurrency] = useState('INR');
//   const [discount, setDiscount] = useState('');
//   const [isFlatDiscount, setIsFlatDiscount] = useState(true);
//   const [subtotal, setSubtotal] = useState('₹125,000');

//   return (
//     <>
//       <Modal visible={visible} transparent animationType="slide">
//         <ScrollView>
//           <View style={styles.backdrop}>
//             <View style={styles.modal}>
//               <Text style={styles.header}>Add Product</Text>
//               <Text style={styles.subtext}>Fill The Form For Information</Text>

//               <TouchableOpacity style={styles.barcodeBtn}>
//                 <Text style={styles.scanText}>Scan Barcode</Text>
//                 <Icon name="scan" size={20} />
//               </TouchableOpacity>

//               <Text style={styles.label}>Product Name</Text>
//               <TextInput
//                 placeholder="Search Product"
//                 style={styles.input}
//                 placeholderTextColor="#999"
//               />

//               <View style={styles.row}>
//                 <View style={styles.smallInput}>
//                   <Text style={styles.label}>QTY.</Text>
//                   <TextInput
//                     style={styles.input}
//                     keyboardType="numeric"
//                     value={qty}
//                     onChangeText={setQty}
//                   />
//                 </View>
//                 <View style={styles.smallInput}>
//                   <Text style={styles.label}>Unit</Text>
//                   <TextInput
//                     style={styles.input}
//                     value={unit}
//                     onChangeText={setUnit}
//                   />
//                 </View>
//                 <View style={styles.smallInput}>
//                   <Text style={styles.label}>Unit Price</Text>
//                   <TextInput
//                     style={styles.input}
//                     value={unitPrice}
//                     onChangeText={setUnitPrice}
//                   />
//                 </View>
//                 <View style={styles.smallInput}>
//                   <Text style={styles.label}>Currency</Text>
//                   <TextInput
//                     style={styles.input}
//                     value={currency}
//                     onChangeText={setCurrency}
//                   />
//                 </View>
//               </View>

//               <Text style={styles.label}>Warehouse</Text>
//               <View style={styles.inputWithIcon}>
//                 <Icon name="home-outline" size={20} style={styles.iconLeft} />
//                 <TextInput
//                   placeholder="Deltamas Logistics Center"
//                   style={styles.input}
//                   placeholderTextColor="#999"
//                 />
//               </View>

//               <Text style={styles.label}>Discounts</Text>
//               <View style={styles.discountRow}>
//                 <TextInput
//                   style={[styles.input, {flex: 1}]}
//                   keyboardType="numeric"
//                   value={discount}
//                   onChangeText={setDiscount}
//                 />
//                 <Text style={{marginHorizontal: 10}}>%</Text>
//                 <CustomSwitch />
//                 <Text style={{marginLeft: 10}}>Flat</Text>
//               </View>

//               <Text style={styles.label}>Tax</Text>
//               <TextInput
//                 placeholder="GST ₹5,000 18% INR6000.00"
//                 style={styles.input}
//                 placeholderTextColor="#999"
//               />
//             </View>
//           </View>
//         </ScrollView>
//         <CustomBottomButton
//           onPress={onClose}
//           buttonText="Save & Use"
//           buttonColor="#07624C"
//           textColor="#FFFFFF"
//           showSecondButton={true}
//           secondButtonText="Save"
//           // secondButtonColor="#F7F9FC"
//         />
//       </Modal>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   backdrop: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//     justifyContent: 'flex-end',
//   },
//   modal: {
//     backgroundColor: '#fff',
//     paddingHorizontal: 20,
//     paddingTop: 16,
//     paddingBottom: 24,
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     maxHeight: '85%',
//   },
//   header: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   subtext: {
//     color: 'gray',
//     marginBottom: 16,
//     fontSize: 13,
//   },
//   label: {
//     marginTop: 12,
//     marginBottom: 6,
//     fontSize: 13,
//     fontWeight: '500',
//     color: '#333',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 14,
//     backgroundColor: '#F9F9F9',
//     color: '#000',
//   },
//   row: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: 10,
//   },
//   smallInput: {
//     width: '48%',
//     marginBottom: 10,
//   },
//   inputWithIcon: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 10,
//     backgroundColor: '#F9F9F9',
//     paddingLeft: 36,
//     paddingRight: 12,
//     paddingVertical: 10,
//   },
//   iconLeft: {
//     position: 'absolute',
//     left: 12,
//     color: '#888',
//   },
//   barcodeBtn: {
//     backgroundColor: '#E8EFF6',
//     padding: 12,
//     marginVertical: 12,
//     borderRadius: 10,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   scanText: {
//     fontWeight: '600',
//     fontSize: 14,
//     color: '#000',
//   },
//   discountRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 6,
//     gap: 10,
//   },
//   subtotalRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//     paddingTop: 10,
//     borderTopWidth: 1,
//     borderTopColor: Colors.border,
//   },
//   subtotalValue: {
//     color: '#0A8F52',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
// });

// export default AddProductModal;

// Good one

// import React, {useState} from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import Colors from '../../utils/Colors';
// import CustomSwitch from '../common/CustomSwitch';
// import CustomBottomButton from '../common/BottomButton';

// const AddProductModal = ({visible, onClose}) => {
//   const [qty, setQty] = useState('');
//   const [unit, setUnit] = useState('KG');
//   const [unitPrice, setUnitPrice] = useState('');
//   const [currency, setCurrency] = useState('INR');
//   const [discount, setDiscount] = useState('');
//   const [isFlatDiscount, setIsFlatDiscount] = useState(true);
//   const [subtotal, setSubtotal] = useState('₹125,000');

//   const [showUnitDropdown, setShowUnitDropdown] = useState(false);
//   const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

//   return (
//     <Modal visible={visible} transparent animationType="slide">
//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         style={styles.backdrop}>
//         <View style={styles.modal}>
//           <ScrollView showsVerticalScrollIndicator={false}>
//             <Text style={styles.header}>Add Product</Text>
//             <Text style={styles.subtext}>Fill The Form For Information</Text>

//             <TouchableOpacity
//               style={styles.barcodeBtn}
//               onPress={() => {
//                 /* TODO: Implement scanner */
//               }}>
//               <Text style={styles.scanText}>Scan Barcode</Text>
//               <Icon name="scan" size={20} />
//             </TouchableOpacity>

//             <Text style={styles.label}>Product Name</Text>
//             <TextInput
//               placeholder="Search Product"
//               style={styles.input}
//               placeholderTextColor="#8F939E"
//             />

//             <View style={styles.row}>
//               <View style={styles.smallInput}>
//                 <Text style={styles.label}>QTY. & Unit</Text>

//                 <View style={styles.qtyUnitBox}>
//                   {/* QTY Input (Left Side) */}
//                   <TextInput
//                     style={styles.qtyInput}
//                     placeholder="199"
//                     placeholderTextColor="#8F939E"
//                     keyboardType="numeric"
//                     value={qty}
//                     onChangeText={setQty}
//                   />

//                   {/* Divider */}
//                   <View style={styles.verticalDivider} />

//                   {/* Unit Dropdown (Right Side) */}
//                   <TouchableOpacity
//                     style={styles.unitSection}
//                     onPress={() => setShowUnitDropdown(!showUnitDropdown)}>
//                     <Text style={styles.unitText}>{unit || 'KG'}</Text>
//                     <Icon
//                       name="chevron-down-outline"
//                       size={16}
//                       color="#8F939E"
//                     />
//                   </TouchableOpacity>
//                 </View>

//                 {/* Unit Dropdown Modal or Popover */}
//                 {showUnitDropdown && (
//                   <View style={styles.dropdownMenu}>
//                     {['KG', 'Litre', 'Box'].map(item => (
//                       <TouchableOpacity
//                         key={item}
//                         style={styles.dropdownItem}
//                         onPress={() => {
//                           setUnit(item);
//                           setShowUnitDropdown(false);
//                         }}>
//                         <Text>{item}</Text>
//                       </TouchableOpacity>
//                     ))}
//                   </View>
//                 )}
//               </View>
//               <View style={styles.smallInput}>
//                 <Text style={styles.label}>Unit Price</Text>

//                 <View style={styles.qtyUnitBox}>
//                   {/* Unit Price Input */}
//                   <TextInput
//                     style={styles.qtyInput}
//                     placeholder="₹5,000"
//                     placeholderTextColor="#8F939E"
//                     keyboardType="numeric"
//                     value={unitPrice}
//                     onChangeText={setUnitPrice}
//                   />

//                   {/* Divider */}
//                   <View style={styles.verticalDivider} />

//                   {/* Currency Dropdown */}
//                   <TouchableOpacity
//                     style={styles.unitSection}
//                     onPress={() =>
//                       setShowCurrencyDropdown(!showCurrencyDropdown)
//                     }>
//                     <Text style={styles.unitText}>{currency}</Text>
//                     <Icon
//                       name="chevron-down-outline"
//                       size={16}
//                       color="#8F939E"
//                     />
//                   </TouchableOpacity>
//                 </View>

//                 {/* Dropdown Menu */}
//                 {showCurrencyDropdown && (
//                   <View style={styles.dropdownMenu}>
//                     {['INR', 'USD', 'EUR'].map(item => (
//                       <TouchableOpacity
//                         key={item}
//                         style={styles.dropdownItem}
//                         onPress={() => {
//                           setCurrency(item);
//                           setShowCurrencyDropdown(false);
//                         }}>
//                         <Text>{item}</Text>
//                       </TouchableOpacity>
//                     ))}
//                   </View>
//                 )}
//               </View>
//             </View>

//             <Text style={styles.label}>Warehouse</Text>
//             <View style={styles.inputWithIcon}>
//               <Icon name="home-outline" size={20} style={styles.iconLeft} />
//               <TextInput
//                 placeholder="Deltamas Logistics Center"
//                 style={[styles.input1, {paddingLeft: 0}]}
//                 placeholderTextColor="#8F939E"
//               />
//             </View>

//             <Text style={styles.label}>Discounts</Text>
//             <View style={styles.discountRow}>
//               {/* TextInput */}
//               <TextInput
//                 style={[styles.input1, {flex: 1}]}
//                 keyboardType="numeric"
//                 placeholder="20"
//                 placeholderTextColor="#8F939E"
//                 value={discount}
//                 onChangeText={setDiscount}
//               />

//               {/* Vertical Line */}
//               <View
//                 style={{
//                   width: 1,
//                   height: 24,
//                   backgroundColor: '#ccc',
//                   marginHorizontal: 8,
//                 }}
//               />
//               {/* % Label */}
//               <Text style={{color: '#8F939E', marginHorizontal: 4}}>%</Text>

//               {/* Switch */}
//               <CustomSwitch
//                 value={isFlatDiscount}
//                 onValueChange={setIsFlatDiscount}
//               />

//               {/* Label */}
//               <Text style={{marginLeft: 6, color: '#8F939E'}}>
//                 {isFlatDiscount ? 'Flat' : 'Percentage'}
//               </Text>
//             </View>

//             <Text style={styles.label}>Tax</Text>
//             <TextInput
//               placeholder="GST ₹5,000 18% INR6000.00"
//               style={styles.input}
//               placeholderTextColor="#999"
//             />

//             {/* <Text style={styles.label}>Tax</Text>

//             <View style={styles.taxContainer}>
//               <TouchableOpacity style={styles.gstSection}>
//                 <Text style={styles.gstText}>GST</Text>
//                 <Icon name="chevron-down-outline" size={16} color="#8F939E" />
//               </TouchableOpacity>
//               <View style={styles.verticalDivider} />
//               <Text style={styles.taxInfo}>₹5,000 18%</Text>
//               <View style={styles.verticalDivider} />
//               <Text style={styles.taxAmount}>INR6000.00</Text>
//             </View> */}

//             <View style={styles.subtotalRow}>
//               <Text style={styles.label2}>Subtotal</Text>
//               <Text style={styles.subtotalValue}>{subtotal}</Text>
//             </View>
//           </ScrollView>
//         </View>
//       </KeyboardAvoidingView>
//       <CustomBottomButton
//         onPress={onClose}
//         buttonText="Save & Use"
//         buttonColor="#07624C"
//         textColor="#FFFFFF"
//         showSecondButton={true}
//         secondButtonText="Save"
//       />
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   backdrop: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//     justifyContent: 'flex-end',
//   },
//   modal: {
//     // backgroundColor: '#f7f7f7',
//     backgroundColor: '#F4F5FA',
//     paddingHorizontal: 20,
//     paddingTop: 16,
//     paddingBottom: 0,
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     maxHeight: '85%',
//   },
//   header: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   subtext: {
//     color: 'gray',
//     marginBottom: 16,
//     fontSize: 13,
//   },
//   label: {
//     marginTop: 12,
//     marginBottom: 6,
//     fontSize: 13,
//     fontWeight: '400',
//     color: '#8F939E',
//   },
//   label2: {
//     fontSize: 13,
//     fontWeight: '500',
//     color: '#333',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 14,
//     backgroundColor: '#fff',
//     color: '#000',
//   },
//   input1: {
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     fontSize: 14,
//     backgroundColor: '#fff',
//     color: '#000',
//   },
//   row: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: 10,
//   },
//   smallInput: {
//     flex: 1,
//     minWidth: '45%',
//     marginHorizontal: 4,
//     marginVertical: 8,
//   },

//   label: {
//     fontSize: 12,
//     color: '#999',
//     marginBottom: 4,
//   },

//   qtyUnitBox: {
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//     overflow: 'hidden',
//   },

//   qtyInput: {
//     flex: 1,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 14,
//     color: '#333',
//   },

//   verticalDivider: {
//     width: 1,
//     backgroundColor: '#ccc',
//     marginVertical: 8,
//   },

//   unitSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 10,
//     paddingVertical: 10,
//   },

//   unitText: {
//     fontSize: 14,
//     color: '#8F939E',
//     marginRight: 4,
//   },

//   dropdownMenu: {
//     position: 'absolute',
//     top: 80, // adjust based on your layout
//     right: 10,
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     zIndex: 1000,
//     elevation: 5,
//   },

//   dropdownItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   inputWithIcon: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 10,
//     backgroundColor: '#fff',
//     paddingLeft: 36,
//     paddingRight: 12,
//     paddingVertical: 10,
//   },
//   iconLeft: {
//     position: 'absolute',
//     left: 12,
//     color: '#888',
//   },
//   barcodeBtn: {
//     backgroundColor: '#E8EFF6',
//     padding: 12,
//     marginVertical: 12,
//     borderRadius: 10,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   scanText: {
//     fontWeight: '600',
//     fontSize: 14,
//     color: '#000',
//     marginRight: 10, // space between text and icon
//   },
//   discountRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   subtotalRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//     paddingTop: 10,
//     borderTopWidth: 1,
//     marginBottom: 16,
//     borderTopColor: Colors.border,
//   },
//   subtotalValue: {
//     color: '#0A8F52',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },

//   // taxContainer: {
//   //   flexDirection: 'row',
//   //   alignItems: 'center',
//   //   backgroundColor: '#fff',
//   //   borderRadius: 12,
//   //   paddingHorizontal: 12,
//   //   paddingVertical: 12,
//   //   borderWidth: 1,
//   //   borderColor: Colors.border,
//   //   marginTop: 8,
//   // },

//   // gstSection: {
//   //   flexDirection: 'row',
//   //   alignItems: 'center',
//   // },

//   // gstText: {
//   //   color: 'green',
//   //   fontWeight: '500',
//   //   marginRight: 4,
//   // },

//   // verticalDivider: {
//   //   width: 1,
//   //   height: 20,
//   //   backgroundColor: '#ccc',
//   //   marginHorizontal: 10,
//   // },

//   // taxInfo: {
//   //   color: '#8F939E',
//   //   fontSize: 14,
//   // },

//   // taxAmount: {
//   //   color: '#8F939E',
//   //   fontSize: 14,
//   //   marginLeft: 4,
//   // },
// });

// export default AddProductModal;

//optimized one

import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomSwitch from '../common/CustomSwitch';
import CustomBottomButton from '../common/BottomButton';

const AddProductModal = ({visible, onClose}) => {
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('KG');
  const [unitPrice, setUnitPrice] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [discount, setDiscount] = useState('');
  const [isFlatDiscount, setIsFlatDiscount] = useState(true);
  const [subtotal] = useState('₹125,000');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedWarehouse, setSelectedWarehouse] = useState('');
  const [isWarehouseDropdownVisible, setWarehouseDropdownVisible] =
    useState(false);

  const warehouseList = [
    'Deltamas Logistics Center',
    'Alpha Distribution Hub',
    'MegaCorp Warehouse',
    'QuickShip Depot',
    'City Central Storage',
  ];


  const [showUnitDropdown, setShowUnitDropdown] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

  const units = ['KG', 'Litre', 'Box'];
  const currencies = ['INR', 'USD', 'EUR'];

  const [productSearch, setProductSearch] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showProductDropdown, setShowProductDropdown] = useState(false);

  const productList = [
    'Apple iPhone 14 Pro',
    'Samsung Galaxy S23',
    'Sony WH-1000XM5 Headphones',
    'Dell XPS 13 Laptop',
    'Apple MacBook Air M2',
    'Canon EOS R10 Camera',
    'Nike Air Max 270',
    'Adidas Ultraboost',
    'Logitech MX Master 3 Mouse',
    'HP Envy 6055e Printer',
    'Amazon Echo Dot (5th Gen)',
    'Lenovo ThinkPad X1 Carbon',
    'Bose SoundLink Revolve+',
    'Asus ROG Strix G15',
    'Samsung 4K Smart TV 55"',
    'JBL Flip 6 Bluetooth Speaker',
    'Google Pixel 7',
    'Realme Narzo 60x',
    'Xiaomi Mi Smart Band 7',
    'OnePlus Nord CE 3 Lite',
  ];
  
  // const filteredProduct = productList.filter(name =>
  //   name.toLowerCase().includes(searchQuery.toLowerCase()),
  // );

  const renderDropdown = (
    items,
    selectedValue,
    onSelect,
    showDropdown,
    setShowDropdown,
  ) => (
    <TouchableOpacity
      style={styles.modernDropdownTrigger}
      onPress={() => setShowDropdown(!showDropdown)}
      activeOpacity={0.7}>
      <Text style={styles.modernDropdownText}>{selectedValue}</Text>
      <Icon
        name="chevron-down-outline"
        size={16}
        color="#6B7280"
        style={[styles.chevronIcon, showDropdown && styles.chevronRotated]}
      />
    </TouchableOpacity>
  );

  const renderInputWithDropdown = (
    label,
    placeholder,
    value,
    onChangeText,
    dropdownItems,
    selectedDropdown,
    onDropdownSelect,
    showDropdown,
    setShowDropdown,
  ) => (
    <View style={styles.smallInput}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.qtyUnitBox}>
        <TextInput
          style={styles.qtyInput}
          placeholder={placeholder}
          placeholderTextColor="#8F939E"
          keyboardType="numeric"
          value={value}
          onChangeText={onChangeText}
        />
        <View style={styles.verticalDivider} />
        {renderDropdown(
          dropdownItems,
          selectedDropdown,
          onDropdownSelect,
          showDropdown,
          setShowDropdown,
        )}
      </View>
      {showDropdown && (
        <View style={styles.modernDropdownMenu}>
          {dropdownItems.map((item, index) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.modernDropdownItem,
                index !== dropdownItems.length - 1 &&
                  styles.modernDropdownItemBorder,
              ]}
              onPress={() => {
                onDropdownSelect(item);
                setShowDropdown(false);
              }}
              activeOpacity={0.6}>
              <Text
                style={[
                  styles.modernDropdownItemText,
                  selectedDropdown === item &&
                    styles.modernDropdownItemTextSelected,
                ]}>
                {item}
              </Text>
              {selectedDropdown === item && (
                <Icon name="checkmark" size={16} color="E5E7EB" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <Modal visible={visible} transparent animationType="slide">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}>
        <View style={styles.modal}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.header}>Add Product</Text>
            <Text style={styles.subtext}>Fill The Form For Information</Text>

            <TouchableOpacity style={styles.barcodeBtn}>
              <Text style={styles.scanText}>Scan Barcode</Text>
              <Icon name="scan" size={20} />
            </TouchableOpacity>

            <Text style={styles.label}>Warehouse</Text>
            <TouchableOpacity
              onPress={() => setWarehouseDropdownVisible(prev => !prev)}
              activeOpacity={0.8}>
              <View style={styles.inputWithIcon}>
                <Icon name="home-outline" size={20} style={styles.iconLeft} />
                <TextInput
                  value={selectedWarehouse}
                  placeholder="Select Warehouse"
                  style={[styles.input1, {paddingLeft: 24, paddingRight: 30}]}
                  placeholderTextColor="#8F939E"
                  editable={false} // disables manual typing
                  pointerEvents="none" // prevents keyboard pop-up
                />
                <Icon name="chevron-down" size={20} style={styles.iconRight} />
              </View>
            </TouchableOpacity>

            {isWarehouseDropdownVisible && (
              <View style={styles.dropdownList}>
                {warehouseList.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      setSelectedWarehouse(item);
                      setWarehouseDropdownVisible(false);
                    }}
                    style={styles.dropdownItem}>
                    <Text style={styles.dropdownText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View>
              <Text style={styles.label}>Product Name</Text>
              <View style={styles.inputWithIcon}>
                <Icon name="search" size={20} style={styles.iconLeft} />
                <TextInput
                  value={productSearch}
                  placeholder="Search Product"
                  placeholderTextColor="#8F939E"
                  style={[styles.input1, {paddingLeft: 20}]}
                  onChangeText={text => {
                    setProductSearch(text);

                    if (text.length >= 2) {
                      const filtered = productList.filter(item =>
                        item.toLowerCase().includes(text.toLowerCase()),
                      );
                      setFilteredProducts(filtered);
                      setShowProductDropdown(true);
                    } else {
                      setShowProductDropdown(false);
                    }
                  }}
                />
              </View>

              {/* Search Suggestions Dropdown */}
              {showProductDropdown && filteredProducts.length > 0 && (
                <View style={styles.dropdownList}>
                  {filteredProducts.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => {
                        setProductSearch(item);
                        setShowProductDropdown(false);
                      }}
                      style={styles.dropdownItem}>
                      <Text style={styles.dropdownText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <View style={styles.row}>
              {renderInputWithDropdown(
                'QTY. & Unit',
                '199',
                qty,
                setQty,
                units,
                unit,
                setUnit,
                showUnitDropdown,
                setShowUnitDropdown,
              )}

              {renderInputWithDropdown(
                'Unit Price',
                '₹5,000',
                unitPrice,
                setUnitPrice,
                currencies,
                currency,
                setCurrency,
                showCurrencyDropdown,
                setShowCurrencyDropdown,
              )}
            </View>

            <Text style={styles.label}>Discounts</Text>
            <View style={styles.discountRow}>
              <TextInput
                style={[styles.input1, {flex: 1}]}
                keyboardType="numeric"
                placeholder="20"
                placeholderTextColor="#8F939E"
                value={discount}
                onChangeText={setDiscount}
              />
              <View style={styles.discountDivider} />
              <Text style={styles.percentText}>%</Text>
              <CustomSwitch
                value={isFlatDiscount}
                onValueChange={setIsFlatDiscount}
              />
              <Text style={styles.discountLabel}>
                {isFlatDiscount ? 'Flat' : 'Percentage'}
              </Text>
            </View>

            <Text style={styles.label}>Tax</Text>
            <TextInput
              placeholder="GST ₹5,000 18% INR6000.00"
              style={styles.input}
              placeholderTextColor="#999"
            />

            <View style={styles.subtotalRow}>
              <Text style={styles.label2}>Subtotal</Text>
              <Text style={styles.subtotalValue}>{subtotal}</Text>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
      <CustomBottomButton
        onPress={onClose}
        buttonText="Save & Use"
        buttonColor="#07624C"
        textColor="#FFFFFF"
        showSecondButton={true}
        secondButtonText="Save"
      />
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#F4F5FA',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtext: {
    color: 'gray',
    marginBottom: 16,
    fontSize: 13,
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 13,
    fontWeight: '400',
    color: '#8F939E',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 14,
    backgroundColor: '#fff',
    color: '#000',
  },
  input1: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },
  iconRight: {
    position: 'absolute',
    right: 12,
    color: '#888',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 1,
  },
  smallInput: {
    flex: 1,
    minWidth: '45%',
    marginHorizontal: 4,
    marginVertical: 8,
  },
  qtyUnitBox: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  qtyInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 8,
  },
  // Modern Dropdown Styles
  modernDropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  modernDropdownText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
    marginRight: 8,
  },
  chevronIcon: {
    transform: [{rotate: '0deg'}],
  },
  chevronRotated: {
    transform: [{rotate: '180deg'}],
  },
  modernDropdownMenu: {
    position: 'absolute',
    top: 85,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 1000,
    overflow: 'hidden',
  },
  modernDropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  modernDropdownItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modernDropdownItemText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  modernDropdownItemTextSelected: {
    color: '374151',
    fontWeight: '600',
  },
  unitSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  unitText: {
    fontSize: 14,
    color: '#8F939E',
    marginRight: 4,
  },
  dropdownMenu: {
    position: 'absolute',
    top: 80,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    zIndex: 1000,
    elevation: 5,
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingLeft: 20,
    position: 'relative',
  },
  iconLeft: {
    position: 'absolute',
    left: 12,
    color: '#888',
  },
  barcodeBtn: {
    backgroundColor: '#E8EFF6',
    padding: 12,
    marginVertical: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scanText: {
    fontWeight: '600',
    fontSize: 14,
    color: '#000',
    marginRight: 10,
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  discountDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#ccc',
    marginHorizontal: 8,
  },
  percentText: {
    color: '#8F939E',
    marginHorizontal: 4,
  },
  discountLabel: {
    marginLeft: 6,
    color: '#8F939E',
  },
  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  label2: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8F939E',
    padding: 8,
  },
  subtotalValue: {
    color: '#0A8F52',
    fontWeight: 'bold',
    fontSize: 16,
    padding: 8,
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 4,
    paddingVertical: 4,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownText: {
    color: '#333',
    fontSize: 14,
  },
});

export default AddProductModal;
