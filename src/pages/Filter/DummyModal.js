import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const CustomModal = ({visible, onClose}) => {
  const [showLogisticsDropdown, setShowLogisticsDropdown] = useState(false);
  const [selectedLogisticsType, setSelectedLogisticsType] =
    useState('Select Type');
  const [showTaxDropdown, setShowTaxDropdown] = useState(false);
  const [selectedTaxOption, setSelectedTaxOption] = useState('Select Tax Type');

  const handleSelectType = type => {
    setSelectedLogisticsType(type);
    setShowLogisticsDropdown(false);
  };

  const handleSelectTax = tax => {
    setSelectedTaxOption(tax);
    setShowTaxDropdown(false);
  };

  return (
    <Modal transparent animationType="slide" visible={visible}>
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <View style={styles.header}>
            <Text style={styles.title}>Add Logistic</Text>
            <TouchableOpacity onPress={onClose}>
              <Icon name="close" size={24} color="#000" />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}>
            {/* Logistics Type Dropdown */}
            <Text style={styles.label}>Logistics Type</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowLogisticsDropdown(!showLogisticsDropdown)}>
              <Text style={styles.dropdownText}>{selectedLogisticsType}</Text>
              <Icon name="chevron-down" size={20} color="#888" />
            </TouchableOpacity>
            {showLogisticsDropdown && (
              <View style={styles.optionList}>
                {['Courier', 'Transport', 'Freight', 'Custom'].map(
                  (item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.optionItem}
                      onPress={() => handleSelectType(item)}>
                      <Icon name="cube-outline" size={18} color="#888" />
                      <Text style={styles.optionText}>{item}</Text>
                    </TouchableOpacity>
                  ),
                )}
              </View>
            )}

            {/* Amount Field */}
            <Text style={styles.subheading}>Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="Amount"
              placeholderTextColor={Colors.secondaryText}
              keyboardType="numeric"
            />

            {/* Tracking Number Field */}
            <Text style={styles.subheading}>Tracking Number (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Tracking Number (Optional)"
              placeholderTextColor={Colors.secondaryText}
            />

            {/* Remarks Field */}
            <Text style={styles.subheading}>Remarks (Optional)</Text>
            <TextInput
              style={[styles.input, {marginBottom: 8}]}
              placeholder="Remarks (Optional)"
              placeholderTextColor={Colors.secondaryText}
            />

            {/* Tax Dropdown */}
            <Text style={styles.label}>Tax on Logistics</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowTaxDropdown(!showTaxDropdown)}>
              <Text style={styles.dropdownText}>{selectedTaxOption}</Text>
              <Icon name="chevron-down" size={20} color="#888" />
            </TouchableOpacity>
            {showTaxDropdown && (
              <View style={styles.optionList}>
                {['Single Tax Rate', 'Multiple Tax Rate', 'No Tax'].map(
                  (item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.optionItem}
                      onPress={() => handleSelectTax(item)}>
                      <Icon name="pricetag-outline" size={18} color="#888" />
                      <Text style={styles.optionText}>{item}</Text>
                    </TouchableOpacity>
                  ),
                )}
              </View>
            )}
          </ScrollView>
        </View>
      </View>

      <CustomBottomButton
        onPress={() => console.log('Pressed')}
        buttonText="Save & Use"
        buttonColor="#07624C"
        textColor="#FFFFFF"
        showSecondButton="true"
        secondButtonText="Save Only"
      />
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
  },
  modalBox: {
    width: '100%',
    maxHeight: '85%',
    backgroundColor: '#F1F4F9',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  subheading: {
    marginTop: 14,
    marginBottom: 6,
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dropdownText: {
    color: '#333',
    fontSize: 14,
  },
  optionList: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 4,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  optionText: {
    marginLeft: 10,
    fontSize: 14,
  },
  input: {
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    fontSize: 14,
  },
});

export default CustomModal;

// import React, {useState, useEffect} from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Animated,
//   KeyboardAvoidingView,
//   Platform,
//   Alert,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import Colors from '../../utils/Colors';

// const CustomModal = ({
//   visible,
//   onClose,
//   onSubmit,
//   initialData = null,
//   title = 'Add Logistic',
// }) => {
//   // Animation value for modal entrance
//   const [slideAnim] = useState(new Animated.Value(0));

//   // Form state
//   const [formData, setFormData] = useState({
//     logisticsType: '',
//     amount: '',
//     trackingNumber: '',
//     remarks: '',
//     taxType: 'Single Tax Rate',
//   });

//   // Dropdown states
//   const [showLogisticsDropdown, setShowLogisticsDropdown] = useState(false);
//   const [showTaxDropdown, setShowTaxDropdown] = useState(false);

//   // Validation state
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Options for dropdowns
//   const logisticsOptions = ['Courier', 'Transport', 'Freight', 'Custom'];
//   const taxOptions = [
//     'Single Tax Rate',
//     'Multiple Tax Rate',
//     'No Tax',
//     'Custom Tax',
//   ];

