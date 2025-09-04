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
      reference: 'DEP-114',
      description: 'Payment to SBI',
      date: '12 Jul',
      amount: '₹15,000',
      type: 'payment',
      bank: 'SBI',
    },
    {
      id: 2,
      reference: 'DEP-113',
      description: 'Deposit to ICICI Bank',
      date: '11 Mar',
      amount: '₹15,000',
      type: 'payment',
      bank: 'ICICI',
    },
    {
      id: 3,
      reference: 'DEP-112',
      description: 'Transfer to Axis Bank',
      date: '12 Mar',
      amount: '₹15,000',
      type: 'payment',
      bank: 'Axis',
    },
    {
      id: 4,
      reference: 'DEP-111',
      description: 'Cash Receipt',
      date: '9 Jan',
      amount: '₹25,000',
      type: 'receipt',
      bank: 'Cash',
    },
    {
      id: 5,
      reference: 'DEP-110',
      description: 'Payment to HDFC',
      date: '8 Jul',
      amount: '₹30,000',
      type: 'payment',
      bank: 'HDFC',
    },
    {
      id: 6,
      reference: 'DEP-109',
      description: 'Cash Receipt',
      date: '7 Jul',
      amount: '₹45,000',
      type: 'receipt',
      bank: 'Cash',
    },
    {
      id: 7,
      reference: 'DEP-108',
      description: 'Transfer to Kotak',
      date: '6 Jul',
      amount: '₹20,000',
      type: 'payment',
      bank: 'Kotak',
    },
    {
      id: 8,
      reference: 'DEP-107',
      description: 'Cash Receipt',
      date: '5 Jul',
      amount: '₹35,000',
      type: 'receipt',
      bank: 'Cash',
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
        // statusConfig={statusConfig}
        iconConfig={iconConfig}>
        <View style={styles.transactionContent}>
          {/* Top row: Reference only (no status) */}
          <View style={styles.transactionHeader}>
            <StatusRow reference={transaction.reference} showStatus={false} />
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
          shareButtonText={`Share ${selectedTransactions.length} Transaction(s)`}
          shareButtonColor="#07624C"
          typeOptions={['All', 'Inflow', 'Outflow']}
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
    fontSize: 12,
    fontWeight: '500',
    color: '#000',
  },
  transactionHeader: {
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 10,
    color: '#667085',
    fontWeight: '400',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#494D58',
  },
});

export default CashRegister;
