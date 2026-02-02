// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Modal,
//   ScrollView,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import Colors from '../../../../utils/Colors';
// import BillingDetailsModal from './BillingDetailsModal';

// const BuyCreditModal = ({
//   visible,
//   onClose,
//   selectedCreditOption,
//   onCreditOptionSelect,
//   onBuyNow,
// }) => {
//   const [showBillingModal, setShowBillingModal] = useState(false);

//   const creditOptionsData = [
//     {id: '200', credits: 200, price: 199},
//     {id: '500', credits: 500, price: 449},
//     {id: '1000', credits: 1000, price: 849},
//   ];

//   const purchaseHistoryData = [
//     {
//       invoice: 'INV-2025-0710-001',
//       date: '23 July 20',
//       amount: 0,
//       description: 'Single User',
//     },
//     {
//       invoice: 'INV-2025-0710-002',
//       date: '22 July 20',
//       amount: 2000,
//       description: '100 Credits',
//     },
//     {
//       invoice: 'INV-2025-0710-003',
//       date: '21 July 20',
//       amount: 0,
//       description: 'Single User',
//     },
//     {
//       invoice: 'INV-2025-0710-004',
//       date: '20 July 20',
//       amount: 2000,
//       description: '100 Credits',
//     },
//   ];

//   const handleBuyNow = () => {
//     setShowBillingModal(true);
//   };

//   const handleBillingClose = () => {
//     setShowBillingModal(false);
//   };

//   const handleBillingSubmit = () => {
//     // Handle billing submission
//     console.log('Billing submitted');
//   };

//   return (
//     <Modal
//       visible={visible}
//       transparent={true}
//       animationType="slide"
//       onRequestClose={onClose}>
//       <View style={styles.modalOverlay}>
//         <View style={styles.modalContent}>
//           {/* Header */}
//           <View style={styles.modalHeader}>
//             <View>
//               <Text style={styles.modalTitle}>Buy Credit</Text>
//               <Text style={styles.modalSubtitle}>
//                 Add credit to your account.
//               </Text>
//             </View>
//             <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//               <Icon name="x" size={24} color="#666" />
//             </TouchableOpacity>
//           </View>

//           <ScrollView
//             style={styles.content}
//             contentContainerStyle={styles.scrollContent}
//             showsVerticalScrollIndicator={false}
//             keyboardShouldPersistTaps="always"
//             bounces={false}>
//             {/* Choose Credit Section */}

//             <View style={styles.creditSection}>
//               <Text style={styles.sectionTitle}>Choose a credit</Text>

//               {creditOptionsData.map(option => (
//                 <TouchableOpacity
//                   key={option.id}
//                   style={[
//                     styles.creditOption,
//                     selectedCreditOption === option.id &&
//                       styles.selectedCreditOption,
//                   ]}
//                   onPress={() => onCreditOptionSelect(option.id)}>
//                   <View
//                     style={[
//                       styles.radioButton,
//                       selectedCreditOption === option.id &&
//                         styles.selectedRadioButton,
//                     ]}>
//                     {selectedCreditOption === option.id && (
//                       <View style={styles.radioButtonSelected} />
//                     )}
//                   </View>
//                   <View style={styles.creditOptionContent}>
//                     <Text style={styles.creditAmount}>
//                       {option.credits} Credits
//                     </Text>
//                     <Text style={styles.creditPrice}>₹{option.price}</Text>
//                   </View>
//                 </TouchableOpacity>
//               ))}
//             </View>

//             {/* Buy Now Button */}
//             <TouchableOpacity
//               style={styles.buyNowButton}
//               onPress={handleBuyNow}>
//               <Text style={styles.buyNowText}>Buy Now</Text>
//             </TouchableOpacity>

//             {/* Purchase History Section */}
//             <View style={styles.purchaseHistorySection}>
//               <Text style={styles.sectionTitle}>Purchase History</Text>

//               {purchaseHistoryData.map(item => (
//                 <View key={item.invoice} style={styles.purchaseItem}>
//                   <Icon name="file-text" size={20} color="#9CA3AF" />
//                   <View style={styles.purchaseInfo}>
//                     <Text style={styles.invoiceNumber}>{item.invoice}</Text>
//                     <Text style={styles.purchaseDate}>{item.date}</Text>
//                   </View>
//                   <View style={styles.purchaseAmount}>
//                     <Text style={styles.amount}>₹{item.amount.toFixed(2)}</Text>
//                     <Text style={styles.description}>{item.description}</Text>
//                   </View>
//                 </View>
//               ))}
//             </View>
//           </ScrollView>
//         </View>
//       </View>

