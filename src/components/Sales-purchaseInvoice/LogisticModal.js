import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  FlatList,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../common/BottomButton';

const logisticTypes = ['Courier', 'Transport', 'Freight', 'Custom'];
const taxOptions = [
  'Single Tax Rate',
  'Applied to All Logistics Entries',
  'Excluded from Logistics',
  'Included in Total Amount',
];

const AddLogisticModal = ({visible, onClose, onSave}) => {
  const [selectedLogisticType, setSelectedLogisticType] = useState('Purchase');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [amount, setAmount] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [remarks, setRemarks] = useState('');
  const [selectedTax, setSelectedTax] = useState('');
  const [showTaxDropdown, setShowTaxDropdown] = useState(true);

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>
      {/* <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}> */}
        <TouchableWithoutFeedback>
          <View style={styles.modal}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Header */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.header}>Add Logistic</Text>
                <TouchableOpacity onPress={onClose}>
                  <Icon name="close" color={'#6F7C97'} size={26} />
                </TouchableOpacity>
              </View>

              <Text style={styles.subtext}>Fill The Form For Information</Text>

              {/* Logistics Type */}
              <Text style={styles.label}>Logistics Type</Text>
              <TouchableOpacity
                style={styles.dropdownInput}
                onPress={() => setShowTypeDropdown(!showTypeDropdown)}>
                <Text style={styles.dropdownText}>{selectedLogisticType}</Text>
                <Icon name="chevron-down" size={20} color="#888" />
              </TouchableOpacity>
              {showTypeDropdown && (
                <View style={styles.dropdownList}>
                  {logisticTypes.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedLogisticType(item);
                        setShowTypeDropdown(false);
                      }}>
                      <Icon
                        name="cube-outline"
                        size={18}
                        color="#333"
                        style={{marginRight: 10}}
                      />
                      <Text style={styles.dropdownText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* Amount and Tracking */}
              <View style={styles.row}>
                <View style={{flex: 1}}>
                  <Text style={styles.label}>Amount</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="122"
                    placeholderTextColor="#8F939E"
                    value={amount}
                    keyboardType="numeric"
                    onChangeText={setAmount}
                  />
                </View>
                <View style={{flex: 1}}>
                  <Text style={styles.label}>
                    Tracking Number <Text style={{color: 'red'}}>*</Text>{' '}
                    (Optional)
                  </Text>
                  <TextInput
                    style={styles.input}
                    placeholder="108643216874"
                    keyboardType="numeric"
                    placeholderTextColor="#8F939E"
                    value={trackingNumber}
                    onChangeText={setTrackingNumber}
                  />
                </View>
              </View>

              {/* Remarks */}
              <Text style={styles.label}>
                Remarks <Text style={{color: 'red'}}>*</Text> (Optional)
              </Text>
              <TextInput
                style={[styles.input, {height: 45}]}
                placeholder="-"
                placeholderTextColor="#8F939E"
                value={remarks}
                multiline
                onChangeText={setRemarks}
              />

              <Text style={styles.label}>Tax on Logistics</Text>
              <TouchableOpacity
                style={styles.dropdownInput}
                onPress={() => setShowTaxDropdown(!showTaxDropdown)}>
                <Text style={styles.dropdownText}>
                  {selectedTax || 'Applied to All Logistics Entries'}
                </Text>
                <Icon name="chevron-down" size={20} color="#888" />
              </TouchableOpacity>

              {showTaxDropdown && (
                <View style={styles.dropdownList}>
                  {taxOptions.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[styles.dropdownItem, {paddingLeft: 12}]}
                      onPress={() => {
                        setSelectedTax(item);
                        setShowTaxDropdown(false);
                      }}>
                      <Text style={styles.dropdownText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </ScrollView>

            {/* Bottom Button */}
          </View>
        </TouchableWithoutFeedback>
        <CustomBottomButton
          onSecondPress={onClose}
          buttonText="Save & Use"
          buttonColor="#07624C"
          textColor="#FFFFFF"
          showSecondButton={true}
          secondButtonText="Save"
          onPress={() => {
            const logisticsData = {
              logisticsCenter: selectedLogisticType,
              amount,
              trackingNo: trackingNumber,
              taxRate: selectedTax,
              remarks,
            };

            if (onSave) {
              onSave(logisticsData);
            }

            // Reset form
            setAmount('');
            setTrackingNumber('');
            setRemarks('');
            setSelectedLogisticType('Purchase');
            setSelectedTax('');
            onClose();
          }}
        />
      {/* </KeyboardAvoidingView> */}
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
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 10,
    maxHeight: '70%',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtext: {
    color: 'gray',
    marginBottom: 16,
    fontSize: 13,
  },
  label: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#FFF',
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  dropdownInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,

    paddingVertical: 8,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 14,
    color: '#333',
  },
});

export default AddLogisticModal;




// import React, {useState, useCallback, useMemo, useEffect} from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   TextInput,
//   ScrollView,
//   TouchableWithoutFeedback,
//   KeyboardAvoidingView,
//   Platform,
//   Dimensions,
//   Keyboard,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import Colors from '../../utils/Colors';
// import CustomBottomButton from '../common/BottomButton';

// const {height: SCREEN_HEIGHT} = Dimensions.get('window');

// const logisticTypes = ['Courier', 'Transport', 'Freight', 'Custom'];
// const taxOptions = [
//   'Single Tax Rate',
//   'Applied to All Logistics Entries',
//   'Excluded from Logistics',
//   'Included in Total Amount',
// ];

// const AddLogisticModal = ({
//   visible,
//   onClose,
//   onSave,
//   modalHeight = 0.8, // Height as percentage of screen (0.5 = 50%, 0.8 = 80%)
//   maxHeight = SCREEN_HEIGHT * 0.9, // Maximum height in pixels
//   minHeight = 400, // Minimum height in pixels
// }) => {
//   const [selectedLogisticType, setSelectedLogisticType] = useState('Purchase');
//   const [showTypeDropdown, setShowTypeDropdown] = useState(false);
//   const [amount, setAmount] = useState('');
//   const [trackingNumber, setTrackingNumber] = useState('');
//   const [remarks, setRemarks] = useState('');
//   const [selectedTax, setSelectedTax] = useState('');
//   const [showTaxDropdown, setShowTaxDropdown] = useState(false);
//   const [keyboardHeight, setKeyboardHeight] = useState(0);
//   const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

//   // Handle keyboard events
//   useEffect(() => {
//     const keyboardDidShowListener = Keyboard.addListener(
//       'keyboardDidShow',
//       e => {
//         setKeyboardHeight(e.endCoordinates.height);
//         setIsKeyboardVisible(true);
//       },
//     );

//     const keyboardDidHideListener = Keyboard.addListener(
//       'keyboardDidHide',
//       () => {
//         setKeyboardHeight(0);
//         setIsKeyboardVisible(false);
//       },
//     );

//     return () => {
//       keyboardDidShowListener?.remove();
//       keyboardDidHideListener?.remove();
//     };
//   }, []);

//   // Calculate modal height based on props and keyboard state
//   const calculatedModalHeight = useMemo(() => {
//     const percentageHeight = SCREEN_HEIGHT * modalHeight;
//     let targetHeight = Math.min(
//       Math.max(percentageHeight, minHeight),
//       maxHeight,
//     );

//     // Adjust height when keyboard is visible
//     if (isKeyboardVisible && Platform.OS === 'android') {
//       const availableHeight = SCREEN_HEIGHT - keyboardHeight - 50; // 50px buffer
//       targetHeight = Math.min(targetHeight, availableHeight);
//     }

//     return Math.max(targetHeight, 300); // Minimum usable height
//   }, [modalHeight, maxHeight, minHeight, isKeyboardVisible, keyboardHeight]);

//   const resetForm = useCallback(() => {
//     setAmount('');
//     setTrackingNumber('');
//     setRemarks('');
//     setSelectedLogisticType('Purchase');
//     setSelectedTax('');
//     setShowTypeDropdown(false);
//     setShowTaxDropdown(false);
//     Keyboard.dismiss(); // Dismiss keyboard when closing
//   }, []);

//   const handleSave = useCallback(() => {
//     const logisticsData = {
//       logisticsCenter: selectedLogisticType,
//       amount,
//       trackingNo: trackingNumber,
//       taxRate: selectedTax,
//       remarks,
//     };

//     if (onSave) {
//       onSave(logisticsData);
//     }

//     resetForm();
//     onClose();
//   }, [
//     selectedLogisticType,
//     amount,
//     trackingNumber,
//     selectedTax,
//     remarks,
//     onSave,
//     resetForm,
//     onClose,
//   ]);

//   const handleClose = useCallback(() => {
//     resetForm();
//     onClose();
//   }, [resetForm, onClose]);

//   const handleBackdropPress = useCallback(() => {
//     // Close dropdowns first, then close modal
//     if (showTypeDropdown || showTaxDropdown) {
//       setShowTypeDropdown(false);
//       setShowTaxDropdown(false);
//     } else {
//       Keyboard.dismiss();
//       handleClose();
//     }
//   }, [showTypeDropdown, showTaxDropdown, handleClose]);

//   const renderDropdownItem = useCallback(
//     (item, index, onSelect, showIcon = false) => (
//       <TouchableOpacity
//         key={index}
//         style={styles.dropdownItem}
//         onPress={() => onSelect(item)}>
//         {showIcon && (
//           <Icon
//             name="cube-outline"
//             size={18}
//             color="#333"
//             style={styles.dropdownIcon}
//           />
//         )}
//         <Text style={styles.dropdownText}>{item}</Text>
//       </TouchableOpacity>
//     ),
//     [],
//   );

//   const selectLogisticType = useCallback(item => {
//     setSelectedLogisticType(item);
//     setShowTypeDropdown(false);
//   }, []);

//   const selectTax = useCallback(item => {
//     setSelectedTax(item);
//     setShowTaxDropdown(false);
//   }, []);

//   return (
//     <Modal visible={visible} transparent animationType="slide">
//       <View style={styles.backdrop}>
//         <TouchableWithoutFeedback onPress={handleBackdropPress}>
//           <View style={styles.backdropTouchable} />
//         </TouchableWithoutFeedback>

//         <KeyboardAvoidingView
//           behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//           style={[
//             styles.keyboardContainer,
//             isKeyboardVisible && styles.keyboardActive,
//           ]}
//           keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
//           <View style={[styles.modal, {height: calculatedModalHeight}]}>
//             {/* Header - Fixed at top */}
//             <View style={styles.headerContainer}>
//               <View style={styles.header}>
//                 <Text style={styles.headerText}>Add Logistic</Text>
//                 <TouchableOpacity
//                   onPress={handleClose}
//                   style={styles.closeButton}>
//                   <Icon name="close" color={'#6F7C97'} size={26} />
//                 </TouchableOpacity>
//               </View>
//               <Text style={styles.subtext}>Fill The Form For Information</Text>
//             </View>

//             {/* Scrollable Content */}
//             <ScrollView
//               style={styles.scrollContainer}
//               showsVerticalScrollIndicator={false}
//               contentContainerStyle={styles.scrollContent}
//               keyboardShouldPersistTaps="handled"
//               bounces={false}>
//               {/* Logistics Type */}
//               <Text style={styles.label}>Logistics Type</Text>
//               <TouchableOpacity
//                 style={styles.dropdownInput}
//                 onPress={() => {
//                   Keyboard.dismiss();
//                   setShowTypeDropdown(!showTypeDropdown);
//                 }}>
//                 <Text style={styles.dropdownText}>{selectedLogisticType}</Text>
//                 <Icon
//                   name={showTypeDropdown ? 'chevron-up' : 'chevron-down'}
//                   size={20}
//                   color="#888"
//                 />
//               </TouchableOpacity>

//               {showTypeDropdown && (
//                 <View style={styles.dropdownList}>
//                   {logisticTypes.map((item, index) =>
//                     renderDropdownItem(item, index, selectLogisticType, true),
//                   )}
//                 </View>
//               )}

//               {/* Amount and Tracking */}
//               <View style={styles.row}>
//                 <View style={styles.flex1}>
//                   <Text style={styles.label}>Amount</Text>
//                   <TextInput
//                     style={styles.input}
//                     placeholder="122"
//                     placeholderTextColor="#8F939E"
//                     value={amount}
//                     keyboardType="numeric"
//                     onChangeText={setAmount}
//                     onFocus={() => {
//                       setShowTypeDropdown(false);
//                       setShowTaxDropdown(false);
//                     }}
//                   />
//                 </View>
//                 <View style={styles.flex1}>
//                   <Text style={styles.label}>
//                     Tracking Number{' '}
//                     <Text style={styles.optional}>(Optional)</Text>
//                   </Text>
//                   <TextInput
//                     style={styles.input}
//                     placeholder="108643216874"
//                     keyboardType="numeric"
//                     placeholderTextColor="#8F939E"
//                     value={trackingNumber}
//                     onChangeText={setTrackingNumber}
//                     onFocus={() => {
//                       setShowTypeDropdown(false);
//                       setShowTaxDropdown(false);
//                     }}
//                   />
//                 </View>
//               </View>

//               {/* Remarks */}
//               <Text style={styles.label}>
//                 Remarks <Text style={styles.optional}>(Optional)</Text>
//               </Text>
//               <TextInput
//                 style={[styles.input, styles.remarksInput]}
//                 placeholder="Add remarks..."
//                 placeholderTextColor="#8F939E"
//                 value={remarks}
//                 multiline
//                 textAlignVertical="top"
//                 onChangeText={setRemarks}
//                 onFocus={() => {
//                   setShowTypeDropdown(false);
//                   setShowTaxDropdown(false);
//                 }}
//               />

//               {/* Tax on Logistics */}
//               <Text style={styles.label}>Tax on Logistics</Text>
//               <TouchableOpacity
//                 style={styles.dropdownInput}
//                 onPress={() => {
//                   Keyboard.dismiss();
//                   setShowTaxDropdown(!showTaxDropdown);
//                 }}>
//                 <Text style={styles.dropdownText}>
//                   {selectedTax || 'Applied to All Logistics Entries'}
//                 </Text>
//                 <Icon
//                   name={showTaxDropdown ? 'chevron-up' : 'chevron-down'}
//                   size={20}
//                   color="#888"
//                 />
//               </TouchableOpacity>

//               {showTaxDropdown && (
//                 <View style={styles.dropdownList}>
//                   {taxOptions.map((item, index) =>
//                     renderDropdownItem(item, index, selectTax),
//                   )}
//                 </View>
//               )}

//               {/* Bottom padding for scroll */}
//               <View style={styles.bottomPadding} />
//             </ScrollView>

//             {/* Bottom Button - Fixed at bottom */}
//             {!isKeyboardVisible && (
//               <View style={styles.buttonContainer}>
//                 <CustomBottomButton
//                   onSecondPress={handleClose}
//                   buttonText="Save & Use"
//                   buttonColor="#07624C"
//                   textColor="#FFFFFF"
//                   showSecondButton={true}
//                   secondButtonText="Save"
//                   onPress={handleSave}
//                 />
//               </View>
//             )}
//           </View>
//         </KeyboardAvoidingView>
//       </View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   backdrop: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//     justifyContent: 'flex-end',
//   },
//   backdropTouchable: {
//     flex: 1,
//   },
//   keyboardContainer: {
//     justifyContent: 'flex-end',
//   },
//   keyboardActive: {
//     justifyContent: 'center',
//   },
//   modal: {
//     backgroundColor: '#F4F5FA',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     paddingHorizontal: 16,
//     paddingTop: 16,
//     paddingBottom: 0,
//     maxHeight: SCREEN_HEIGHT * 0.95,
//   },
//   headerContainer: {
//     paddingBottom: 16,
//     backgroundColor: '#F4F5FA',
//   },
//   scrollContainer: {
//     flex: 1,
//   },
//   scrollContent: {
//     paddingBottom: 20,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   headerText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   closeButton: {
//     padding: 4,
//   },
//   subtext: {
//     color: '#8F939E',
//     fontSize: 13,
//   },
//   label: {
//     fontSize: 12,
//     fontWeight: '500',
//     color: '#8F939E',
//     marginBottom: 6,
//     marginTop: 16,
//   },
//   optional: {
//     color: '#FF6B6B',
//     fontSize: 10,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 12,
//     fontSize: 14,
//     backgroundColor: '#FFF',
//     color: '#000',
//   },
//   remarksInput: {
//     height: 80,
//     textAlignVertical: 'top',
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: 12,
//   },
//   flex1: {
//     flex: 1,
//   },
//   dropdownInput: {
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 10,
//     backgroundColor: '#FFF',
//     paddingHorizontal: 12,
//     paddingVertical: 14,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     minHeight: 48,
//   },
//   dropdownList: {
//     backgroundColor: '#fff',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 10,
//     paddingVertical: 8,
//     marginTop: 4,
//     maxHeight: 200,
//   },
//   dropdownItem: {
//     paddingVertical: 12,
//     paddingHorizontal: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   dropdownIcon: {
//     marginRight: 10,
//   },
//   dropdownText: {
//     fontSize: 14,
//     color: '#333',
//   },
//   bottomPadding: {
//     height: 2,
//   },
//   buttonContainer: {
//     paddingBottom: 10,
   
//   },
// });

// export default AddLogisticModal;
