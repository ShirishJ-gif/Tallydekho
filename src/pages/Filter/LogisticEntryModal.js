// import React, {useState, useEffect} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Modal,
//   StyleSheet,
//   Alert,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   ActivityIndicator,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';

// const logisticsOptions = [
//   {id: 'courier', label: 'Courier', icon: 'bicycle-outline'},
//   {id: 'transport', label: 'Transport', icon: 'car-outline'},
//   {id: 'freight', label: 'Freight', icon: 'train-outline'},
//   {id: 'custom', label: 'Custom', icon: 'cube-outline'},
// ];

// const taxOptions = [
//   {id: 'single', label: 'Single Tax Rate'},
//   {id: 'multiple', label: 'Multiple Tax Rates'},
//   {id: 'exempt', label: 'Tax Exempt'},
// ];

// const LogisticEntryModal = ({
//   visible,
//   onClose,
//   onSave,
//   initialData = null,
//   isEditing = false,
// }) => {
//   const [selectedLogistic, setSelectedLogistic] = useState('');
//   const [showLogisticOptions, setShowLogisticOptions] = useState(false);
//   const [showTaxOptions, setShowTaxOptions] = useState(false);
//   const [amount, setAmount] = useState('');
//   const [trackingNumber, setTrackingNumber] = useState('');
//   const [remarks, setRemarks] = useState('');
//   const [taxOption, setTaxOption] = useState('single');
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState({});

//   // Initialize form with existing data when editing
//   useEffect(() => {
//     if (initialData && isEditing) {
//       setSelectedLogistic(initialData.logisticType || '');
//       setAmount(initialData.amount?.toString() || '');
//       setTrackingNumber(initialData.trackingNumber || '');
//       setRemarks(initialData.remarks || '');
//       setTaxOption(initialData.taxOption || 'single');
//     } else {
//       resetForm();
//     }
//   }, [initialData, isEditing, visible]);

