import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import Colors from '../../utils/Colors';
import CustomAnimatedModal from '../common/CustomAnimatedModal';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Checkbox } from '../Helper/HelperComponents';
import InvoicesModalStyles from '../../utils/InvoicesModalStyles';
import ModalStyles from '../../utils/ModalStyles';
import { useInputNavigation } from '../stocksManagement/StockOverview/TotalStock/Components/inputNavigation';

const AddVendorModal = ({
  visible,
  onClose,
  showShippingAddress = false,
  showfirstButton = true,
  showSecondButton = false,
  onSaveAndUse,

  headerText = 'Add New Vendor',
  subText = 'Fill the Form For information',
  vendorNameLabel = 'Vendor Name',
  contactNumberLabel = 'Contact Number',
  emailLabel = 'Email (Optional)',
  billingAddressLabel = 'Billing Address',
  shippingAddressLabel = 'Shipping Address',
  gstinLabel = 'GSTIN (Optional , with Validation)',
  placeholderName = 'Vendor Name',
}) => {
  // Keyboard state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const scrollViewRef = useRef(null);

  const [vendorName, setVendorName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [gstin, setGstin] = useState('');
  const [sameAsBilling, setSameAsBilling] = useState(false);

  // Validation states
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [nameError, setNameError] = useState('');

  // Field names in order (dynamic based on showShippingAddress)
  const fieldNames = showShippingAddress
    ? ['vendorName', 'contactNumber', 'email', 'billingAddress', 'shippingAddress', 'gstin']
    : ['vendorName', 'contactNumber', 'email', 'billingAddress', 'gstin'];

  // Use input navigation hook
  const {
    getInputRef,
    getContainerRef,
    handleInputFocus,
    handleContainerLayout,
    clearInputRefs,
    getKeyboardType,
    handleSubmitEditing,
  } = useInputNavigation(fieldNames.length, scrollViewRef);

  // Validation functions
  const validatePhoneNumber = (phone) => {
    if (!phone.trim()) {
      return ''; // Allow empty if optional
    }
    // Remove spaces, dashes, parentheses for validation
    const cleanedPhone = phone.replace(/[\s\-\(\)]/g, '');

    // Check if it contains only digits and optional + at start
    const phoneRegex = /^\+?\d{10,15}$/;

    if (!phoneRegex.test(cleanedPhone)) {
      return 'Please enter a valid phone number (10-15 digits)';
    }
    return '';
  };

  const validateEmail = (emailValue) => {
    if (!emailValue.trim()) {
      return ''; // Allow empty if optional
    }
    // Standard email regex pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  useEffect(() => {
    if (sameAsBilling) {
      setShippingAddress(billingAddress);
    }
  }, [billingAddress, sameAsBilling]);

  // Reset form and errors when modal closes
  useEffect(() => {
    if (!visible) {
      // Reset all form fields
      setVendorName('');
      setContactNumber('');
      setEmail('');
      setBillingAddress('');
      setShippingAddress('');
      setGstin('');
      setSameAsBilling(false);
      // Reset all errors
      setNameError('');
      setPhoneError('');
      setEmailError('');
      // Clear input refs
      clearInputRefs();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // Keyboard event listeners
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidHideListener?.remove();
      keyboardDidShowListener?.remove();
    };
  }, []);

  const handleSave = () => {
    // Clear previous errors
    const newErrors = {};

    // Validate mandatory name field
    if (!vendorName.trim()) {
      newErrors.name = 'Name is required';
      setNameError('Name is required');
    } else {
      setNameError('');
    }

    // Validate phone and email
    const phoneValidationError = validatePhoneNumber(contactNumber);
    const emailValidationError = validateEmail(email);

    if (phoneValidationError) {
      newErrors.phone = phoneValidationError;
      setPhoneError(phoneValidationError);
    } else {
      setPhoneError('');
    }

    if (emailValidationError) {
      newErrors.email = emailValidationError;
      setEmailError(emailValidationError);
    } else {
      setEmailError('');
    }

    // If there are validation errors, don't save
    if (Object.keys(newErrors).length > 0) {
      // Scroll to first error
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({y: 0, animated: true});
      }, 100);
      return;
    }

    // onClose();
    
  };

  const handleSaveAndUse = () => {
    // Clear previous errors
    const newErrors = {};

    // Validate mandatory name field
    if (!vendorName.trim()) {
      newErrors.name = 'Name is required';
      setNameError('Name is required');
    } else {
      setNameError('');
    }

    // Validate phone and email
    const phoneValidationError = validatePhoneNumber(contactNumber);
    const emailValidationError = validateEmail(email);

    if (phoneValidationError) {
      newErrors.phone = phoneValidationError;
      setPhoneError(phoneValidationError);
    } else {
      setPhoneError('');
    }

    if (emailValidationError) {
      newErrors.email = emailValidationError;
      setEmailError(emailValidationError);
    } else {
      setEmailError('');
    }

    // If there are validation errors, don't save
    if (Object.keys(newErrors).length > 0) {
      // Scroll to first error
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({y: 0, animated: true});
      }, 100);
      return;
    }

    console.log('Saving and using vendor:', vendorName);
    onClose();
    onSaveAndUse?.(vendorName.trim());
    // clear fields
    setVendorName('');
    setContactNumber('');
    setEmail('');
    setBillingAddress('');
    setShippingAddress('');
    setGstin('');
    setSameAsBilling(false);
    setPhoneError('');
    setEmailError('');
    setNameError('');
  };

  return (
    <CustomAnimatedModal
      visible={visible}
      onClose={onClose}
      showCloseButton={false}
      scrollable={false}
      maxHeight={isKeyboardVisible ? '90%' : '85%'}
      statusBarTranslucent={true}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        style={{}}>
        <View style={InvoicesModalStyles.header}>
          <Text style={InvoicesModalStyles.headerTitle}>{headerText}</Text>
          <TouchableOpacity
            onPress={onClose}
            style={InvoicesModalStyles.closeButton}>
            <Icon name="close" color={'#6F7C97'} size={26} />
          </TouchableOpacity>
        </View>
        <Text style={InvoicesModalStyles.subtext}>{subText}</Text>

        <ScrollView
          ref={scrollViewRef}
          style={[ModalStyles.content, { marginTop: 4 }]}
          contentContainerStyle={[
            ModalStyles.scrollContent,
            isKeyboardVisible && styles.keyboardPadding,
            !isKeyboardVisible && styles.normalPadding,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          bounces={true}>
          <View
            style={InvoicesModalStyles.formGroup}
            ref={getContainerRef(0)}
            onLayout={e => handleContainerLayout(0, e)}>
            <Text style={[InvoicesModalStyles.label, { marginTop: 6 }]}>
              {vendorNameLabel} <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              ref={getInputRef(0)}
              style={[
                InvoicesModalStyles.input,
                nameError && styles.inputError,
              ]}
              placeholder={placeholderName}
              placeholderTextColor="#8F939E"
              autoCorrect={false}
              multiline={false}
              numberOfLines={1}
              value={vendorName}
              onChangeText={(text) => {
                setVendorName(text);
                // Clear error when user starts typing
                if (nameError) {
                  setNameError('');
                }
              }}
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => {
                const nextRef = getInputRef(1);
                if (nextRef?.current) {
                  setTimeout(() => {
                    nextRef.current?.focus();
                  }, 50);
                }
              }}
              onFocus={() => handleInputFocus(0)}
            />
            {nameError && (
              <Text style={styles.errorText}>{nameError}</Text>
            )}
          </View>

          <View style={InvoicesModalStyles.row}>
            <View
              style={InvoicesModalStyles.halfInput}
              ref={getContainerRef(1)}
              onLayout={e => handleContainerLayout(1, e)}>
              <Text style={InvoicesModalStyles.label}>
                {contactNumberLabel}
              </Text>
              <TextInput
                ref={getInputRef(1)}
                style={[
                  InvoicesModalStyles.input,
                  phoneError && styles.inputError,
                ]}
                placeholder="Phone number"
                placeholderTextColor="#8F939E"
                keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'phone-pad'}
                autoCorrect={false}
                multiline={false}
                numberOfLines={1}
                value={contactNumber}
                onChangeText={(text) => {
                  setContactNumber(text);
                  // Clear error when user starts typing
                  if (phoneError) {
                    setPhoneError('');
                  }
                }}
                onBlur={() => {
                  // Validate on blur
                  const error = validatePhoneNumber(contactNumber);
                  setPhoneError(error);
                }}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => {
                  const nextRef = getInputRef(2);
                  if (nextRef?.current) {
                    setTimeout(() => {
                      nextRef.current?.focus();
                    }, 50);
                  }
                }}
                onFocus={() => handleInputFocus(1)}
              />
              {phoneError ? (
                <Text style={styles.errorText}>{phoneError}</Text>
              ) : null}
            </View>

            <View
              style={InvoicesModalStyles.halfInput}
              ref={getContainerRef(2)}
              onLayout={e => handleContainerLayout(2, e)}>
              <Text style={InvoicesModalStyles.label}>{emailLabel}</Text>
              <TextInput
                ref={getInputRef(2)}
                style={[
                  InvoicesModalStyles.input,
                  emailError && styles.inputError,
                ]}
                placeholder="Email address"
                placeholderTextColor="#8F939E"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                multiline={false}
                numberOfLines={1}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  // Clear error when user starts typing
                  if (emailError) {
                    setEmailError('');
                  }
                }}
                onBlur={() => {
                  // Validate on blur
                  const error = validateEmail(email);
                  setEmailError(error);
                }}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => {
                  const nextRef = getInputRef(3);
                  if (nextRef?.current) {
                    setTimeout(() => {
                      nextRef.current?.focus();
                    }, 50);
                  }
                }}
                onFocus={() => handleInputFocus(2)}
              />
              {emailError ? (
                <Text style={styles.errorText}>{emailError}</Text>
              ) : null}
            </View>
          </View>

          <View
            style={InvoicesModalStyles.formGroup}
            ref={getContainerRef(3)}
            onLayout={e => handleContainerLayout(3, e)}>
            <Text style={InvoicesModalStyles.label}>
              {billingAddressLabel}
            </Text>
            <TextInput
              ref={getInputRef(3)}
              style={[InvoicesModalStyles.input, { height: 50 }]}
              placeholder="-"
              placeholderTextColor="#8F939E"
              multiline
              value={billingAddress}
              onChangeText={setBillingAddress}
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => {
                const nextIndex = showShippingAddress ? 4 : 4;
                const nextRef = getInputRef(nextIndex);
                if (nextRef?.current) {
                  setTimeout(() => {
                    nextRef.current?.focus();
                  }, 50);
                }
              }}
              onFocus={() => handleInputFocus(3)}
            />
          </View>

          {showShippingAddress && (
            <View>
              <View
                style={[InvoicesModalStyles.formGroup0, { marginTop: 10 }]}
                ref={getContainerRef(4)}
                onLayout={e => handleContainerLayout(4, e)}
              >
                <Checkbox
                  checked={sameAsBilling}
                  onPress={() => setSameAsBilling(!sameAsBilling)}
                  label="Same as billing address"
                />
              </View>


              <Text style={InvoicesModalStyles.label}>
                {shippingAddressLabel}
              </Text>
              <TextInput
                ref={getInputRef(4)}
                style={[InvoicesModalStyles.input, { height: 50 }]}
                placeholder="-"
                placeholderTextColor="#8F939E"
                multiline
                value={shippingAddress}
                onChangeText={text => {
                  setShippingAddress(text);
                  if (sameAsBilling && text !== billingAddress) {
                    setSameAsBilling(false);
                  }
                }}
                editable={!sameAsBilling}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => {
                  const nextRef = getInputRef(5);
                  if (nextRef?.current) {
                    setTimeout(() => {
                      nextRef.current?.focus();
                    }, 50);
                  }
                }}
                onFocus={() => handleInputFocus(4)}
              />
            </View>
          )}

          <View
            style={InvoicesModalStyles.formGroup}
            ref={getContainerRef(showShippingAddress ? 5 : 4)}
            onLayout={e => handleContainerLayout(showShippingAddress ? 5 : 4, e)}>
            <Text style={InvoicesModalStyles.label}>{gstinLabel}</Text>
            <TextInput
              ref={getInputRef(showShippingAddress ? 5 : 4)}
              style={[InvoicesModalStyles.input, { height: 50 }]}
              placeholder="GSTIN/VAT Number"
              placeholderTextColor="#8F939E"
              value={gstin}
              onChangeText={setGstin}
              returnKeyType="done"
              blurOnSubmit={true}
              onSubmitEditing={() => {
                Keyboard.dismiss();
              }}
              onFocus={() => handleInputFocus(showShippingAddress ? 5 : 4)}
            />
          </View>
          {isKeyboardVisible && <View style={styles.bottomSpacer} />}
        </ScrollView>

        {/* Bottom Buttons */}
        {showfirstButton && (
          <View style={[styles.buttonsRow, isKeyboardVisible && styles.buttonsWithKeyboard]}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() => {
                Keyboard.dismiss();
                setTimeout(() => handleSave(), 100);
              }}>
              <Text style={styles.primaryText}>Save</Text>
            </TouchableOpacity>
          </View>
        )}

        {showSecondButton && (
          <View style={[styles.buttonsRow, isKeyboardVisible && styles.buttonsWithKeyboard]}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() => {
                Keyboard.dismiss();
                setTimeout(() => handleSaveAndUse(), 100);
              }}>
              <Text style={styles.primaryText}>Save & Use</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.secondaryButton,
                Platform.OS === 'ios' && { marginBottom: 16 },
              ]}
              activeOpacity={0.85}
              onPress={() => {
                Keyboard.dismiss();
                setTimeout(() => handleSave(), 100);
              }}
            >
              <Text style={styles.secondaryText}>Save Only</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  buttonsRow: {
    flexDirection: 'column',
    gap: 12,
    marginTop: 12,
  },
  primaryButton: {
    backgroundColor: '#07624C',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryText: {
    color: '#041B29',
    fontSize: 16,
    fontWeight: '600',
  },
  keyboardPadding: {
    paddingBottom: Platform.OS === 'ios' ? 40 : 10,
  },
  normalPadding: {
    paddingBottom: 20,
  },
  bottomSpacer: {
    height: Platform.OS === 'ios' ? 60 : 60,
  },
  inputError: {
    borderColor: '#FF3B30',
    borderWidth: 1.5,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  buttonsWithKeyboard: {
    marginBottom: 4,
  },
  required: {
    color: '#EF4444',
    fontWeight: '400',
  },
});