//   // Initialize form data when modal opens or initialData changes
//   useEffect(() => {
//     if (visible) {
//       if (initialData) {
//         setFormData({...initialData});
//       } else {
//         resetForm();
//       }
//       // Animate modal entrance
//       Animated.timing(slideAnim, {
//         toValue: 1,
//         duration: 300,
//         useNativeDriver: true,
//       }).start();
//     } else {
//       slideAnim.setValue(0);
//     }
//   }, [visible, initialData]);

//   const resetForm = () => {
//     setFormData({
//       logisticsType: '',
//       amount: '',
//       trackingNumber: '',
//       remarks: '',
//       taxType: 'Single Tax Rate',
//     });
//     setErrors({});
//     setShowLogisticsDropdown(false);
//     setShowTaxDropdown(false);
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.logisticsType.trim()) {
//       newErrors.logisticsType = 'Logistics type is required';
//     }

//     if (!formData.amount.trim()) {
//       newErrors.amount = 'Amount is required';
//     } else if (
//       isNaN(parseFloat(formData.amount)) ||
//       parseFloat(formData.amount) <= 0
//     ) {
//       newErrors.amount = 'Please enter a valid amount';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async () => {
//     if (!validateForm()) {
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       const submitData = {
//         ...formData,
//         amount: parseFloat(formData.amount),
//         createdAt: new Date().toISOString(),
//       };

//       if (onSubmit) {
//         await onSubmit(submitData);
//       }

//       handleClose();
//     } catch (error) {
//       Alert.alert('Error', 'Failed to save logistics data. Please try again.');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleClose = () => {
//     Animated.timing(slideAnim, {
//       toValue: 0,
//       duration: 250,
//       useNativeDriver: true,
//     }).start(() => {
//       resetForm();
//       onClose();
//     });
//   };

//   const updateFormData = (field, value) => {
//     setFormData(prev => ({...prev, [field]: value}));
//     // Clear error when user starts typing
//     if (errors[field]) {
//       setErrors(prev => ({...prev, [field]: null}));
//     }
//   };

//   const selectLogisticsType = type => {
//     updateFormData('logisticsType', type);
//     setShowLogisticsDropdown(false);
//   };

//   const selectTaxType = type => {
//     updateFormData('taxType', type);
//     setShowTaxDropdown(false);
//   };

//   const renderDropdown = (
//     label,
//     value,
//     placeholder,
//     options,
//     isOpen,
//     setIsOpen,
//     onSelect,
//     error,
//   ) => (
//     <View style={styles.dropdownContainer}>
//       <Text style={styles.label}>{label}</Text>
//       <TouchableOpacity
//         style={[styles.dropdown, error && styles.errorBorder]}
//         onPress={() => setIsOpen(!isOpen)}
//         activeOpacity={0.7}>
//         <Text style={[styles.dropdownText, !value && styles.placeholderText]}>
//           {value || placeholder}
//         </Text>
//         <Icon
//           name={isOpen ? 'chevron-up' : 'chevron-down'}
//           size={20}
//           color="#888"
//         />
//       </TouchableOpacity>

//       {error && <Text style={styles.errorText}>{error}</Text>}

//       {isOpen && (
//         <View style={styles.optionList}>
//           {options.map((item, index) => (
//             <TouchableOpacity
//               key={index}
//               style={[
//                 styles.optionItem,
//                 value === item && styles.selectedOption,
//               ]}
//               onPress={() => onSelect(item)}
//               activeOpacity={0.7}>
//               <Icon
//                 name="cube-outline"
//                 size={18}
//                 color={value === item ? Colors.primary : '#888'}
//               />
//               <Text
//                 style={[
//                   styles.optionText,
//                   value === item && styles.selectedOptionText,
//                 ]}>
//                 {item}
//               </Text>
//               {value === item && (
//                 <Icon name="checkmark" size={18} color={Colors.primary} />
//               )}
//             </TouchableOpacity>
//           ))}
//         </View>
//       )}
//     </View>
//   );

//   const renderInput = (
//     placeholder,
//     value,
//     onChangeText,
//     keyboardType = 'default',
//     error,
//     style = {},
//   ) => (
//     <View style={[styles.inputContainer, style]}>
//       <TextInput
//         style={[styles.input, error && styles.errorBorder]}
//         placeholder={placeholder}
//         placeholderTextColor={Colors.secondaryText}
//         value={value}
//         onChangeText={onChangeText}
//         keyboardType={keyboardType}
//       />
//       {error && <Text style={styles.errorText}>{error}</Text>}
//     </View>
//   );

//   return (
//     <Modal
//       transparent
//       animationType="none"
//       visible={visible}
//       onRequestClose={handleClose}>
//       <KeyboardAvoidingView
//         style={styles.overlay}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
//         <TouchableOpacity
//           style={styles.backdrop}
//           activeOpacity={1}
//           onPress={handleClose}
//         />

//         <Animated.View
//           style={[
//             styles.modalBox,
//             {
//               transform: [
//                 {
//                   translateY: slideAnim.interpolate({
//                     inputRange: [0, 1],
//                     outputRange: [500, 0],
//                   }),
//                 },
//               ],
//             },
//           ]}>
//           {/* Header */}
//           <View style={styles.header}>
//             <Text style={styles.title}>{title}</Text>
//             <TouchableOpacity
//               onPress={handleClose}
//               style={styles.closeButton}
//               activeOpacity={0.7}>
//               <Icon name="close" size={24} color="#000" />
//             </TouchableOpacity>
//           </View>

//           <ScrollView
//             showsVerticalScrollIndicator={false}
//             keyboardShouldPersistTaps="handled">
//             {/* Logistics Type Dropdown */}
//             {renderDropdown(
//               'Logistics Type',
//               formData.logisticsType,
//               'Select logistics type',
//               logisticsOptions,
//               showLogisticsDropdown,
//               setShowLogisticsDropdown,
//               selectLogisticsType,
//               errors.logisticsType,
//             )}

//             {/* Input fields */}
//             <View style={styles.row}>
//               {renderInput(
//                 'Amount *',
//                 formData.amount,
//                 text => updateFormData('amount', text),
//                 'numeric',
//                 errors.amount,
//                 {flex: 1, marginRight: 10},
//               )}

//               {renderInput(
//                 'Tracking Number',
//                 formData.trackingNumber,
//                 text => updateFormData('trackingNumber', text),
//                 'default',
//                 null,
//                 {flex: 1},
//               )}
//             </View>

//             {/* Remarks */}
//             {renderInput(
//               'Remarks (Optional)',
//               formData.remarks,
//               text => updateFormData('remarks', text),
//               'default',
//               null,
//               {width: '100%'},
//             )}

//             {/* Tax Dropdown */}
//             {renderDropdown(
//               'Tax on Logistics',
//               formData.taxType,
//               'Select tax type',
//               taxOptions,
//               showTaxDropdown,
//               setShowTaxDropdown,
//               selectTaxType,
//             )}

//             {/* Action Buttons */}
//             <View style={styles.buttonContainer}>
//               <TouchableOpacity
//                 style={styles.cancelButton}
//                 onPress={handleClose}
//                 activeOpacity={0.7}>
//                 <Text style={styles.cancelButtonText}>Cancel</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={[
//                   styles.submitButton,
//                   isSubmitting && styles.disabledButton,
//                 ]}
//                 onPress={handleSubmit}
//                 disabled={isSubmitting}
//                 activeOpacity={0.7}>
//                 <Text style={styles.submitButtonText}>
//                   {isSubmitting
//                     ? 'Saving...'
//                     : initialData
//                     ? 'Update'
//                     : 'Add Logistic'}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </ScrollView>
//         </Animated.View>
//       </KeyboardAvoidingView>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'flex-end',
//   },
//   backdrop: {
//     flex: 1,
//   },
//   modalBox: {
//     width: '100%',
//     maxHeight: '90%',
//     backgroundColor: '#F1F4F9',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 20,
//     paddingBottom: 30,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//     paddingBottom: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E5E5E5',
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: '600',
//     color: '#333',
//   },
//   closeButton: {
//     padding: 4,
//     borderRadius: 20,
//     backgroundColor: '#F0F0F0',
//   },
//   label: {
//     marginBottom: 8,
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#333',
//   },
//   dropdownContainer: {
//     marginBottom: 16,
//   },
//   dropdown: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 12,
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     minHeight: 48,
//   },
//   dropdownText: {
//     color: '#333',
//     fontSize: 14,
//     flex: 1,
//   },
//   placeholderText: {
//     color: Colors.secondaryText,
//   },
//   optionList: {
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     marginTop: 4,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     maxHeight: 200,
//   },
//   optionItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//   },
//   selectedOption: {
//     backgroundColor: '#F0F8FF',
//   },
//   optionText: {
//     marginLeft: 12,
//     fontSize: 14,
//     flex: 1,
//     color: '#333',
//   },
//   selectedOptionText: {
//     color: Colors.primary,
//     fontWeight: '500',
//   },
//   row: {
//     flexDirection: 'row',
//     marginBottom: 16,
//   },
//   inputContainer: {
//     marginBottom: 16,
//   },
//   input: {
//     padding: 12,
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     fontSize: 14,
//     minHeight: 48,
//   },
//   errorBorder: {
//     borderColor: '#FF6B6B',
//   },
//   errorText: {
//     color: '#FF6B6B',
//     fontSize: 12,
//     marginTop: 4,
//     marginLeft: 4,
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//     gap: 12,
//   },
//   cancelButton: {
//     flex: 1,
//     paddingVertical: 12,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//   },
//   cancelButtonText: {
//     color: '#666',
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   submitButton: {
//     flex: 1,
//     paddingVertical: 12,
//     borderRadius: 8,
//     backgroundColor: Colors.primary || '#007AFF',
//     alignItems: 'center',
//   },
//   disabledButton: {
//     backgroundColor: '#CCC',
//   },
//   submitButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });

// export default CustomModal;
