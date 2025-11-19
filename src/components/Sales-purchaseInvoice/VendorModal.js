import React, {useState, useEffect} from 'react';
import {
  Modal,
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
import CustomBottomButton from '../common/BottomButton';
import Icon from 'react-native-vector-icons/MaterialIcons';
import InvoicesModalStyles from '../../utils/InvoicesModalStyles';
import ModalStyles from '../../utils/ModalStyles';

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

  const [vendorName, setVendorName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [gstin, setGstin] = useState('');
  const [sameAsBilling, setSameAsBilling] = useState(false);

  useEffect(() => {
    if (sameAsBilling) {
      setShippingAddress(billingAddress);
    }
  }, [billingAddress, sameAsBilling]);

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

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity
        style={InvoicesModalStyles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}>
        <TouchableOpacity
          style={[InvoicesModalStyles.modalContainer, {flex: 1}]}
          activeOpacity={1}
          onPress={e => e.stopPropagation()}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{flex: 1}}>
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
              style={[ModalStyles.content, {marginTop: 4}]}
              contentContainerStyle={ModalStyles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled">
              <View style={InvoicesModalStyles.formGroup}>
                <Text style={[InvoicesModalStyles.label, {marginTop: 6}]}>
                  {vendorNameLabel}
                </Text>
                <TextInput
                  style={InvoicesModalStyles.input}
                  placeholder={placeholderName}
                  placeholderTextColor="#8F939E"
                  value={vendorName}
                  onChangeText={setVendorName}
                />
              </View>

              <View style={InvoicesModalStyles.row}>
                <View style={InvoicesModalStyles.halfInput}>
                  <Text style={InvoicesModalStyles.label}>
                    {contactNumberLabel}
                  </Text>
                  <TextInput
                    style={InvoicesModalStyles.input}
                    placeholder="Phone number"
                    placeholderTextColor="#8F939E"
                    keyboardType="phone-pad"
                    value={contactNumber}
                    onChangeText={setContactNumber}
                  />
                </View>

                <View style={InvoicesModalStyles.halfInput}>
                  <Text style={InvoicesModalStyles.label}>{emailLabel}</Text>
                  <TextInput
                    style={InvoicesModalStyles.input}
                    placeholder="Email address"
                    placeholderTextColor="#8F939E"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>

              <View style={InvoicesModalStyles.formGroup}>
                <Text style={InvoicesModalStyles.label}>
                  {billingAddressLabel}
                </Text>
                <TextInput
                  style={[InvoicesModalStyles.input, {height: 50}]}
                  placeholder="-"
                  placeholderTextColor="#8F939E"
                  multiline
                  value={billingAddress}
                  onChangeText={setBillingAddress}
                />
              </View>

              {showShippingAddress && (
                <View style={InvoicesModalStyles.formGroup}>
                  <TouchableOpacity
                    style={InvoicesModalStyles.checkboxContainer}
                    onPress={() => setSameAsBilling(!sameAsBilling)}
                    activeOpacity={0.8}>
                    <View
                      style={[
                        InvoicesModalStyles.checkboxBox,
                        {
                          backgroundColor: sameAsBilling ? '#34C759' : '#fff',
                        },
                      ]}>
                      {sameAsBilling && (
                        <Icon name="check" size={16} color="#fff" />
                      )}
                    </View>

                    <Text style={InvoicesModalStyles.checkboxLabel}>
                      Same as billing address
                    </Text>
                  </TouchableOpacity>

                  <Text style={InvoicesModalStyles.label}>
                    {shippingAddressLabel}
                  </Text>
                  <TextInput
                    style={[InvoicesModalStyles.input, {height: 50}]}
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
                  />
                </View>
              )}

              <View style={InvoicesModalStyles.formGroup}>
                <Text style={InvoicesModalStyles.label}>{gstinLabel}</Text>
                <TextInput
                  style={[InvoicesModalStyles.input, {height: 50}]}
                  placeholder="GSTIN/VAT Number"
                  placeholderTextColor="#8F939E"
                  value={gstin}
                  onChangeText={setGstin}
                />
              </View>
            </ScrollView>

            {/* Bottom Buttons */}
            {!isKeyboardVisible && showfirstButton && (
              <CustomBottomButton
                onPress={onClose}
                buttonText="Save"
                buttonColor="#07624C"
                textColor="#FFFFFF"
              />
            )}

            {!isKeyboardVisible && showSecondButton && (
              <CustomBottomButton
                onPress={() => {
                  if (vendorName.trim()) {
                    console.log('Saving and using vendor:', vendorName); // ✅ LOG HERE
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
                  }
                }}
                buttonText="Save & Use"
                buttonColor="#07624C"
                textColor="#FFFFFF"
                showSecondButton={true}
                secondButtonText="Save Only"
                secondButtonColor="#F7F9FC"
              />
            )}
          </KeyboardAvoidingView>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  // All styles moved to InvoicesModalStyles.js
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
