import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  Keyboard,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import LinearGradient from 'react-native-linear-gradient';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';

const EditBankModal = ({visible, onClose, bankAccount, onSave, onDelete}) => {
  const [formData, setFormData] = useState({
    accountNumber: '',
    ifsc: '',
    bankName: '',
    branch: '',
  });
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [saveState, setSaveState] = useState('save'); // 'save', 'saving', 'saved'

  useEffect(() => {
    if (bankAccount) {
      setFormData({
        accountNumber: bankAccount.accountNumber,
        ifsc: bankAccount.identifier,
        bankName: bankAccount.bankName,
        branch: bankAccount.branch,
      });
    }
  }, [bankAccount]);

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

  const handleSave = async () => {
    if (
      !formData.accountNumber.trim() ||
      !formData.ifsc.trim() ||
      !formData.bankName.trim() ||
      !formData.branch.trim()
    ) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setSaveState('saving');

    // Simulate API call
    setTimeout(() => {
      setSaveState('saved');

      const updatedAccount = {
        ...bankAccount,
        accountNumber: formData.accountNumber,
        identifier: formData.ifsc,
        bankName: formData.bankName,
        branch: formData.branch,
      };

      // Keep saved state visible for 1.5 seconds, then save (parent will close with animation)
      setTimeout(() => {
        onSave(updatedAccount); // Parent will close modal, triggering animation
        // Reset state after a delay to allow animation to complete
        setTimeout(() => {
          setSaveState('save');
        }, 300);
      }, 1500);
    }, 1000);
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (onDelete) {
      onDelete(bankAccount);
    }
    setShowDeleteModal(false);
    onClose();
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
  };

  const handleClose = useCallback(() => {
    if (saveState !== 'saving') {
      onClose();
      // Reset state
      setSaveState('save');
    }
  }, [onClose, saveState]);

  if (!bankAccount) return null;

  return (
    <>
      <CustomAnimatedModal
        visible={visible}
        onClose={handleClose}
        showCloseButton={false}
        statusBarTranslucent={true}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.modalTitle}>Edit Bank</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}>
              <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleClose}
              disabled={saveState === 'saving'}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bank Card Preview */}
        <View style={styles.cardPreview}>
          <LinearGradient
            colors={bankAccount.gradientColors}
            style={styles.previewCard}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}>
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <View style={styles.bankLabelContainer}>
                  <Text
                    style={[
                      styles.bankLabel,
                      {
                        backgroundColor: bankAccount.labelColor,
                        color: bankAccount.gradientColors[0],
                      },
                    ]}>
                    {formData.bankName}
                  </Text>
                  <View style={styles.separator} />
                  <Text style={styles.accountNumber}>
                    {formData.accountNumber}
                  </Text>
                </View>
              </View>

              <View style={styles.bottomSection}>
                <View style={styles.accountInfo}>
                  <Text style={styles.identifier}>{formData.ifsc}</Text>
                  <Text style={styles.branch}>{formData.branch}</Text>
                </View>

                <View style={styles.accountTypeContainer}>
                  <Text style={styles.accountType}>
                    {bankAccount.accountType}
                  </Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          <View style={styles.inputRow}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Account Number</Text>
              <TextInput
                style={styles.textInput}
                value={formData.accountNumber}
                onChangeText={text =>
                  setFormData({...formData, accountNumber: text})
                }
                placeholder="Enter account number"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>IFSC</Text>
              <TextInput
                style={styles.textInput}
                value={formData.ifsc}
                onChangeText={text =>
                  setFormData({...formData, ifsc: text})
                }
                placeholder="Enter IFSC code"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Bank Name</Text>
              <TextInput
                style={styles.textInput}
                value={formData.bankName}
                onChangeText={text =>
                  setFormData({...formData, bankName: text})
                }
                placeholder="Enter bank name"
                placeholderTextColor="#9CA3AF"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Branch</Text>
              <TextInput
                style={styles.textInput}
                value={formData.branch}
                onChangeText={text =>
                  setFormData({...formData, branch: text})
                }
                placeholder="Enter branch"
                placeholderTextColor="#8F939E"
              />
            </View>
          </View>
        </View>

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

      {/* Delete Confirmation Modal */}
      <Modal
        visible={showDeleteModal}
        transparent={true}
        animationType="fade"
        onRequestClose={cancelDelete}>
        <View style={styles.deleteModalOverlay}>
          <View style={styles.deleteModalContainer}>
            {/* Icon */}
            <View style={styles.deleteIconContainer}>
              <Ionicons name="trash" size={32} color="#EF4444" />
            </View>

            {/* Title */}
            <Text style={styles.deleteModalTitle}>Delete Bank Account</Text>

            {/* Message */}
            <Text style={styles.deleteModalMessage}>
              Are you sure you want to delete this bank account? This action
              will permanently remove the account and its related transaction
              history from the system.
            </Text>

            {/* Action Buttons */}
            <View style={styles.deleteButtonContainer}>
              <TouchableOpacity
                style={styles.deleteConfirmButton}
                onPress={confirmDelete}>
                <Text style={styles.deleteConfirmButtonText}>Delete</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteCancelButton}
                onPress={cancelDelete}>
                <Text style={styles.deleteCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  deleteButton: {
    padding: 8,
  },
  closeButton: {
    padding: 8,
  },
  cardPreview: {
    marginBottom: 24,
  },
  previewCard: {
    borderRadius: 16,
    padding: 12,
    minHeight: 160,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardHeader: {
    marginBottom: 16,
  },
  bankLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bankLabel: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    fontSize: 12,
    fontWeight: '600',
  },
  separator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  accountNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Platform.OS === 'ios' ? 20 : 0
  },
  accountInfo: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  identifier: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  branch: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  // accountTypeContainer: {
  //   alignSelf: 'flex-end',
  // },
  accountType: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
     marginRight: Platform.OS === 'ios' ? 24 : 0,
    borderRadius: 12,
  },
  formContainer: {
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 10,
  },
  inputGroup: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#111827',
    backgroundColor: Colors.white,
  },
  deleteModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteModalContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '80%',
  },
  deleteIconContainer: {
    backgroundColor: '#FEE2E2',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },
  deleteModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  deleteModalMessage: {
    fontSize: 14,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 24,
  },
  deleteButtonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  deleteConfirmButton: {
    flex: 1,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  deleteConfirmButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  deleteCancelButton: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  deleteCancelButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'column',
    gap: 8,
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

export default EditBankModal;
