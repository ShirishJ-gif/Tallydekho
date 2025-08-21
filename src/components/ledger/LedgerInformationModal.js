import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Colors from '../../utils/Colors';

const LedgerInformationModal = ({visible, onClose}) => {
  return (
    <>
      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={onClose}>
        <TouchableOpacity
          activeOpacity={1}
          style={styles.overlay}
          onPress={onClose}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.modalContent}
            onPress={e => e.stopPropagation()}>
            <View style={styles.headerRow}>
              <MaterialIcons
                name="info"
                size={22}
                color={Colors.primaryText}
                style={{marginRight: 8}}
              />
              <Text style={styles.title}>Information</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <MaterialIcons name="close" size={22} color={'#6F7C97'} />
              </TouchableOpacity>
            </View>
            <ScrollView
              style={{marginTop: 8}}
              showsVerticalScrollIndicator={false}>
              <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>GST</Text>
                <Text style={styles.infoText}>GSTIN: 27ABCDE1234F2Z5</Text>
                <Text style={styles.infoText}>GST Rate: 18 %</Text>
                <Text style={styles.infoText}>HSN/SAC: 998313</Text>
              </View>
              <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>CONTACT</Text>
                <Text style={styles.infoText}>
                  Contact Person: Ashish Agarwal
                </Text>
                <Text style={styles.infoText}>Mobile: +91-9672222367</Text>
                <Text style={styles.infoText}>Email: xyz@sample.com</Text>
                <Text style={styles.infoText}>
                  Address: Plot No. 11, Sitapura Industrial Area, Jaipur,
                  Rajasthan - 302020 INDIA
                </Text>
              </View>
              <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>BANK</Text>
                <Text style={styles.infoText}>
                  Beneficiary: ABC Traders Private Limited
                </Text>
                <Text style={styles.infoText}>Bank Name: ININI Bank</Text>
                <Text style={styles.infoText}>Account Number: 123456789</Text>
                <Text style={styles.infoText}>IFSC: HDFCO000123</Text>
                <Text style={styles.infoText}>Branch: MI Road</Text>
                <Text style={styles.infoText}>SWIFT: XYZ00099LM1</Text>
              </View>
              <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>NARRATION</Text>
                <Text style={styles.infoText}>
                  Key distributor for Jaipur region and customers will make
                  advance booking only. Also look at the transaction history and
                  note that it is a sample data.
                </Text>
              </View>
            </ScrollView>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '90%',
    padding: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primaryText,
    flex: 1,
  },
  closeBtn: {
    padding: 4,
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoTitle: {
    fontWeight: '500',
    fontSize: 15,
    color: Colors.primaryText,
    marginBottom: 4,
  },
  infoText: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginBottom: 2,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  typeValue: {
    fontWeight: 'bold',
    fontSize: 13,
    marginHorizontal: 2,
  },
  closeButton: {
    backgroundColor: '#07624C',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default LedgerInformationModal;
