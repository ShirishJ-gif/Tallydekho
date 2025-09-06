import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
  ScrollView,
} from 'react-native';
import Colors from '../../utils/Colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomSwitchTwo from '../common/CustomSwitchTwo';
import CustomSwitch from '../common/CustomSwitch';

const natureOptions = ['Assets', 'Liabilities', 'Income', 'Expense'];
const partyOptions = ['Party 1', 'Party 2'];
const bankOptions = ['Bank 1', 'Bank 2'];
const dutiesOptions = ['GST', 'VAT'];

const LedgerCreationModal = ({visible, onClose, onCreate}) => {
  const [ledgerName, setLedgerName] = useState('');
  const [selectedNature, setSelectedNature] = useState('Assets');
  const [groupSearch, setGroupSearch] = useState('');
  const [openingBalance, setOpeningBalance] = useState('');
  const [isCredit, setIsCredit] = useState(true);
  const [narration, setNarration] = useState('');
  const [dropdownNature, setDropdownNature] = useState(false);
  const [dropdownParty, setDropdownParty] = useState(false);
  const [dropdownBank, setDropdownBank] = useState(false);
  const [dropdownDuties, setDropdownDuties] = useState(false);
  const [selectedParty, setSelectedParty] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [selectedDuties, setSelectedDuties] = useState('');

  const handleSave = () => {
    if (onCreate)
      onCreate({
        ledgerName,
        selectedNature,
        groupSearch,
        openingBalance,
        isCredit,
        narration,
        selectedParty,
        selectedBank,
        selectedDuties,
      });
    onClose();
  };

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
            {/* Ledger Name */}
            <Text style={styles.label}>Ledger Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter ledger name"
              value={ledgerName}
              onChangeText={setLedgerName}
              placeholderTextColor={Colors.secondaryText}
            />
            {/* Nature Dropdown */}
            <Text style={styles.label}>Nature</Text>
            <View style={styles.dropdownInputRow}>
              <TouchableOpacity
                style={styles.dropdownInputTouchable}
                onPress={() => setDropdownNature(!dropdownNature)}
                activeOpacity={0.8}>
                <Text style={styles.dropdownText}>{selectedNature}</Text>
                <View style={{flex: 1}} />
                <MaterialIcons
                  name={dropdownNature ? 'expand-less' : 'expand-more'}
                  size={22}
                  color={Colors.secondaryText}
                  style={styles.dropdownChevron}
                />
              </TouchableOpacity>
            </View>
            {dropdownNature && (
              <View style={styles.dropdownList}>
                {natureOptions.map(option => (
                  <TouchableOpacity
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedNature(option);
                      setDropdownNature(false);
                    }}>
                    <Text style={styles.dropdownItemText}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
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
              <CustomSwitch/>
              {/* <CustomSwitchTwo isOn={true} /> */}
              {/* <Switch
                value={isCredit}
                onValueChange={setIsCredit}
                trackColor={{false: '#ccc', true: Colors.primary}}
                thumbColor={isCredit ? Colors.primary : '#f4f3f4'}
                style={{marginHorizontal: 8}}
              /> */}
              <Text style={styles.crLabel}>Cr</Text>
            </View>
            {/* Narration */}
            <Text style={styles.label}>Narration</Text>
            <TextInput
              style={[styles.narrationInput, {minHeight: 110}]}
              placeholder="Enter Notes"
              value={narration}
              onChangeText={setNarration}
              placeholderTextColor={Colors.secondaryText}
              multiline
              numberOfLines={3}
            />
            {/* Party Card (collapsible, with chevron) */}
            <View style={styles.partyCard}>
              <TouchableOpacity
                style={styles.partyHeaderRow}
                onPress={() => setDropdownParty(!dropdownParty)}
                activeOpacity={0.8}>
                <Text style={styles.partyLabel}>Party</Text>
                <MaterialIcons
                  name={dropdownParty ? 'expand-less' : 'expand-more'}
                  size={22}
                  color={Colors.secondaryText}
                />
              </TouchableOpacity>
              {dropdownParty && (
                <>
                  <Text style={styles.partyFieldLabel}>Name</Text>
                  <View style={styles.partyInputBox}>
                    <TextInput
                      style={styles.partyInput}
                      placeholder="Party A"
                      placeholderTextColor={Colors.secondaryText}
                    />
                  </View>
                  <View style={styles.partyRow}>
                    <View style={{flex: 1, marginRight: 6}}>
                      <Text style={styles.partyFieldLabel}>Contact number</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="Enter phone number"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                    <View style={{flex: 1, marginLeft: 6}}>
                      <Text style={styles.partyFieldLabel}>Email</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="Enter email"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                  </View>
                  <Text style={styles.partyFieldLabel}>Address</Text>
                  <View style={styles.partyInputBox}>
                    <TextInput
                      style={styles.partyInput}
                      placeholder="Enter address"
                      placeholderTextColor={Colors.secondaryText}
                    />
                  </View>
                  <Text style={styles.partyFieldLabel}>Credit Limit</Text>
                  <View style={styles.partyInputBox}>
                    <TextInput
                      style={styles.partyInput}
                      placeholder="-"
                      placeholderTextColor={Colors.secondaryText}
                    />
                  </View>
                </>
              )}
            </View>
            {/* Bank Card (collapsible, with chevron) */}
            <View style={styles.partyCard}>
              <TouchableOpacity
                style={styles.partyHeaderRow}
                onPress={() => setDropdownBank(!dropdownBank)}
                activeOpacity={0.8}>
                <Text style={styles.partyLabel}>Bank</Text>
                <MaterialIcons
                  name={dropdownBank ? 'expand-less' : 'expand-more'}
                  size={22}
                  color={Colors.secondaryText}
                />
              </TouchableOpacity>
              {dropdownBank && (
                <>
                  <Text style={styles.partyFieldLabel}>Beneficiary Name</Text>
                  <View style={styles.partyInputBox}>
                    <TextInput
                      style={styles.partyInput}
                      placeholder="Enter beneficiary name"
                      placeholderTextColor={Colors.secondaryText}
                    />
                  </View>
                  <Text style={styles.partyFieldLabel}>A/C Number</Text>
                  <View style={styles.partyInputBox}>
                    <TextInput
                      style={styles.partyInput}
                      placeholder="Enter A/C number"
                      placeholderTextColor={Colors.secondaryText}
                    />
                  </View>
                  <View style={styles.partyRow}>
                    <View style={{flex: 1, marginRight: 6}}>
                      <Text style={styles.partyFieldLabel}>IFSC</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="Enter IFSC number"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                    <View style={{flex: 1, marginLeft: 6}}>
                      <Text style={styles.partyFieldLabel}>SWIFT</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="Enter phone number"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                  </View>
                  <View style={styles.partyRow}>
                    <View style={{flex: 1, marginRight: 6}}>
                      <Text style={styles.partyFieldLabel}>Branch</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="-"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                    <View style={{flex: 1, marginLeft: 6}}>
                      <Text style={styles.partyFieldLabel}>Bank Name</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="-"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                  </View>
                </>
              )}
            </View>
            {/* Duties & Taxes Card (collapsible, with chevron) */}
            <View style={styles.partyCard}>
              <TouchableOpacity
                style={styles.partyHeaderRow}
                onPress={() => setDropdownDuties(!dropdownDuties)}
                activeOpacity={0.8}>
                <Text style={styles.partyLabel}>Duties & Taxes</Text>
                <MaterialIcons
                  name={dropdownDuties ? 'expand-less' : 'expand-more'}
                  size={22}
                  color={Colors.secondaryText}
                />
              </TouchableOpacity>
              {dropdownDuties && (
                <>
                  <View style={styles.partyRow}>
                    <View style={{flex: 1, marginRight: 6}}>
                      <Text style={styles.partyFieldLabel}>GSTIN</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="-"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                    <View style={{flex: 1, marginLeft: 6}}>
                      <Text style={styles.partyFieldLabel}>PAN</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="-"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                  </View>
                  <View style={styles.partyRow}>
                    <View style={{flex: 1, marginRight: 6}}>
                      <Text style={styles.partyFieldLabel}>VAT</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="-"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                    <View style={{flex: 1, marginLeft: 6}}>
                      <Text style={styles.partyFieldLabel}>Rate %</Text>
                      <View style={styles.partyInputBox}>
                        <TextInput
                          style={styles.partyInput}
                          placeholder="-"
                          placeholderTextColor={Colors.secondaryText}
                        />
                      </View>
                    </View>
                  </View>
                </>
              )}
            </View>
            {/* Save Button */}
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
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minWidth: 120,
    marginTop: 4,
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
    paddingVertical:6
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
    paddingVertical:6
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
  narrationInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: Colors.white,
    marginBottom: 2,
    minHeight: 70,
    textAlignVertical: 'top',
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
    paddingVertical:2
  },
  partyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
    marginTop: 6,
  },
  partyNameText: {
    fontSize: 15,
    color: Colors.primaryText,
    fontWeight: 'bold',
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