export default AddVendorModal;

//Hiding CustomBottomButton

// import React, {useState, useEffect} from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   StyleSheet,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
// } from 'react-native';
// import Colors from '../../utils/Colors';
// import CustomBottomButton from '../common/BottomButton';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// const AddVendorModal = ({
//   visible,
//   onClose,
//   showShippingAddress = false,
//   showfirstButton = true,
//   showSecondButton = false,
//   headerText = 'Add New Vendor',
//   subText = 'Fill the Form For information',
//   vendorNameLabel = 'Vendor Name',
//   contactNumberLabel = 'Contact Number',
//   emailLabel = 'Email (Optional)',
//   billingAddressLabel = 'Billing Address',
//   shippingAddressLabel = 'Shipping Address',
//   gstinLabel = 'GSTIN (Optional , with Validation)',
//   placeholderName = 'Vendor Name',
// }) => {
//   const [vendorName, setVendorName] = useState('');
//   const [contactNumber, setContactNumber] = useState('');
//   const [email, setEmail] = useState('');
//   const [billingAddress, setBillingAddress] = useState('');
//   const [shippingAddress, setShippingAddress] = useState('');
//   const [gstin, setGstin] = useState('');
//   const [sameAsBilling, setSameAsBilling] = useState(true);
//   const [isInputFocused, setIsInputFocused] = useState(false);