//       {/* Billing Details Modal */}
//       <BillingDetailsModal
//         visible={showBillingModal}
//         onClose={handleBillingClose}
//         onSubmit={handleBillingSubmit}
//       />
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'flex-end',
//   },
//   modalContent: {
//     backgroundColor: '#F4F5FA',
//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//     maxHeight: '85%',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//     marginTop: 8,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   modalSubtitle: {
//     fontSize: 12,
//     color: '#8F939E',
//     marginTop: 2,
//   },
//   closeButton: {
//     padding: 4,
//   },
//   content: {
//     paddingHorizontal: 12,
//     paddingTop: 10,
//   },
//   scrollContent: {
//     paddingBottom: 10,
//   },
//   creditSection: {
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 12,
//   },
//   creditOption: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 8,
//     marginBottom: 8,
//     backgroundColor: '#fff',
//     paddingVertical: 16,
//   },
//   selectedCreditOption: {
//     borderColor: '#07624C',
//     borderWidth: 1,
//     backgroundColor: '#fff',
//   },
//   radioButton: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     borderWidth: 2,
//     borderColor: '#D1D5DB',
//     marginRight: 16,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   radioButtonSelected: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: '#34C759',
//   },
//   selectedRadioButton: {
//     borderColor: '#34C759',
//   },
//   creditOptionContent: {
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   creditAmount: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#111111',
//     marginBottom: 4,
//   },
//   creditPrice: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#111111',
//   },
//   buyNowButton: {
//     backgroundColor: '#07624C',
//     paddingVertical: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   buyNowText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFF',
//   },
//   purchaseHistorySection: {
//     marginBottom: 20,
//   },
//   purchaseItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 8,
//     marginBottom: 8,
//     backgroundColor: '#fff',
//   },
//   purchaseInfo: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   invoiceNumber: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: '#111111',
//     marginBottom: 2,
//   },
//   purchaseDate: {
//     fontSize: 10,
//     color: '#8F939E',
//   },
//   purchaseAmount: {
//     alignItems: 'flex-end',
//   },
//   amount: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#111111',
//     marginBottom: 2,
//   },
//   description: {
//     fontSize: 10,
//     color: '#8F939E',
//   },
// });

// export default BuyCreditModal;

import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';
import {useInputNavigation} from '../../../stocksManagement/StockOverview/TotalStock/Components/inputNavigation';
import {validateEmail, validatePhoneNumber} from '../../../../utils/Validations';

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

