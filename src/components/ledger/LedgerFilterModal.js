import React, {useState, useEffect} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';

import Colors from '../../utils/Colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomSwitchTwo from '../common/CustomSwitchTwo';
import {CustomBottomButton} from '../common';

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
      <Modal
        visible={isModalVisible}
        animationType="none"
        transparent
        statusBarTranslucent>
        <Animated.View style={[styles.overlay, {opacity: fadeAnim}]}>
          {/* Background touch closes modal */}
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
                <Text style={styles.title}>Filter</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Ionicons
                    name="close"
                    size={24}
                    color={Colors.secondaryText}
                  />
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
          </Animated.View>

          {/* Bottom Buttons */}
          <CustomBottomButton
            buttonText="Save & Use"
            onPress={handleSave}
            showSecondButton
            secondButtonText="Clear filter"
            secondButtonColor="#F6F8FA"
            onSecondPress={handleClear}
          />
        </Animated.View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'flex-end',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 10,
    paddingBottom: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primaryText,
  },
  closeBtn: {padding: 4},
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
});

export default LedgerFilterModal;