//   useEffect(() => {
//     if (sameAsBilling) {
//       setShippingAddress(billingAddress);
//     }
//   }, [billingAddress, sameAsBilling]);

//   return (
//     <Modal visible={visible} transparent animationType="slide">
//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         style={styles.backdrop}>
//         <TouchableOpacity
//           style={styles.backdropTouchable}
//           activeOpacity={1}
//           onPress={Keyboard.dismiss}
//         />
//         <View style={styles.modal}>
//           <ScrollView
//             showsVerticalScrollIndicator={false}
//             keyboardShouldPersistTaps="handled">
//             <Text style={styles.header}>{headerText}</Text>
//             <Text style={InvoicesModalStyles.subtext}>{subText}</Text>

//             <View style={InvoicesModalStyles.formGroup}>
//               <Text style={[InvoicesModalStyles.label, {marginTop: 6}]}>
//                 {vendorNameLabel}
//               </Text>
//               <TextInput
//                 style={InvoicesModalStyles.input}
//                 placeholder={placeholderName}
//                 placeholderTextColor="#8F939E"
//                 value={vendorName}
//                 onChangeText={setVendorName}
//                 onFocus={() => setIsInputFocused(true)}
//                 onBlur={() => setIsInputFocused(false)}
//               />
//             </View>

