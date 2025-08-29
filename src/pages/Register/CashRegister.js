import React, {useState, useCallback} from 'react';
import {
  View,
  StyleSheet,
  BackHandler,
  Text,
  TouchableOpacity,
} from 'react-native';
import Header from '../../components/common/Header';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import Feather from 'react-native-vector-icons/Feather';
import ErrorBoundary from '../../components/common/ErrorBoundary';
import RegisterComponent, {
  CommonCardRenderer,
  IconContainer,
  StatusRow,
} from './common/RegisterComponent';

const CashRegister = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTransactions, setSelectedTransactions] = useState([]);

  // Transaction data adapted for the common component
  const transactions = [
    {
      id: 1,
      status: 'Completed',
      reference: 'DEP-114',
      description: 'Payment to SBI',
      date: '10 Jul | 09:00 AM',
      amount: '₹15,000',
      type: 'payment',
      bank: 'SBI',
      isCompleted: true,
    },
    {
      id: 2,
      status: 'Completed',
      reference: 'DEP-113',
      description: 'Deposit to ICICI Bank',
      date: '10 Jul | 08:30 AM',
      amount: '₹15,000',
      type: 'payment',
      bank: 'ICICI',
      isCompleted: true,
    },
    {
      id: 3,
      status: 'Completed',
      reference: 'DEP-112',
      description: 'Transfer to Axis Bank',
      date: '10 Jul | 08:00 AM',
      amount: '₹15,000',
      type: 'payment',
      bank: 'Axis',
      isCompleted: true,
    },
    {
      id: 4,
      status: 'Completed',
      reference: 'DEP-111',
      description: 'Cash Receipt',
      date: '9 Jul | 07:30 PM',
      amount: '₹25,000',
      type: 'receipt',
      bank: 'Cash',
      isCompleted: true,
    },
  ];

  // Handle back button press safely
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.navigate('MainTabs', {screen: 'dashboard'});
        }
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => backHandler.remove();
    }, [navigation]),
  );

  // Handle transaction selection
  const toggleTransactionSelection = transactionId => {
    setSelectedTransactions(prev => {
      if (prev.includes(transactionId)) {
        return prev.filter(id => id !== transactionId);
      } else {
        return [...prev, transactionId];
      }
    });
  };

  // Handle long press selection
  const handleLongPress = transactionId => {
    if (!selectedTransactions.includes(transactionId)) {
      toggleTransactionSelection(transactionId);
    }
  };

  // Handle tap selection
  const handleTap = transactionId => {
    if (selectedTransactions.length > 0) {
      // If in selection mode, toggle selection
      toggleTransactionSelection(transactionId);
    }
  };

  // Share selected transactions
  const shareSelectedTransactions = () => {
    console.log('Sharing transactions:', selectedTransactions);
    // Implement share functionality here
  };

  // Configuration objects
  const statusConfig = {
    getColor: status => (status === 'Completed' ? '#10B981' : '#EF4444'),
  };

  const iconConfig = {
    backgroundColor: '#F0F2F9',
  };

  // Render transaction card
  const renderTransactionCard = transaction => {
    const isSelected = selectedTransactions.includes(transaction.id);

    return (
      <CommonCardRenderer
        key={transaction.id}
        item={transaction}
        isSelected={isSelected}
        onPress={handleTap}
        onLongPress={handleLongPress}
        statusConfig={statusConfig}
        iconConfig={iconConfig}>
        <View style={styles.transactionContent}>
          {/* Top row: Status + Reference */}
          <View style={styles.transactionHeader}>
            <StatusRow
              status={transaction.status}
              reference={transaction.reference}
              statusConfig={statusConfig}
            />
          </View>

          {/* Second row: Icon + Description + Amount */}
          <View style={styles.transactionMainRow}>
            <IconContainer iconConfig={iconConfig}>
              <Feather name={'arrow-down-left'} size={16} color={'#10B981'} />
            </IconContainer>
            <View style={styles.transactionInfo}>
              <Text style={styles.transactionDescription}>
                {transaction.description}
              </Text>
              <Text style={styles.transactionDate}>{transaction.date}</Text>
            </View>
            <Text style={[styles.transactionAmount]}>
              {transaction.type === 'receipt' ? '+' : '-'}
              {transaction.amount}
            </Text>
          </View>
        </View>
      </CommonCardRenderer>
    );
  };

  // Configuration for common component
  const filters = ['Period', 'Type'];
  const summaryCards = [
    {label: 'Inflow', value: '+₹1,274,560'},
    {label: 'Outflow', value: '-₹138,240'},
  ];

  return (
    <>
      <ErrorBoundary>
        <Header
          title="Cash Register"
          leftIcon="chevron-left"
          rightIconType="Ionicons"
          onLeftPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate('MainTabs', {screen: 'dashboard'});
            }
          }}
        />

        <RegisterComponent
          data={transactions}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedItems={selectedTransactions}
          onItemPress={handleTap}
          onItemLongPress={handleLongPress}
          onShareSelected={shareSelectedTransactions}
          renderCard={renderTransactionCard}
          filters={filters}
          summaryCards={summaryCards}
          sectionTitle="List Transactions"
          shareButtonText="Share"
          shareButtonColor="#07624C"
        />
      </ErrorBoundary>
    </>
  );
};

const styles = StyleSheet.create({
  transactionContent: {
    flexDirection: 'column',
    gap: 6,
  },
  transactionMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  transactionDescription: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  transactionHeader: {
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#494D58',
  },
});

export default CashRegister;
