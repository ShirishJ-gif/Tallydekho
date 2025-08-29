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
  StatusRow,
  IconContainer,
} from './common/RegisterComponent';

const ExpenseRegister = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExpenses, setSelectedExpenses] = useState([]);

  // Mock data for expenses
  const expenses = [
    {
      id: 1,
      status: 'Paid',
      reference: 'EXP-001',
      vendor: 'Office Supplies Co.',
      date: '11/01/25 | 09:00 AM',
      amount: '₹2,500',
      isPaid: true,
      category: 'Office Supplies',
    },
    {
      id: 2,
      status: 'Unpaid',
      reference: 'EXP-002',
      vendor: 'Internet Provider',
      date: '11/01/25 | 08:30 AM',
      amount: '₹1,200',
      isPaid: false,
      category: 'Utilities',
    },
    {
      id: 3,
      status: 'Paid',
      reference: 'EXP-003',
      vendor: 'Cleaning Services',
      date: '11/01/25 | 08:00 AM',
      amount: '₹3,800',
      isPaid: true,
      category: 'Services',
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

  // Handle expense selection
  const toggleExpenseSelection = expenseId => {
    setSelectedExpenses(prev => {
      if (prev.includes(expenseId)) {
        return prev.filter(id => id !== expenseId);
      } else {
        return [...prev, expenseId];
      }
    });
  };

  // Handle long press selection
  const handleLongPress = expenseId => {
    if (!selectedExpenses.includes(expenseId)) {
      toggleExpenseSelection(expenseId);
    }
  };

  // Handle tap selection
  const handleTap = expenseId => {
    if (selectedExpenses.length > 0) {
      // If in selection mode, toggle selection
      toggleExpenseSelection(expenseId);
    }
  };

  // Share selected expenses
  const shareSelectedExpenses = () => {
    console.log('Sharing expenses:', selectedExpenses);
    // Implement share functionality here
  };

  // Configuration objects
  const statusConfig = {
    getColor: status => (status === 'Paid' ? '#10B981' : '#EF4444'),
  };

  const iconConfig = {
    backgroundColor: '#F0F2F9',
  };

  // Render expense card
  const renderExpenseCard = expense => {
    const isSelected = selectedExpenses.includes(expense.id);

    return (
      <CommonCardRenderer
        key={expense.id}
        item={expense}
        isSelected={isSelected}
        onPress={handleTap}
        onLongPress={handleLongPress}
        statusConfig={statusConfig}
        iconConfig={iconConfig}>
        <View style={styles.expenseContent}>
          {/* Top row: Status + Reference */}
          <View style={styles.expenseHeader}>
            <StatusRow
              status={expense.status}
              reference={expense.reference}
              statusConfig={statusConfig}
            />
          </View>

          {/* Second row: Icon + Vendor + Amount */}
          <View style={styles.expenseMainRow}>
            <IconContainer iconConfig={iconConfig}>
              <Feather name="arrow-down-left" size={16} color="#10B981" />
            </IconContainer>
            <View style={styles.vendorInfo}>
              <Text style={styles.vendorName}>{expense.vendor}</Text>
              <Text style={styles.expenseDate}>{expense.date}</Text>
            </View>
            <Text style={styles.expenseAmount}>{expense.amount}</Text>
          </View>
        </View>
      </CommonCardRenderer>
    );
  };

  // Configuration for common component
  const filters = ['June 25', 'Direct', 'Payment'];
  const summaryCards = [
    {label: 'Total', value: '₹16,400'},
    {label: 'Tax', value: '₹2,940'},
  ];

  return (
    <>
      <ErrorBoundary>
        <Header
          title="Expense Register"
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
          data={expenses}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedItems={selectedExpenses}
          onItemPress={handleTap}
          onItemLongPress={handleLongPress}
          onShareSelected={shareSelectedExpenses}
          renderCard={renderExpenseCard}
          filters={filters}
          summaryCards={summaryCards}
          sectionTitle="List Of Expenses"
          shareButtonText="Share"
          shareButtonColor="#07624C"
        />
      </ErrorBoundary>
    </>
  );
};

const styles = StyleSheet.create({
  expenseContent: {
    flexDirection: 'column',
    gap: 6,
  },
  expenseMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vendorInfo: {
    flex: 1,
    marginLeft: 12,
  },
  vendorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  expenseHeader: {
    marginBottom: 4,
  },
  expenseDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
});

export default ExpenseRegister;
