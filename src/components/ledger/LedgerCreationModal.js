import React, {useState, useEffect} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableWithoutFeedback,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import Colors from '../../utils/Colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomSwitch from '../common/CustomSwitch';
import {
  CollapsibleCard,
  CustomDropdown,
  CustomTextInput,
  PartyInput,
  TwoColumnRow,
} from './ledgerhelper';
import {CustomBottomButton} from '../common';

const natureOptions = ['Assets', 'Liabilities', 'Income', 'Expense'];

const LedgerCreationModal = ({visible, onClose, onCreate}) => {
  const [ledgerName, setLedgerName] = useState('');
  const [selectedNature, setSelectedNature] = useState('Assets');
  const [groupSearch, setGroupSearch] = useState('');
  const [openingBalance, setOpeningBalance] = useState('');
  const [isCredit, setIsCredit] = useState(true);
  const [narration, setNarration] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    nature: false,
    party: false,
    bank: false,
    duties: false,
  });

  const [formData, setFormData] = useState({
    party: {name: '', contact: '', email: '', address: '', creditLimit: ''},
    bank: {
      beneficiaryName: '',
      accountNumber: '',
      ifsc: '',
      swift: '',
      branch: '',
      bankName: '',
    },
    duties: {gstin: '', pan: '', vat: '', rate: ''},
  });

  // Animation states
  const [isModalVisible, setIsModalVisible] = useState(visible);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(300));

  useEffect(() => {
    if (visible) {
      setIsModalVisible(true);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 10,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 300,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => setIsModalVisible(false));
    }
  }, [visible]);

  const toggleSection = section => {
    setExpandedSections(prev => ({...prev, [section]: !prev[section]}));
  };

  const updateFormData = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {...prev[section], [field]: value},
    }));
  };

  const handleSave = async () => {
    if (onCreate) {
      await onCreate({
        ledgerName,
        selectedNature,
        groupSearch,
        openingBalance,
        isCredit,
        narration,
        ...formData,
      });
    }
    onClose();
  };

  if (!isModalVisible) return null;

  return (
    <>
      <Modal visible={isModalVisible} transparent statusBarTranslucent>
        <Animated.View style={[styles.overlay, {opacity: fadeAnim}]}>
          {/* Pressable background */}
          <TouchableWithoutFeedback onPress={onClose}>
            <View style={StyleSheet.absoluteFill} />
          </TouchableWithoutFeedback>

          {/* Animated modal content */}
          <Animated.View
            style={[
              styles.modalContent,
              {transform: [{translateY: slideAnim}]},
            ]}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
              <View style={styles.headerRow}>
                <Text style={styles.title}>Ledger Creation</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Ionicons
                    name="close"
                    size={24}
                    color={Colors.secondaryText}
                  />
                </TouchableOpacity>
              </View>

              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled">
                <CustomTextInput
                  label="Ledger Name"
                  value={ledgerName}
                  onChangeText={setLedgerName}
                  placeholder="Enter ledger name"
                />

                <CustomDropdown
                  label="Nature"
                  selectedValue={selectedNature}
                  options={natureOptions}
                  expanded={expandedSections.nature}
                  onToggle={() => toggleSection('nature')}
                  onSelect={option => {
                    setSelectedNature(option);
                    toggleSection('nature');
                  }}
                />

                <Text style={styles.label}>Group</Text>
                <View style={styles.groupRow}>
                  <MaterialIcons
                    name="search"
                    size={20}
                    color={Colors.secondaryText}
                    style={{marginRight: 8}}
                  />
                  <TextInput
                    style={styles.groupInput}
                    placeholder="Search Group"
                    value={groupSearch}
                    onChangeText={setGroupSearch}
                    placeholderTextColor={Colors.secondaryText}
                  />
                </View>

                <Text style={styles.label}>Opening Balance</Text>
                <View style={styles.openingRow}>
                  <TextInput
                    style={styles.openingInput}
                    placeholder="Enter Amount"
                    value={openingBalance}
                    onChangeText={setOpeningBalance}
                    keyboardType="numeric"
                    placeholderTextColor={Colors.secondaryText}
                  />
                  <Text style={[styles.drLabel, {marginRight: 10}]}>Dr</Text>
                  <CustomSwitch />
                  <Text style={styles.crLabel}>Cr</Text>
                </View>

                <CustomTextInput
                  label="Narration"
                  value={narration}
                  onChangeText={setNarration}
                  placeholder="Enter Notes"
                  multiline={true}
                />

                <CollapsibleCard
                  title="Party"
                  expanded={expandedSections.party}
                  onToggle={() => toggleSection('party')}>
                  <PartyInput
                    label="Name"
                    value={formData.party.name}
                    onChangeText={text => updateFormData('party', 'name', text)}
                    placeholder="Party A"
                  />
                  <TwoColumnRow
                    leftChild={
                      <PartyInput
                        label="Contact number"
                        value={formData.party.contact}
                        onChangeText={text =>
                          updateFormData('party', 'contact', text)
                        }
                        placeholder="Enter phone"
                        keyboardType="phone-pad"
                      />
                    }
                    rightChild={
                      <PartyInput
                        label="Email"
                        value={formData.party.email}
                        onChangeText={text =>
                          updateFormData('party', 'email', text)
                        }
                        placeholder="Enter email"
                        keyboardType="email-address"
                      />
                    }
                  />
                  <PartyInput
                    label="Address"
                    value={formData.party.address}
                    onChangeText={text =>
                      updateFormData('party', 'address', text)
                    }
                    placeholder="Enter address"
                  />
                  <PartyInput
                    label="Credit Limit"
                    value={formData.party.creditLimit}
                    onChangeText={text =>
                      updateFormData('party', 'creditLimit', text)
                    }
                    keyboardType="numeric"
                    placeholder="Enter Amount"
                  />
                </CollapsibleCard>

                <CollapsibleCard
                  title="Bank"
                  expanded={expandedSections.bank}
                  onToggle={() => toggleSection('bank')}>
                  <PartyInput
                    label="Beneficiary Name"
                    value={formData.bank.beneficiaryName}
                    onChangeText={text =>
                      updateFormData('bank', 'beneficiaryName', text)
                    }
                    placeholder="Enter beneficiary name"
                  />
                  <PartyInput
                    label="A/C Number"
                    value={formData.bank.accountNumber}
                    onChangeText={text =>
                      updateFormData('bank', 'accountNumber', text)
                    }
                    placeholder="Enter A/C number"
                    keyboardType="numeric"
                  />
                  <TwoColumnRow
                    leftChild={
                      <PartyInput
                        label="IFSC"
                        value={formData.bank.ifsc}
                        onChangeText={text =>
                          updateFormData('bank', 'ifsc', text)
                        }
                        placeholder="Enter IFSC number"
                      />
                    }
                    rightChild={
                      <PartyInput
                        label="SWIFT"
                        value={formData.bank.swift}
                        onChangeText={text =>
                          updateFormData('bank', 'swift', text)
                        }
                        placeholder="Enter SWIFT code"
                      />
                    }
                  />
                  <TwoColumnRow
                    leftChild={
                      <PartyInput
                        label="Branch"
                        value={formData.bank.branch}
                        onChangeText={text =>
                          updateFormData('bank', 'branch', text)
                        }
                      />
                    }
                    rightChild={
                      <PartyInput
                        label="Bank Name"
                        value={formData.bank.bankName}
                        onChangeText={text =>
                          updateFormData('bank', 'bankName', text)
                        }
                      />
                    }
                  />
                </CollapsibleCard>

                <CollapsibleCard
                  title="Duties & Taxes"
                  expanded={expandedSections.duties}
                  onToggle={() => toggleSection('duties')}>
                  <TwoColumnRow
                    leftChild={
                      <PartyInput
                        label="GSTIN"
                        value={formData.duties.gstin}
                        onChangeText={text =>
                          updateFormData('duties', 'gstin', text)
                        }
                        placeholder="Enter GST"
                      />
                    }
                    rightChild={
                      <PartyInput
                        label="PAN"
                        value={formData.duties.pan}
                        onChangeText={text =>
                          updateFormData('duties', 'pan', text)
                        }
                        placeholder="Enter PAN"
                      />
                    }
                  />
                  <TwoColumnRow
                    leftChild={
                      <PartyInput
                        label="VAT"
                        value={formData.duties.vat}
                        onChangeText={text =>
                          updateFormData('duties', 'vat', text)
                        }
                        placeholder="Enter VAT"
                      />
                    }
                    rightChild={
                      <PartyInput
                        label="Rate %"
                        value={formData.duties.rate}
                        onChangeText={text =>
                          updateFormData('duties', 'rate', text)
                        }
                        keyboardType="numeric"
                      />
                    }
                  />
                </CollapsibleCard>

                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                  <Text style={styles.saveBtnText}>Save</Text>
                </TouchableOpacity>
              </ScrollView>
            </KeyboardAvoidingView>
          </Animated.View>
        </Animated.View>
        {/* <CustomBottomButton></CustomBottomButton> */}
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
    width: '100%',
    padding: 10,
    paddingBottom: 10,
    maxHeight: '82%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primaryText,
  },
  closeBtn: {
    padding: 4,
  },
  label: {
    fontWeight: '400',
    fontSize: 12,
    color: '#8F939E',
    marginBottom: 6,
    marginTop: 10,
  },

  groupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 2,
  },
  groupInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.primaryText,
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
    paddingVertical: 6,
  },
  openingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 2,
  },
  openingInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.primaryText,
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
    paddingVertical: 6,
  },
  drLabel: {
    fontSize: 15,
    color: Colors.secondaryText,
    marginLeft: 8,
  },
  crLabel: {
    fontSize: 15,
    color: Colors.secondaryText,
    marginLeft: 8,
  },
  saveBtn: {
    backgroundColor: '#07624C',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
});

export default LedgerCreationModal;
