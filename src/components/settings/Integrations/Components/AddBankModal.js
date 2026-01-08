import React, {useState, useCallback, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Keyboard,
  ActivityIndicator,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';

const AddBankModal = ({visible, onClose, onSave}) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [bankName, setBankName] = useState('Evergreen National');
  const [branch, setBranch] = useState('Weston');
  const [saveState, setSaveState] = useState('save'); // 'save', 'saving', 'saved'
  const [errors, setErrors] = useState({});

  // Keyboard state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  // Refs for input navigation
  const accountNumberRef = useRef(null);
  const ifscRef = useRef(null);
  const bankNameRef = useRef(null);
  const branchRef = useRef(null);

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
    let hideTimeout;
    
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        if (hideTimeout) {
          clearTimeout(hideTimeout);
        }
        setIsKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        // Add small delay to prevent flicker when keyboard dismisses
        hideTimeout = setTimeout(() => {
          setIsKeyboardVisible(false);
        }, 100);
      },
    );

    return () => {
      if (hideTimeout) {
        clearTimeout(hideTimeout);
      }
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
    <CustomAnimatedModal
      visible={visible}
      onClose={handleClose}
      showCloseButton={false}
      scrollable={true}
      statusBarTranslucent={true}>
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
        keyboardDismissMode="interactive"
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
              ref={accountNumberRef}
              style={[styles.textInput, errors.accountNumber && styles.textInputError]}
              value={accountNumber}
              onChangeText={setAccountNumber}
              placeholder="Enter account number"
              placeholderTextColor="#8F939E"
              editable={saveState !== 'saving'}
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => {
                ifscRef.current?.focus();
              }}
              keyboardType="numeric"
            />
            {errors.accountNumber && (
              <Text style={styles.errorText}>{errors.accountNumber}</Text>
            )}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>IFSC</Text>
          <TextInput
            ref={ifscRef}
            style={[styles.textInput, errors.ifsc && styles.textInputError]}
            value={ifsc}
            onChangeText={setIfsc}
            placeholder="Enter IFSC"
            placeholderTextColor="#8F939E"
            editable={saveState !== 'saving'}
            autoCapitalize="characters"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => {
              bankNameRef.current?.focus();
            }}
          />
          {errors.ifsc && <Text style={styles.errorText}>{errors.ifsc}</Text>}
        </View>

        <View style={styles.rowContainer}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.inputLabel}>Bank Name</Text>
            <TextInput
              ref={bankNameRef}
              style={[styles.textInput, errors.bankName && styles.textInputError]}
              value={bankName}
              onChangeText={setBankName}
              placeholder="Enter bank name"
              placeholderTextColor="#8F939E"
              editable={saveState !== 'saving'}
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => {
                branchRef.current?.focus();
              }}
            />
            {errors.bankName && <Text style={styles.errorText}>{errors.bankName}</Text>}
          </View>

          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.inputLabel}>Branch</Text>
            <TextInput
              ref={branchRef}
              style={[styles.textInput, errors.branch && styles.textInputError]}
              value={branch}
              onChangeText={setBranch}
              placeholder="Enter branch"
              placeholderTextColor="#8F939E"
              editable={saveState !== 'saving'}
              returnKeyType="done"
              blurOnSubmit={true}
              onSubmitEditing={() => {
                // Use a small delay to prevent flicker
                setTimeout(() => {
                  Keyboard.dismiss();
                }, 50);
              }}
            />
            {errors.branch && <Text style={styles.errorText}>{errors.branch}</Text>}
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      {!isKeyboardVisible && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.saveButton,
              saveState === 'saving' && styles.savingButton,
              saveState === 'saved' && styles.savedButton,
            ]}
            onPress={handleSave}
            disabled={saveState === 'saving'}>
            {saveState === 'saving' ? (
              <>
                <ActivityIndicator size="small" color={Colors.white} />
                <Text style={styles.saveButtonText}>Saving...</Text>
              </>
            ) : saveState === 'saved' ? (
              <>
                <Icon name="check" size={16} color={Colors.white} />
                <Text style={styles.saveButtonText}>Saved</Text>
              </>
            ) : (
              <Text style={styles.saveButtonText}>Save</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleClose}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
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
    paddingBottom: 2,
  },
  scrollContent: {
    paddingBottom: 2, // Add padding to the bottom of the ScrollView content
  },
  section: {
    marginBottom: 2,
  },
  inputGroup: {
    marginBottom: 10,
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
  buttonContainer: {
    flexDirection: 'column',
    gap:8
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#07624C',
    gap: 8,
  },
  savingButton: {
    backgroundColor: '#059669',
  },
  savedButton: {
    backgroundColor: '#059669',
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
});

export default AddBankModal;