//   const resetForm = () => {
//     setSelectedLogistic('');
//     setAmount('');
//     setTrackingNumber('');
//     setRemarks('');
//     setTaxOption('single');
//     setErrors({});
//     setShowLogisticOptions(false);
//     setShowTaxOptions(false);
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!selectedLogistic) {
//       newErrors.logistic = 'Please select a logistics type';
//     }

//     if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
//       newErrors.amount = 'Please enter a valid amount greater than 0';
//     }

//     if (trackingNumber && trackingNumber.length < 3) {
//       newErrors.trackingNumber =
//         'Tracking number must be at least 3 characters';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSave = async (saveAndUse = false) => {
//     if (!validateForm()) {
//       Alert.alert('Validation Error', 'Please fix the errors before saving.');
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const logisticData = {
//         id: initialData?.id || Date.now().toString(),
//         logisticType: selectedLogistic,
//         amount: parseFloat(amount),
//         trackingNumber: trackingNumber.trim(),
//         remarks: remarks.trim(),
//         taxOption,
//         createdAt: initialData?.createdAt || new Date().toISOString(),
//         updatedAt: new Date().toISOString(),
//       };

//       if (onSave) {
//         await onSave(logisticData, saveAndUse);
//       }

//       Alert.alert(
//         'Success',
//         `Logistics entry ${isEditing ? 'updated' : 'saved'} successfully!`,
//         [
//           {
//             text: 'OK',
//             onPress: () => {
//               resetForm();
//               onClose();
//             },
//           },
//         ],
//       );
//     } catch (error) {
//       Alert.alert('Error', 'Failed to save logistics entry. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleClose = () => {
//     if (hasUnsavedChanges()) {
//       Alert.alert(
//         'Unsaved Changes',
//         'You have unsaved changes. Are you sure you want to close?',
//         [
//           {text: 'Cancel', style: 'cancel'},
//           {
//             text: 'Close',
//             style: 'destructive',
//             onPress: () => {
//               resetForm();
//               onClose();
//             },
//           },
//         ],
//       );
//     } else {
//       resetForm();
//       onClose();
//     }
//   };

//   const hasUnsavedChanges = () => {
//     if (!isEditing) {
//       return selectedLogistic || amount || trackingNumber || remarks;
//     }
//     return (
//       selectedLogistic !== (initialData?.logisticType || '') ||
//       amount !== (initialData?.amount?.toString() || '') ||
//       trackingNumber !== (initialData?.trackingNumber || '') ||
//       remarks !== (initialData?.remarks || '') ||
//       taxOption !== (initialData?.taxOption || 'single')
//     );
//   };

//   const getSelectedLogisticLabel = () => {
//     const selected = logisticsOptions.find(opt => opt.id === selectedLogistic);
//     return selected ? selected.label : 'Select Logistics Type';
//   };

//   const getSelectedTaxLabel = () => {
//     const selected = taxOptions.find(opt => opt.id === taxOption);
//     return selected ? selected.label : 'Select Tax Option';
//   };

//   return (
//     <Modal visible={visible} transparent animationType="slide">
//       <KeyboardAvoidingView
//         style={styles.overlay}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
//         <View style={styles.container}>
//           <ScrollView showsVerticalScrollIndicator={false}>
//             {/* Header */}
//             <View style={styles.header}>
//               <Text style={styles.title}>
//                 {isEditing ? 'Edit Logistic Entry' : 'Add New Logistic Entry'}
//               </Text>
//               <TouchableOpacity onPress={handleClose} disabled={isLoading}>
//                 <Icon name="close" size={24} color="#666" />
//               </TouchableOpacity>
//             </View>

//             {/* Logistic Type */}
//             <View style={styles.fieldContainer}>
//               <Text style={styles.label}>
//                 Logistics Type <Text style={styles.required}>*</Text>
//               </Text>
//               <TouchableOpacity
//                 style={[
//                   styles.dropdown,
//                   errors.logistic && styles.errorInput,
//                   showLogisticOptions && styles.dropdownActive,
//                 ]}
//                 onPress={() => setShowLogisticOptions(!showLogisticOptions)}
//                 disabled={isLoading}>
//                 <Text
//                   style={[
//                     styles.dropdownText,
//                     !selectedLogistic && styles.placeholderText,
//                   ]}>
//                   {getSelectedLogisticLabel()}
//                 </Text>
//                 <Icon
//                   name={showLogisticOptions ? 'chevron-up' : 'chevron-down'}
//                   size={20}
//                   color="#666"
//                 />
//               </TouchableOpacity>
//               {errors.logistic && (
//                 <Text style={styles.errorText}>{errors.logistic}</Text>
//               )}

//               {showLogisticOptions && (
//                 <View style={styles.dropdownList}>
//                   {logisticsOptions.map(item => (
//                     <TouchableOpacity
//                       key={item.id}
//                       style={[
//                         styles.option,
//                         selectedLogistic === item.id && styles.selectedOption,
//                       ]}
//                       onPress={() => {
//                         setSelectedLogistic(item.id);
//                         setShowLogisticOptions(false);
//                         if (errors.logistic) {
//                           setErrors(prev => ({...prev, logistic: null}));
//                         }
//                       }}>
//                       <Icon name={item.icon} size={18} color="#007f5f" />
//                       <Text
//                         style={[
//                           styles.optionText,
//                           selectedLogistic === item.id &&
//                             styles.selectedOptionText,
//                         ]}>
//                         {item.label}
//                       </Text>
//                     </TouchableOpacity>
//                   ))}
//                 </View>
//               )}
//             </View>

//             {/* Amount */}
//             <View style={styles.fieldContainer}>
//               <Text style={styles.label}>
//                 Amount <Text style={styles.required}>*</Text>
//               </Text>
//               <TextInput
//                 style={[styles.input, errors.amount && styles.errorInput]}
//                 placeholder="Enter amount"
//                 keyboardType="numeric"
//                 value={amount}
//                 onChangeText={text => {
//                   setAmount(text);
//                   if (errors.amount) {
//                     setErrors(prev => ({...prev, amount: null}));
//                   }
//                 }}
//                 editable={!isLoading}
//               />
//               {errors.amount && (
//                 <Text style={styles.errorText}>{errors.amount}</Text>
//               )}
//             </View>

//             {/* Tracking Number */}
//             <View style={styles.fieldContainer}>
//               <Text style={styles.label}>Tracking Number (Optional)</Text>
//               <TextInput
//                 style={[
//                   styles.input,
//                   errors.trackingNumber && styles.errorInput,
//                 ]}
//                 placeholder="Enter tracking number"
//                 value={trackingNumber}
//                 onChangeText={text => {
//                   setTrackingNumber(text);
//                   if (errors.trackingNumber) {
//                     setErrors(prev => ({...prev, trackingNumber: null}));
//                   }
//                 }}
//                 editable={!isLoading}
//               />
//               {errors.trackingNumber && (
//                 <Text style={styles.errorText}>{errors.trackingNumber}</Text>
//               )}
//             </View>

//             {/* Remarks */}
//             <View style={styles.fieldContainer}>
//               <Text style={styles.label}>Remarks (Optional)</Text>
//               <TextInput
//                 style={[styles.input, styles.textArea]}
//                 placeholder="Enter any additional remarks"
//                 value={remarks}
//                 onChangeText={setRemarks}
//                 multiline
//                 numberOfLines={3}
//                 textAlignVertical="top"
//                 editable={!isLoading}
//               />
//             </View>

//             {/* Tax Options */}
//             <View style={styles.fieldContainer}>
//               <Text style={styles.label}>Tax on Logistics</Text>
//               <TouchableOpacity
//                 style={[
//                   styles.dropdown,
//                   showTaxOptions && styles.dropdownActive,
//                 ]}
//                 onPress={() => setShowTaxOptions(!showTaxOptions)}
//                 disabled={isLoading}>
//                 <Text style={styles.dropdownText}>{getSelectedTaxLabel()}</Text>
//                 <Icon
//                   name={showTaxOptions ? 'chevron-up' : 'chevron-down'}
//                   size={20}
//                   color="#666"
//                 />
//               </TouchableOpacity>

//               {showTaxOptions && (
//                 <View style={styles.dropdownList}>
//                   {taxOptions.map(item => (
//                     <TouchableOpacity
//                       key={item.id}
//                       style={[
//                         styles.option,
//                         taxOption === item.id && styles.selectedOption,
//                       ]}
//                       onPress={() => {
//                         setTaxOption(item.id);
//                         setShowTaxOptions(false);
//                       }}>
//                       <Icon name="receipt-outline" size={18} color="#007f5f" />
//                       <Text
//                         style={[
//                           styles.optionText,
//                           taxOption === item.id && styles.selectedOptionText,
//                         ]}>
//                         {item.label}
//                       </Text>
//                     </TouchableOpacity>
//                   ))}
//                 </View>
//               )}
//             </View>
//           </ScrollView>

//           {/* Buttons */}
//           <View style={styles.buttonContainer}>
//             <TouchableOpacity
//               style={[styles.saveUseBtn, isLoading && styles.disabledBtn]}
//               onPress={() => handleSave(true)}
//               disabled={isLoading}>
//               {isLoading ? (
//                 <ActivityIndicator color="#fff" size="small" />
//               ) : (
//                 <Text style={styles.btnText}>
//                   {isEditing ? 'Update & Use' : 'Save & Use'}
//                 </Text>
//               )}
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.saveOnlyBtn, isLoading && styles.disabledBtn]}
//               onPress={() => handleSave(false)}
//               disabled={isLoading}>
//               <Text
//                 style={[styles.saveOnlyText, isLoading && styles.disabledText]}>
//                 {isEditing ? 'Update Only' : 'Save Only'}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </KeyboardAvoidingView>
//     </Modal>
//   );
// };

