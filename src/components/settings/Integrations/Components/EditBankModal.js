import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  Keyboard,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../../../utils/Colors';
import LinearGradient from 'react-native-linear-gradient';
import CustomBottomButton from '../../../common/BottomButton';

const EditBankModal = ({visible, onClose, bankAccount, onSave, onDelete}) => {
  const [formData, setFormData] = useState({
    accountNumber: '',
    ifsc: '',
    bankName: '',
    branch: '',
  });
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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

  const handleSave = () => {
    if (
      !formData.accountNumber.trim() ||
      !formData.ifsc.trim() ||
      !formData.bankName.trim() ||
      !formData.branch.trim()
    ) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const updatedAccount = {
      ...bankAccount,
      accountNumber: formData.accountNumber,
      identifier: formData.ifsc,
      bankName: formData.bankName,
      branch: formData.branch,
    };

    onSave(updatedAccount);
    onClose();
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

  if (!bankAccount) return null;

  return (
    <>
      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}
        onRequestClose={onClose}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.modalTitle}>Edit Bank</Text>
              <View style={styles.headerActions}>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={handleDelete}>
                  <Ionicons name="trash-outline" size={20} color="#EF4444" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <Ionicons name="close" size={20} color="#374151" />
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
          </View>
        </View>

        {/* Bottom Buttons - Only show when keyboard is hidden */}
        {!isKeyboardVisible && (
          <CustomBottomButton
            buttonText="Save"
            showSecondButton
            secondButtonText="Cancel"
            onPress={handleSave}
            onSecondPress={onClose}
          />
        )}
      </Modal>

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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 12,
    width: '100%',
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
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
    padding: 20,
    minHeight: 140,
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
    alignItems: 'flex-end',
    marginTop: 'auto',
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
  accountTypeContainer: {
    alignSelf: 'flex-end',
  },
  accountType: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  formContainer: {
    marginBottom: 24,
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
});

export default EditBankModal;