//             <View style={InvoicesModalStyles.row}>
//               <View style={InvoicesModalStyles.halfInput}>
//                 <Text style={InvoicesModalStyles.label}>{contactNumberLabel}</Text>
//                 <TextInput
//                   style={InvoicesModalStyles.input}
//                   placeholder="Phone number"
//                   placeholderTextColor="#8F939E"
//                   keyboardType="phone-pad"
//                   value={contactNumber}
//                   onChangeText={setContactNumber}
//                   onFocus={() => setIsInputFocused(true)}
//                   onBlur={() => setIsInputFocused(false)}
//                 />
//               </View>

//               <View style={InvoicesModalStyles.halfInput}>
//                 <Text style={InvoicesModalStyles.label}>{emailLabel}</Text>
//                 <TextInput
//                   style={InvoicesModalStyles.input}
//                   placeholder="Email address"
//                   placeholderTextColor="#8F939E"
//                   keyboardType="email-address"
//                   value={email}
//                   onChangeText={setEmail}
//                   onFocus={() => setIsInputFocused(true)}
//                   onBlur={() => setIsInputFocused(false)}
//                 />
//               </View>
//             </View>

//             <View style={InvoicesModalStyles.formGroup}>
//               <Text style={InvoicesModalStyles.label}>{billingAddressLabel}</Text>
//               <TextInput
//                 style={[InvoicesModalStyles.input, {height: 50}]}
//                 placeholder="-"
//                 placeholderTextColor="#8F939E"
//                 multiline
//                 value={billingAddress}
//                 onChangeText={setBillingAddress}
//                 onFocus={() => setIsInputFocused(true)}
//                 onBlur={() => setIsInputFocused(false)}
//               />
//             </View>

