import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {SwipeRow} from 'react-native-swipe-list-view';
import Colors from '../../../utils/Colors';
import Header from '../../common/Header';
import LinearGradient from 'react-native-linear-gradient';
import CustomBottomButton from '../../common/BottomButton';
import EditBankModal from './Components/EditBankModal';
import AddBankModal from './Components/AddBankModal';

const BankFeeds = () => {
  const navigation = useNavigation();
  const [openRowKey, setOpenRowKey] = useState(null);
  const rowRefs = useRef({});
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [isAddBankModalVisible, setIsAddBankModalVisible] = useState(false);
  const [bankAccounts, setBankAccounts] = useState([
    {
      id: 1,
      type: 'PRIMARY ACCOUNT',
      isPrimary: true,
      bankName: 'HDFC Bank',
      accountNumber: 'A/c 1234767680002253',
      identifier: 'HDFC090923',
      branch: 'Mumbai Branch',
      accountType: 'SAVING',
      gradientColors: ['#10B981', '#059669'],
      labelColor: '#D1FAE5',
    },
    {
      id: 2,
      type: 'CURRENT',
      isPrimary: false,
      bankName: 'HDFC Bank',
      accountNumber: 'A/c 1234767680002253',
      identifier: 'HDFC090923',
      branch: 'Mumbai Branch',
      accountType: 'CURRENT',
      gradientColors: ['#3B82F6', '#2563EB'],
      labelColor: '#DBEAFE',
    },
    {
      id: 3,
      type: 'SAVING',
      isPrimary: false,
      bankName: 'HDFC Bank',
      accountNumber: 'A/c 1234767680002253',
      identifier: 'HDFC090923',
      branch: 'Mumbai Branch',
      accountType: 'SAVING',
      gradientColors: ['#06B6D4', '#0891B2'],
      labelColor: '#CFFAFE',
    },
  ]);

  const handleEdit = accountId => {
    console.log('Edit bank account:', accountId);
    setSelectedAccount(bankAccounts.find(acc => acc.id === accountId));
    setIsEditModalVisible(true);
    // Close the row after action
    if (rowRefs.current[accountId]) {
      rowRefs.current[accountId].closeRow();
    }
  };

  const handleSaveAccount = updatedAccount => {
    setBankAccounts(prevAccounts =>
      prevAccounts.map(acc =>
        acc.id === updatedAccount.id ? updatedAccount : acc,
      ),
    );
    setIsEditModalVisible(false);
    setSelectedAccount(null);
  };

  const handleCloseModal = () => {
    setIsEditModalVisible(false);
    setSelectedAccount(null);
  };

  const handleDelete = accountId => {
    console.log('Delete bank account:', accountId);
    // Close the row after action
    if (rowRefs.current[accountId]) {
      rowRefs.current[accountId].closeRow();
    }
  };

  const handleDeleteAccount = accountToDelete => {
    setBankAccounts(prevAccounts =>
      prevAccounts.filter(acc => acc.id !== accountToDelete.id),
    );
    setIsEditModalVisible(false);
    setSelectedAccount(null);
  };

  const renderBankCard = (account, index) => (
    <SwipeRow
      key={account.id}
      rightOpenValue={-100}
      disableRightSwipe
      ref={ref => {
        if (ref) rowRefs.current[account.id] = ref;
      }}
      onRowOpen={() => {
        if (
          openRowKey &&
          openRowKey !== account.id &&
          rowRefs.current[openRowKey]
        ) {
          rowRefs.current[openRowKey].closeRow();
        }
        setOpenRowKey(account.id);
      }}
      onRowClose={() => {
        if (openRowKey === account.id) setOpenRowKey(null);
      }}>
      {/* Hidden row (swipe actions) */}
      <View
        style={[
          styles.rowBack,
          account.isPrimary && styles.rowBackWithPrimary,
        ]}>
        <TouchableOpacity
          style={styles.editActionContainer}
          onPress={() => handleEdit(account.id)}>
          <View style={styles.editIconContainer}>
            <Ionicons name="create-outline" size={20} color="#6B7280" />
          </View>
          <Text style={styles.editActionText}>Edit Detail</Text>
        </TouchableOpacity>
      </View>

      {/* Visible row (bank card) */}
      <View style={styles.cardContainer}>
        {/* {account.isPrimary && (
          <View style={styles.primaryLabel}>
            <Ionicons name="star" size={12} color="#10B981" />
            <Text style={styles.primaryLabelText}>PRIMARY ACCOUNT</Text>
          </View>
        )} */}

        <LinearGradient
          colors={account.gradientColors}
          style={styles.bankCard}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}>
          <View style={styles.cardContent}>
            <View style={styles.cardHeader}>
              <View style={styles.bankLabelContainer}>
                <Text
                  style={[
                    styles.bankLabel,
                    {
                      backgroundColor: account.labelColor,
                      color: account.gradientColors[0],
                    },
                  ]}>
                  {account.bankName}
                </Text>
                <View style={styles.separator} />
                <Text style={styles.accountNumber}>
                  {account.accountNumber}
                </Text>
              </View>
            </View>

            <View style={styles.bottomSection}>
              <View style={styles.accountInfo}>
                <Text style={styles.identifier}>{account.identifier}</Text>
                <Text style={styles.branch}>{account.branch}</Text>
              </View>

              <View style={styles.accountTypeContainer}>
                <Text style={styles.accountType}>{account.accountType}</Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </View>
    </SwipeRow>
  );

  const handleAddBank = () => {
    setIsAddBankModalVisible(true);
  };

  const handleSaveNewBank = newAccount => {
    setBankAccounts(prevAccounts => [...prevAccounts, newAccount]);
    setIsAddBankModalVisible(false);
  };

  const handleCloseAddBankModal = () => {
    setIsAddBankModalVisible(false);
  };

  return (
    <>
      <Header
        title="Bank Feeds"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {bankAccounts.map((account, index) => renderBankCard(account, index))}
        </ScrollView>
      </View>
      <CustomBottomButton buttonText="Add Bank" onPress={handleAddBank} />
      <EditBankModal
        visible={isEditModalVisible}
        onClose={handleCloseModal}
        bankAccount={selectedAccount}
        onSave={handleSaveAccount}
        onDelete={handleDeleteAccount}
      />
      <AddBankModal
        visible={isAddBankModalVisible}
        onClose={handleCloseAddBankModal}
        onSave={handleSaveNewBank}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FA',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 20,
  },
  cardContainer: {
    marginBottom: 16,
  },
  primaryLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
    marginBottom: 8,
    gap: 6,
  },
  primaryLabelText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10B981',
  },
  bankCard: {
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
  accountInfo: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  accountNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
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
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 'auto',
  },
  rowBack: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#F4F5FA',
    borderRadius: 16,
    marginBottom: 16,
    paddingRight: 8,
    paddingVertical: 16,
  },
  rowBackWithPrimary: {
    // Remove the extra margin top as it causes alignment issues
    // The rowBack will naturally align with the card height
  },
  editActionContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    // Remove fixed minHeight to allow natural sizing
  },
  editActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
  editIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E5E7EB',
  },
});

export default BankFeeds;
