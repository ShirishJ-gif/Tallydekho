import React, {useState, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ActivityIndicator,
  ScrollView,
  Keyboard,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../../../utils/Colors';
import CustomBottomButtons from '../../../common/CustomBottomButtons';

const AddBankModal = ({visible, onClose, onSave}) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [bankName, setBankName] = useState('Evergreen National');
  const [branch, setBranch] = useState('Weston');
  const [saveState, setSaveState] = useState('save'); // 'save', 'saving', 'saved'
  const [errors, setErrors] = useState({});

  // Keyboard state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  // Generate different gradient colors for new bank accounts
  const generateGradientColors = () => {
    const colorSchemes = [
      {colors: ['#3B82F6', '#1D4ED8'], label: '#DBEAFE'}, // Blue
      {colors: ['#8B5CF6', '#7C3AED'], label: '#EDE9FE'}, // Purple
      {colors: ['#EC4899', '#BE185D'], label: '#FCE7F3'}, // Pink
      {colors: ['#F59E0B', '#D97706'], label: '#FEF3C7'}, // Amber
      {colors: ['#10B981', '#059669'], label: '#D1FAE5'}, // Green
      {colors: ['#06B6D4', '#0891B2'], label: '#CFFAFE'}, // Cyan
      {colors: ['#F97316', '#EA580C'], label: '#FED7AA'}, // Orange
      {colors: ['#84CC16', '#65A30D'], label: '#F7FEE7'}, // Lime
    ];

    // Pick a random color scheme
    const randomIndex = Math.floor(Math.random() * colorSchemes.length);
    return colorSchemes[randomIndex];
  };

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
      keyboardDidShowListener?.remove();
      keyboardDidHideListener?.remove();
    };
  }, []);

  const validateForm = () => {
    // Temporarily removed validations for testing
    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setSaveState('saving');
    setErrors({});

    // Simulate API call
    setTimeout(() => {
      setSaveState('saved');

      // Generate random colors for the new account
      const colorScheme = generateGradientColors();

      // Create new bank account object
      const newAccount = {
        id: Date.now(), // Generate unique ID
        type: 'SAVING',
        isPrimary: false,
        bankName: bankName,
        accountNumber: `A/c ${accountNumber}`,
        identifier: ifsc,
        branch: branch,
        accountType: 'SAVING',
        gradientColors: colorScheme.colors,
        labelColor: colorScheme.label,
      };

      // Call onSave with the new account
      onSave(newAccount);

      // Keep saved state visible for 3 seconds before resetting
      setTimeout(() => {
        setSaveState('save');
        // Reset form
        setAccountNumber('');
        setIfsc('');
        setBankName('Evergreen National');
        setBranch('Weston');
      }, 3000);
    }, 2000);
  };

  const handleClose = useCallback(() => {
    if (saveState !== 'saving') {
      onClose();
      // Reset form
      setAccountNumber('');
      setIfsc('');
      setBankName('Evergreen National');
      setBranch('Weston');
      setSaveState('save');
    }
  }, [onClose, saveState]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
      statusBarTranslucent={true}
      hardwareAccelerated={true}>
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={handleClose}>
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={() => {}}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Add Bank</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleClose}
              disabled={saveState === 'saving'}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Input Fields */}
          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            bounces={false}
            scrollEventThrottle={16}
            removeClippedSubviews={false}
            nestedScrollEnabled={true}
            overScrollMode="never"
            decelerationRate="normal"
            snapToAlignment="start">
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Account Number</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    errors.accountNumber && styles.textInputError,
                  ]}
                  value={accountNumber}
                  onChangeText={setAccountNumber}
                  placeholder="Enter account number"
                  placeholderTextColor="#8F939E"
                  editable={saveState !== 'saving'}
                />
                {errors.accountNumber && (
                  <Text style={styles.errorText}>{errors.accountNumber}</Text>
                )}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>IFSC</Text>
              <TextInput
                style={[styles.textInput, errors.ifsc && styles.textInputError]}
                value={ifsc}
                onChangeText={setIfsc}
                placeholder="Enter IFSC"
                placeholderTextColor="#8F939E"
                editable={saveState !== 'saving'}
                autoCapitalize="characters"
              />
              {errors.ifsc && (
                <Text style={styles.errorText}>{errors.ifsc}</Text>
              )}
            </View>

            <View style={styles.rowContainer}>
              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={styles.inputLabel}>Bank Name</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    errors.bankName && styles.textInputError,
                  ]}
                  value={bankName}
                  onChangeText={setBankName}
                  placeholder="Enter bank name"
                  placeholderTextColor="#8F939E"
                  editable={saveState !== 'saving'}
                />
                {errors.bankName && (
                  <Text style={styles.errorText}>{errors.bankName}</Text>
                )}
              </View>

              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={styles.inputLabel}>Branch</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    errors.branch && styles.textInputError,
                  ]}
                  value={branch}
                  onChangeText={setBranch}
                  placeholder="Enter branch"
                  placeholderTextColor="#8F939E"
                  editable={saveState !== 'saving'}
                />
                {errors.branch && (
                  <Text style={styles.errorText}>{errors.branch}</Text>
                )}
              </View>
            </View>

            {/* Remove duplicate status indicators - CustomBottomButtons handles this */}
          </ScrollView>

          {/* Action Buttons */}
          {!isKeyboardVisible && (
            <CustomBottomButtons
              onSave={handleSave}
              onCancel={handleClose}
              saveState={saveState}
            />
          )}
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 2,
    paddingBottom: 2,
  },
  scrollContent: {
    paddingBottom: 2, // Add padding to the bottom of the ScrollView content
  },
  section: {
    marginBottom: 4,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  textInput: {
    fontSize: 14,
    color: '#111111',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
    textDecorationLine: 'none',
    textDecorationStyle: 'solid',
  },
  textInputError: {
    borderColor: '#EF4444',
    borderWidth: 2,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  halfWidth: {
    width: '48%', // Adjust as needed for the desired width
  },
});

export default AddBankModal;