//             {showShippingAddress && (
//               <View style={InvoicesModalStyles.formGroup}>
//                 <TouchableOpacity
//                   style={InvoicesModalStyles.checkboxContainer}
//                   onPress={() => setSameAsBilling(!sameAsBilling)}
//                   activeOpacity={0.8}>
//                   <View
//                     style={[
//                       InvoicesModalStyles.checkboxBox,
//                       {
//                         backgroundColor: sameAsBilling ? '#34C759' : '#fff',
//                       },
//                     ]}>
//                     {sameAsBilling && (
//                       <Icon name="check" size={16} color="#fff" />
//                     )}
//                   </View>
//                   <Text style={InvoicesModalStyles.checkboxLabel}>
//                     Same as billing address
//                   </Text>
//                 </TouchableOpacity>

//                 <Text style={InvoicesModalStyles.label}>{shippingAddressLabel}</Text>
//                 <TextInput
//                   style={[InvoicesModalStyles.input, {height: 50}]}
//                   placeholder="-"
//                   placeholderTextColor="#8F939E"
//                   multiline
//                   value={shippingAddress}
//                   onChangeText={text => {
//                     setShippingAddress(text);
//                     if (sameAsBilling && text !== billingAddress) {
//                       setSameAsBilling(false);
//                     }
//                   }}
//                   editable={!sameAsBilling}
//                   onFocus={() => setIsInputFocused(true)}
//                   onBlur={() => setIsInputFocused(false)}
//                 />
//               </View>
//             )}

//             <View style={InvoicesModalStyles.formGroup}>
//               <Text style={InvoicesModalStyles.label}>{gstinLabel}</Text>
//               <TextInput
//                 style={[InvoicesModalStyles.input, {height: 50}]}
//                 placeholder="GSTIN/VAT Number"
//                 placeholderTextColor="#8F939E"
//                 value={gstin}
//                 onChangeText={setGstin}
//                 onFocus={() => setIsInputFocused(true)}
//                 onBlur={() => setIsInputFocused(false)}
//               />
//             </View>
//           </ScrollView>
//         </View>
//         {!isInputFocused && showfirstButton && (
//           <CustomBottomButton
//             onPress={onClose}
//             buttonText="Save"
//             buttonColor="#07624C"
//             textColor="#FFFFFF"
//           />
//         )}
//         {!isInputFocused && showSecondButton && (
//           <CustomBottomButton
//             onPress={onClose}
//             buttonText="Save & Use"
//             buttonColor="#07624C"
//             textColor="#FFFFFF"
//             showSecondButton={true}
//             secondButtonText="Save Only"
//           />
//         )}
//       </KeyboardAvoidingView>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   backdrop: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     backgroundColor: 'rgba(0,0,0,0.3)',
//   },
//   backdropTouchable: {
//     flex: 1,
//   },
//   modal: {
//     backgroundColor: '#F4F5FA',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 16,
//     maxHeight: '85%',
//   },
//   header: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 6,
//   },
//   subtext: {
//     color: 'gray',
//     marginBottom: 16,
//     fontSize: 13,
//   },
//   formGroup: {
//     marginBottom: 14,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '400',
//     marginBottom: 6,
//     color: '#8F939E',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: Colors.border || '#D0D0D0',
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 13,
//     backgroundColor: '#FFF',
//     color: '#000',
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: 10,
//     marginBottom: 14,
//   },
//   halfInput: {
//     flex: 1,
//   },
//   checkboxContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   checkboxLabel: {
//     fontSize: 14,
//     color: '#8F939E',
//   },
//   checkboxBox: {
//     width: 20,
//     height: 20,
//     borderRadius: 4,
//     borderWidth: 1.5,
//     borderColor: '#F0EFF4',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 8,
//   },
// });

// export default AddVendorModal;
