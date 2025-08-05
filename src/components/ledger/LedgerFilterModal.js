import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Switch,
  FlatList,
} from 'react-native';
import Colors from '../../utils/Colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomSwitch from '../common/CustomSwitch';
import CustomSwitchTwo from '../common/CustomSwitchTwo';

const natureOptions = ['Assets', 'Liabilities', 'Income', 'Expense'];
const groupOptions = [
  'Alpha Group',
  'Beta Group',
  'Gamma Group',
  'Delta Group',
  'Assets Group',
  'Liabilities Group',
  'Expense Group',
  'Income Group',
];

const LedgerFilterModal = ({visible, onClose, onApply}) => {
  const [selectedNature, setSelectedNature] = useState('Assets');
  const [hideZero, setHideZero] = useState(false);
  const [groupSearch, setGroupSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [groupDropdownOpen, setGroupDropdownOpen] = useState(false);

  const handleSave = () => {
    if (onApply)
      onApply({nature: selectedNature, hideZero, group: groupSearch});
    onClose();
  };

  const filteredGroups = groupOptions.filter(
    g =>
      g.toLowerCase().includes(groupSearch.toLowerCase()) &&
      groupSearch.length > 0,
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
            <Text style={styles.title}>Filter</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={Colors.secondaryText} />
            </TouchableOpacity>
          </View>

          {/* Nature Dropdown and Hide Zero Switch */}
          <Text style={styles.label}>Nature</Text>
          <View style={styles.natureRow}>
            <TouchableOpacity
              style={styles.dropdownNature}
              onPress={() => setDropdownOpen(!dropdownOpen)}
              activeOpacity={0.8}>
              <Text style={styles.dropdownText}>{selectedNature}</Text>
              <MaterialIcons
                name={dropdownOpen ? 'expand-less' : 'expand-more'}
                size={22}
                color={Colors.secondaryText}
              />
            </TouchableOpacity>
            <View style={styles.hideZeroRow}>
              <CustomSwitch />
              {/* <CustomSwitchTwo isOn={hideZero} onToggle={setHideZero} /> */}
              <Text style={styles.switchLabel}>Hide Zero</Text>
            </View>
          </View>
          {dropdownOpen && (
            <View style={styles.dropdownList}>
              {natureOptions.map(option => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setSelectedNature(option);
                    setDropdownOpen(false);
                  }}>
                  <Text style={styles.dropdownItemText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          <Text style={styles.label}>Group</Text>
          {/* Group Search */}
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
              onChangeText={text => {
                setGroupSearch(text);
                setGroupDropdownOpen(true);
              }}
              placeholderTextColor={Colors.secondaryText}
            />
          </View>
          {groupDropdownOpen && filteredGroups.length > 0 && (
            <View style={styles.groupDropdownList}>
              <FlatList
                data={filteredGroups}
                keyExtractor={item => item}
                removeClippedSubviews={false}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.groupDropdownItem}
                    onPress={() => {
                      setGroupSearch(item);
                      setGroupDropdownOpen(false);
                    }}>
                    <Text style={styles.groupDropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}

          {/* Save & Use Button */}
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>Save & Use</Text>
          </TouchableOpacity>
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
    paddingBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primaryText,
  },
  closeBtn: {
    padding: 4,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  dropdownNature: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginRight: 14,
    justifyContent: 'space-between', // Added to push chevron to end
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
    marginTop: -8,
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
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginRight: 8,
  },
  switchLabel: {
    marginLeft: 8,
    color: Colors.secondaryText,
    fontSize: 15,
  },
  groupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 4,
    minHeight: 54,
  },
  groupInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.primaryText,
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
    minHeight: 18,
  },
  saveBtn: {
    backgroundColor: '#07624C',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
  groupDropdownList: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 2,
    marginBottom: 16,
    maxHeight: 120,
    marginHorizontal: 2,
    zIndex: 10,
  },
  groupDropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  groupDropdownItemText: {
    fontSize: 16,
    color: Colors.primaryText,
  },
  label: {
    fontWeight: '400',
    fontSize: 12,
    color: '#8F939E',
    marginBottom: 6,
  },
  natureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  hideZeroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 0,
  },
});

export default LedgerFilterModal;