// export default LogisticEntryModal;

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.6)',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   container: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 20,
//     maxHeight: '90%',
//     shadowColor: '#000',
//     shadowOffset: {width: 0, height: 4},
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 8,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   fieldContainer: {
//     marginBottom: 16,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#333',
//     marginBottom: 6,
//   },
//   required: {
//     color: '#e74c3c',
//   },
//   dropdown: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     padding: 12,
//     borderRadius: 8,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//   },
//   dropdownActive: {
//     borderColor: '#007f5f',
//     shadowColor: '#007f5f',
//     shadowOffset: {width: 0, height: 0},
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   dropdownText: {
//     fontSize: 14,
//     color: '#333',
//   },
//   placeholderText: {
//     color: '#999',
//   },
//   dropdownList: {
//     backgroundColor: '#f8f9fa',
//     borderRadius: 8,
//     marginTop: 4,
//     borderWidth: 1,
//     borderColor: '#e9ecef',
//     maxHeight: 200,
//   },
//   option: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e9ecef',
//   },
//   selectedOption: {
//     backgroundColor: '#e8f5e8',
//   },
//   optionText: {
//     marginLeft: 10,
//     fontSize: 14,
//     color: '#333',
//   },
//   selectedOptionText: {
//     color: '#007f5f',
//     fontWeight: '500',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     padding: 12,
//     borderRadius: 8,
//     fontSize: 14,
//     backgroundColor: '#fff',
//   },
//   textArea: {
//     height: 80,
//     textAlignVertical: 'top',
//   },
//   errorInput: {
//     borderColor: '#e74c3c',
//   },
//   errorText: {
//     color: '#e74c3c',
//     fontSize: 12,
//     marginTop: 4,
//   },
//   buttonContainer: {
//     marginTop: 20,
//     gap: 12,
//   },
//   saveUseBtn: {
//     backgroundColor: '#007f5f',
//     padding: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//     shadowColor: '#007f5f',
//     shadowOffset: {width: 0, height: 2},
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   saveOnlyBtn: {
//     padding: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#ddd',
//     backgroundColor: '#fff',
//   },
//   disabledBtn: {
//     opacity: 0.6,
//   },
//   btnText: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: 16,
//   },
//   saveOnlyText: {
//     color: '#007f5f',
//     fontWeight: '600',
//     fontSize: 16,
//   },
//   disabledText: {
//     color: '#999',
//   },
// });

import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const logisticsOptions = ['Courier', 'Transport', 'Freight', 'Custom'];
const taxOptions = ['Single Tax Rate', 'Multiple Tax Rate', 'Exempted'];

const LogisticEntryModal = ({visible, onClose}) => {
  const [selectedLogistics, setSelectedLogistics] = useState(null);
  const [amount, setAmount] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [remarks, setRemarks] = useState('');
  const [taxOption, setTaxOption] = useState('Single Tax Rate');
  const [isLogisticsDropdownOpen, setIsLogisticsDropdownOpen] = useState(false);
  const [isTaxDropdownOpen, setIsTaxDropdownOpen] = useState(false);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.modalOverlay}>
          <Pressable style={styles.backdrop} onPress={onClose} />
          <View style={styles.container}>
            <View style={styles.dragHandle} />

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.header}>Add New Logistic Entry</Text>

              <Text style={styles.label}>Logistics Type</Text>
              <TouchableOpacity
                style={styles.dropdownContainer}
                onPress={() => setIsLogisticsDropdownOpen(prev => !prev)}>
                <View style={styles.dropdownRow}>
                  <Text style={styles.dropdownText}>
                    {selectedLogistics || 'Select Logistics Type'}
                  </Text>
                  <Icon
                    name={
                      isLogisticsDropdownOpen ? 'chevron-up' : 'chevron-down'
                    }
                    size={20}
                    color="#333"
                  />
                </View>
              </TouchableOpacity>

              {isLogisticsDropdownOpen && (
                <View style={styles.dropdownList}>
                  {logisticsOptions.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedLogistics(item);
                        setIsLogisticsDropdownOpen(false);
                      }}>
                      <View
                        style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Icon
                          name="truck"
                          size={16}
                          color="#555"
                          style={{marginRight: 8}}
                        />
                        <Text style={styles.dropdownItemText}>{item}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <Text style={styles.label}>Amount</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="1200"
                placeholderTextColor={'#8F939E'}
                value={amount}
                onChangeText={setAmount}
              />

              <Text style={styles.label}>Tracking Number (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="-"
                placeholderTextColor={'#8F939E'}
                value={trackingNumber}
                onChangeText={setTrackingNumber}
              />

              <Text style={styles.label}>Remarks (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="-"
                placeholderTextColor={'#8F939E'}
                value={remarks}
                onChangeText={setRemarks}
              />

              <Text style={styles.label}>Tax on Logistics</Text>
              <TouchableOpacity
                style={styles.dropdownContainer}
                onPress={() => setIsTaxDropdownOpen(prev => !prev)}>
                <View style={styles.dropdownRow}>
                  <Text style={styles.dropdownText}>{taxOption}</Text>
                  <Icon
                    name={isTaxDropdownOpen ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#333"
                  />
                </View>
              </TouchableOpacity>

              {isTaxDropdownOpen && (
                <View style={styles.dropdownList}>
                  {taxOptions.map((option, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setTaxOption(option);
                        setIsTaxDropdownOpen(false);
                      }}>
                      <Text style={styles.dropdownItemText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </ScrollView>
          </View>
          <CustomBottomButton
            onPress={() => console.log('Next')}
            buttonText="Save & Use"
            buttonColor="#07624C"
            textColor="#FFFFFF"
            showSecondButton={true}
            onSecondPress={() => console.log('Back')}
            secondButtonText="Save Only"
            secondButtonColor="#EEEEEE"
            secondTextColor="#000000"
          />
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  backdrop: {
    flex: 1,
  },
  container: {
    backgroundColor: '#F4F8FB',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 14,
    maxHeight: '60%',
  },
  dragHandle: {
    height: 5,
    width: 60,
    backgroundColor: '#ccc',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 10,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    marginTop: 15,
    marginBottom: 5,
    fontWeight: '600',
    color: '#8F939E',
  },
  dropdownContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
  },
  dropdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 14,
    color: '#333',
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 5,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
  },
});

export default LogisticEntryModal;
