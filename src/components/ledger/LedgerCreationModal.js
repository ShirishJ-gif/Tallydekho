import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Colors from '../../utils/Colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomSwitch from '../common/CustomSwitch';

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

  // Form data for collapsible sections
  const [formData, setFormData] = useState({
    party: {
      name: '',
      contact: '',
      email: '',
      address: '',
      creditLimit: '',
    },
    bank: {
      beneficiaryName: '',
      accountNumber: '',
      ifsc: '',
      swift: '',
      branch: '',
      bankName: '',
    },
    duties: {
      gstin: '',
      pan: '',
      vat: '',
      rate: '',
    },
  });

  const toggleSection = section => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const updateFormData = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSave = () => {
    if (onCreate) {
      onCreate({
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

  // Reusable Components
  const CustomTextInput = ({
    label,
    value,
    onChangeText,
    placeholder = '-',
    multiline = false,
    keyboardType = 'default',
    style = {},
  }) => (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          multiline && {minHeight: 110, textAlignVertical: 'top'},
          style,
        ]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={Colors.secondaryText}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        keyboardType={keyboardType}
      />
    </>
  );

  const CustomDropdown = ({
    label,
    selectedValue,
    options,
    expanded,
    onToggle,
    onSelect,
  }) => (
    <>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.dropdownInputRow}>
        <TouchableOpacity
          style={styles.dropdownInputTouchable}
          onPress={onToggle}
          activeOpacity={0.8}>
          <Text style={styles.dropdownText}>{selectedValue}</Text>
          <View style={{flex: 1}} />
          <MaterialIcons
            name={expanded ? 'expand-less' : 'expand-more'}
            size={22}
            color={Colors.secondaryText}
            style={styles.dropdownChevron}
          />
        </TouchableOpacity>
      </View>
      {expanded && (
        <View style={styles.dropdownList}>
          {options.map(option => (
            <TouchableOpacity
              key={option}
              style={styles.dropdownItem}
              onPress={() => onSelect(option)}>
              <Text style={styles.dropdownItemText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </>
  );

  const CollapsibleCard = ({title, expanded, onToggle, children}) => (
    <View style={styles.partyCard}>
      <TouchableOpacity
        style={styles.partyHeaderRow}
        onPress={onToggle}
        activeOpacity={0.8}>
        <Text style={styles.partyLabel}>{title}</Text>
        <MaterialIcons
          name={expanded ? 'expand-less' : 'expand-more'}
          size={22}
          color={Colors.secondaryText}
        />
      </TouchableOpacity>
      {expanded && children}
    </View>
  );

  const PartyInput = ({
    label,
    value,
    onChangeText,
    placeholder = '-',
    keyboardType = 'default',
  }) => (
    <>
      <Text style={styles.partyFieldLabel}>{label}</Text>
      <View style={styles.partyInputBox}>
        <TextInput
          style={styles.partyInput}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor={Colors.secondaryText}
          keyboardType={keyboardType}
        />
      </View>
    </>
  );

  const TwoColumnRow = ({leftChild, rightChild}) => (
    <View style={styles.partyRow}>
      <View style={{flex: 1, marginRight: 6}}>{leftChild}</View>
      <View style={{flex: 1, marginLeft: 6}}>{rightChild}</View>
    </View>
  );

  return (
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
            <Text style={styles.title}>Ledger Creation</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={Colors.secondaryText} />
            </TouchableOpacity>
          </View>
          <Text style={styles.subtitle}>Fill The Form For Information</Text>

          <ScrollView showsVerticalScrollIndicator={false}>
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

            {/* Group Search */}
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

            {/* Opening Balance */}
            <Text style={styles.label}>Opening Balance</Text>
            <View style={styles.openingRow}>
              <TextInput
                style={styles.openingInput}
                placeholder="-"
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

            {/* Party Card */}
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
                    placeholder="Enter phone number"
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
                onChangeText={text => updateFormData('party', 'address', text)}
                placeholder="Enter address"
              />
              <PartyInput
                label="Credit Limit"
                value={formData.party.creditLimit}
                onChangeText={text =>
                  updateFormData('party', 'creditLimit', text)
                }
                keyboardType="numeric"
              />
            </CollapsibleCard>

            {/* Bank Card */}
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
                    onChangeText={text => updateFormData('bank', 'ifsc', text)}
                    placeholder="Enter IFSC number"
                  />
                }
                rightChild={
                  <PartyInput
                    label="SWIFT"
                    value={formData.bank.swift}
                    onChangeText={text => updateFormData('bank', 'swift', text)}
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

            {/* Duties & Taxes Card */}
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
                  />
                }
                rightChild={
                  <PartyInput
                    label="PAN"
                    value={formData.duties.pan}
                    onChangeText={text => updateFormData('duties', 'pan', text)}
                  />
                }
              />
              <TwoColumnRow
                leftChild={
                  <PartyInput
                    label="VAT"
                    value={formData.duties.vat}
                    onChangeText={text => updateFormData('duties', 'vat', text)}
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
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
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
    maxHeight: '90%',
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
  subtitle: {
    color: Colors.secondaryText,
    fontSize: 14,
    marginBottom: 12,
    marginTop: 2,
  },
  label: {
    fontWeight: '400',
    fontSize: 12,
    color: '#8F939E',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    backgroundColor: Colors.white,
  },
  dropdownText: {
    fontSize: 16,
    color: Colors.primaryText,
    marginRight: 8,
  },
  dropdownList: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
    marginTop: 1,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  dropdownItemText: {
    fontSize: 16,
    color: Colors.primaryText,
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
    marginTop: 18,
    marginBottom: 8,
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
  partyCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    marginTop: 4,
  },
  partyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  partyLabel: {
    color: Colors.primaryText,
    fontSize: 14,
    fontWeight: '400',
  },
  partyInputBox: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  partyInput: {
    fontSize: 15,
    color: Colors.primaryText,
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
    paddingVertical: 2,
  },
  partyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
    marginTop: 6,
  },
  partyFieldLabel: {
    color: Colors.secondaryText,
    fontSize: 12,
    fontWeight: '400',
    marginBottom: 4,
    marginTop: 6,
  },
  dropdownInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 4,
    marginBottom: 2,
  },
  dropdownInputTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minWidth: 120,
  },
  dropdownChevron: {
    marginLeft: 'auto',
  },
});

export default LedgerCreationModal;