const BuyCreditModal = ({
  visible,
  onClose,
  selectedCreditOption,
  onCreditOptionSelect,
  onBuyNow,
}) => {
  const [submitState, setSubmitState] = useState('submit');
  const [showStatesDropdown, setShowStatesDropdown] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [mobileError, setMobileError] = useState('');
  const initialFormData = {
    name: 'Party A',
    email: '',
    mobile: '',
    companyName: '',
    states: '',
    gstNumber: '',
    address: '',
  };
  const [formData, setFormData] = useState(initialFormData);

  const scrollViewRef = useRef(null);
  const fieldCount = 6; // Name, Email, Mobile, Company Name, GST Number, Address
  const {
    getInputRef,
    handleSubmitEditing,
  } = useInputNavigation(fieldCount, scrollViewRef);

  const creditOptionsData = [
    {id: '200', credits: 200, price: 199},
    {id: '500', credits: 500, price: 449},
    {id: '1000', credits: 1000, price: 849},
  ];

  const updateFormData = (key, value) => {
    setFormData(prev => ({...prev, [key]: value}));
    if (key === 'email') setEmailError('');
    if (key === 'mobile') setMobileError('');
  };

  const validateForm = () => {
    const e = validateEmail(formData.email);
    const m = validatePhoneNumber(formData.mobile);
    setEmailError(e);
    setMobileError(m);
    return !e && !m;
  };

  const handleStateSelect = state => {
    updateFormData('states', state);
    setShowStatesDropdown(false);
  };

  const handleClose = () => {
    setFormData(initialFormData);
    setEmailError('');
    setMobileError('');
    setSubmitState('submit');
    setShowStatesDropdown(false);
    onClose();
  };

  const handleBuyNow = async () => {
    if (!validateForm()) return;
    setSubmitState('process');
    setTimeout(() => {
      setSubmitState('done');
      setTimeout(() => {
        setSubmitState('submit');
        onBuyNow?.();
        handleClose();
      }, 2000);
    }, 1500);
  };

  const getSubmitButtonContent = () => {
    switch (submitState) {
      case 'process':
        return (
          <>
            <Icon name="loader" size={16} color={Colors.white} style={styles.spinningIcon} />
            <Text style={styles.buyNowText}>Process</Text>
          </>
        );
      case 'done':
        return (
          <>
            <Icon name="check" size={16} color={Colors.white} />
            <Text style={styles.buyNowText}>Done</Text>
          </>
        );
      default:
        return <Text style={styles.buyNowText}>Buy Now</Text>;
    }
  };

  const getSubmitButtonStyle = () => {
    switch (submitState) {
      case 'process':
        return [styles.buyNowButton, styles.processButton];
      case 'done':
        return [styles.buyNowButton, styles.doneButton];
      default:
        return styles.buyNowButton;
    }
  };

  return (
      <CustomAnimatedModal
        visible={visible}
        onClose={handleClose}
        scrollable={true}
        showCloseButton={false}>
      {/* Custom Header with Subtitle */}
      <View style={styles.modalHeader}>
        <View style={{flex: 1}}>
          <Text style={styles.modalTitle}>Buy Credit</Text>
          <Text style={styles.modalSubtitle}>
            Add credit to your account.
          </Text>
        </View>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <Icon name="x" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Choose Credit Section */}
      <View style={styles.creditSection}>
        <Text style={styles.sectionTitle}>Choose a credit</Text>
        {creditOptionsData.map(option => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.creditOption,
              selectedCreditOption === option.id && styles.selectedCreditOption,
            ]}
            onPress={() => onCreditOptionSelect(option.id)}>
            <View
              style={[
                styles.radioButton,
                selectedCreditOption === option.id && styles.selectedRadioButton,
              ]}>
              {selectedCreditOption === option.id && (
                <View style={styles.radioButtonSelected} />
              )}
            </View>
            <View style={styles.creditOptionContent}>
              <Text style={styles.creditAmount}>{option.credits} Credits</Text>
              <Text style={styles.creditPrice}>₹{option.price}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Billing Details */}
      <View style={styles.billingSection}>
        <Text style={styles.sectionTitle}>Billing Details</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            ref={getInputRef(0)}
            style={styles.textInput}
            value={formData.name}
            onChangeText={text => updateFormData('name', text)}
            placeholder="Enter name"
            placeholderTextColor="#8F939E"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => handleSubmitEditing(0, 1, 'next')}
          />
        </View>
        <View style={styles.rowContainer}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              ref={getInputRef(1)}
              style={[styles.textInput, emailError ? styles.textInputError : null]}
              value={formData.email}
              onChangeText={text => updateFormData('email', text)}
              placeholder="Enter email address"
              placeholderTextColor="#8F939E"
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => handleSubmitEditing(1, 2, 'next')}
              onBlur={() => setEmailError(validateEmail(formData.email))}
            />
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
          </View>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Mobile number</Text>
            <TextInput
              ref={getInputRef(2)}
              style={[styles.textInput, mobileError ? styles.textInputError : null]}
              value={formData.mobile}
              onChangeText={text => updateFormData('mobile', text)}
              placeholder="Enter phone number"
              placeholderTextColor="#8F939E"
              keyboardType="phone-pad"
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => handleSubmitEditing(2, 3, 'next')}
              onBlur={() => setMobileError(validatePhoneNumber(formData.mobile))}
            />
            {mobileError ? <Text style={styles.errorText}>{mobileError}</Text> : null}
          </View>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Company Name</Text>
          <TextInput
            ref={getInputRef(3)}
            style={styles.textInput}
            value={formData.companyName}
            onChangeText={text => updateFormData('companyName', text)}
            placeholder="Enter company name"
            placeholderTextColor="#8F939E"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => handleSubmitEditing(3, 4, 'next')}
          />
        </View>
        <View style={styles.rowContainer}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>States *</Text>
            <TouchableOpacity
              style={styles.dropdownInput}
              onPress={() => setShowStatesDropdown(!showStatesDropdown)}>
              <Text
                style={[styles.dropdownText, !formData.states && styles.placeholderText]}>
                {formData.states || 'States'}
              </Text>
              <Icon
                name={showStatesDropdown ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#667085"
              />
            </TouchableOpacity>
            {showStatesDropdown && (
              <View style={styles.dropdownOptions}>
                <ScrollView
                  style={styles.dropdownOptionsScroll}
                  contentContainerStyle={styles.dropdownOptionsContent}
                  showsVerticalScrollIndicator={true}
                  nestedScrollEnabled={true}
                  keyboardShouldPersistTaps="handled">
                  {states.map((state, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.dropdownOption,
                        formData.states === state && styles.selectedOption,
                      ]}
                      onPress={() => handleStateSelect(state)}>
                      <Text
                        style={[
                          styles.dropdownOptionText,
                          formData.states === state && styles.selectedOptionText,
                        ]}>
                        {state}
                      </Text>
                      {formData.states === state && (
                        <Icon name="check" size={16} color="#10B981" />
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>GST Number</Text>
            <TextInput
              ref={getInputRef(4)}
              style={styles.textInput}
              value={formData.gstNumber}
              onChangeText={text => updateFormData('gstNumber', text)}
              placeholder="Enter GST number"
              placeholderTextColor="#8F939E"
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => handleSubmitEditing(4, 5, 'next')}
            />
          </View>
        </View>
        <View style={{paddingBottom:20}}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Address</Text>
          <TextInput
            ref={getInputRef(5)}
            style={[styles.textInput, styles.multilineInput]}
            value={formData.address}
            onChangeText={text => updateFormData('address', text)}
            placeholder="Enter address"
            placeholderTextColor="#8F939E"
            multiline
            numberOfLines={3}
            returnKeyType="done"
            blurOnSubmit={true}
            onSubmitEditing={() => handleSubmitEditing(5, null, 'done')}
          />
        </View>
        </View>
      </View>

      {/* Buy Now / Submit Button */}
      <View style={{marginTop: 10, marginBottom: 10}}>
        <TouchableOpacity
          style={getSubmitButtonStyle()}
          onPress={handleBuyNow}
          disabled={submitState === 'process'}>
          {getSubmitButtonContent()}
        </TouchableOpacity>
      </View>
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#8F939E',
    marginTop: 2,
  },
  closeButton: {
    padding: 4,
  },
  creditSection: {
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    marginTop:6
  },
  creditOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
    paddingVertical: 16,
  },
  selectedCreditOption: {
    borderColor: '#07624C',
    borderWidth: 1,
    backgroundColor: '#fff',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#34C759',
  },
  selectedRadioButton: {
    borderColor: '#34C759',
  },
  creditOptionContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  creditAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111111',
    marginBottom: 4,
  },
  creditPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111111',
  },
  buyNowButton: {
    backgroundColor: '#07624C',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingVertical: 12,
    gap: 8,
  },
  buyNowText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  processButton: {
    backgroundColor: '#059669',
  },
  doneButton: {
    backgroundColor: '#059669',
  },
  spinningIcon: {},
  billingSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  inputGroup: {
    marginBottom: 10,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8F939E',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  textInputError: {
    borderColor: '#EF4444',
    borderWidth: 1,
  },
  errorText: {
    fontSize: 11,
    color: '#EF4444',
    marginTop: 4,
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  halfWidth: {
    flex: 1,
  },
  dropdownInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 14,
    color: '#111827',
  },
  placeholderText: {
    color: '#9CA3AF',
  },
  dropdownOptions: {
    marginTop: 4,
    height: 200,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
  },
  dropdownOptionsScroll: {
    flex: 1,
  },
  dropdownOptionsContent: {
    paddingBottom: 8,
  },
  dropdownOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  selectedOption: {
    backgroundColor: '#F0F9FF',
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#374151',
  },
  selectedOptionText: {
    color: '#10B981',
    fontWeight: '500',
  },
});

export default BuyCreditModal;
