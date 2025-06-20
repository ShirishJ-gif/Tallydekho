import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../common/BottomButton';

const AddVendorModal = ({
  visible,
  onClose,
  showShippingAddress = false,
  showfirstButton = true,
  showSecondButton = false,

  // Headings & Labels
  headerText = 'Add New Vendor',
  subText = 'Fill the Form For information',
  vendorNameLabel = 'Vendor Name',
  contactNumberLabel = 'Contact Number',
  emailLabel = 'Email (Optional)',
  billingAddressLabel = 'Billing Address',
  shippingAddressLabel = 'Shipping Address',
  gstinLabel = 'GSTIN (Optional , with Validation)',
}) => {
  const [vendorName, setVendorName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [gstin, setGstin] = useState('');

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={styles.modal}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.header}>{headerText}</Text>
            <Text style={styles.subtext}>{subText}</Text>

            <View style={styles.formGroup}>
              <Text style={[styles.label, {marginTop: 6}]}>{vendorNameLabel}</Text>
              <TextInput
                style={styles.input}
                placeholder="Vendor Name"
                placeholderTextColor="#8F939E"
                value={vendorName}
                onChangeText={setVendorName}
              />
            </View>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>{contactNumberLabel}</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Phone number"
                  placeholderTextColor="#8F939E"
                  keyboardType="phone-pad"
                  value={contactNumber}
                  onChangeText={setContactNumber}
                />
              </View>

              <View style={styles.halfInput}>
                <Text style={styles.label}>{emailLabel}</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Email address"
                  placeholderTextColor="#8F939E"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>{billingAddressLabel}</Text>
              <TextInput
                style={[styles.input, {height: 60}]}
                placeholder="Enter billing address"
                placeholderTextColor="#8F939E"
                multiline
                value={billingAddress}
                onChangeText={setBillingAddress}
              />
            </View>

            {showShippingAddress && (
              <View style={styles.formGroup}>
                <Text style={styles.label}>{shippingAddressLabel}</Text>
                <TextInput
                  style={[styles.input, {height: 60}]}
                  placeholder="Enter shipping address"
                  placeholderTextColor="#8F939E"
                  multiline
                  value={shippingAddress}
                  onChangeText={setShippingAddress}
                />
              </View>
            )}

            <View style={styles.formGroup}>
              <Text style={styles.label}>{gstinLabel}</Text>
              <TextInput
                style={[styles.input, {height: 50}]}
                placeholder="GSTIN/VAT Number"
                placeholderTextColor="#8F939E"
                value={gstin}
                onChangeText={setGstin}
              />
            </View>
          </ScrollView>
        </View>
      </View>

      {showfirstButton && (
        <CustomBottomButton
          onPress={onClose}
          buttonText="Save"
          buttonColor="#07624C"
          textColor="#FFFFFF"
        />
      )}

      {showSecondButton && (
        <CustomBottomButton
          onPress={onClose}
          buttonText="Save & Use"
          buttonColor="#07624C"
          textColor="#FFFFFF"
          showSecondButton={true}
          secondButtonText="Save Only"
        />
      )}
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
    // backgroundColor: '#f7f7f7',
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: '90%',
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
  formGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    marginBottom: 6,
    color: '#8F939E',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border || '#D0D0D0',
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
    marginBottom: 14,
  },
  halfInput: {
    flex: 1,
  },
});

export default AddVendorModal;
