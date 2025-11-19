import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import Colors from '../../utils/Colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import CustomSwitchTwo from '../common/CustomSwitchTwo';
import CustomAnimatedModal from '../common/CustomAnimatedModal';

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

  const handleClear = () => {
    setSelectedNature('Assets');
    setHideZero(false);
    setGroupSearch('');
    setDropdownOpen(false);
    setGroupDropdownOpen(false);
    if (onApply) onApply(null);
    onClose();
  };

  const filteredGroups = groupOptions.filter(
    g =>
      g.toLowerCase().includes(groupSearch.toLowerCase()) &&
      groupSearch.length > 0,
  );

  return (
    <>
      <CustomAnimatedModal
        visible={visible}
        onClose={onClose}
        title="Filter"
        statusBarTranslucent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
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
              <CustomSwitchTwo isOn={hideZero} onToggle={setHideZero} />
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

          {/* Group Section */}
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
                showsVerticalScrollIndicator={false}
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
        </KeyboardAvoidingView>

        {/* Bottom Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
            activeOpacity={0.7}>
            <Text style={styles.clearButtonText}>Clear filter</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.7}>
            <Text style={styles.saveButtonText}>Save & Use</Text>
          </TouchableOpacity>
        </View>
      </CustomAnimatedModal>
    </>
  );
};

const styles = StyleSheet.create({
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
    justifyContent: 'space-between',
  },
  dropdownText: {fontSize: 16, color: Colors.primaryText},
  dropdownList: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
    marginTop: -8,
  },
  dropdownItem: {paddingVertical: 10, paddingHorizontal: 16},
  dropdownItemText: {fontSize: 16, color: Colors.primaryText},
  natureRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 10},
  hideZeroRow: {flexDirection: 'row', alignItems: 'center'},
  switchLabel: {marginLeft: 8, color: Colors.secondaryText, fontSize: 15},
  label: {fontWeight: '400', fontSize: 12, color: '#8F939E', marginBottom: 6},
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
  },
  groupDropdownList: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    maxHeight: 90,
    marginHorizontal: 2,
    zIndex: 10,
  },
  groupDropdownItem: {paddingVertical: 8, paddingHorizontal: 10},
  groupDropdownItemText: {fontSize: 16, color: Colors.primaryText},
  buttonContainer: {
    flexDirection: 'column',
    gap: 12,
    marginTop: 10,
    marginBottom: 4,
  },
  clearButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  clearButtonText: {
    color: Colors.primaryText,
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#07624C',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LedgerFilterModal;
