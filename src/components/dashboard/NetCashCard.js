import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import BalanceIndicator from './CircularProgress';
import CashflowCard from './CashFlowCard';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';

const NetCashCard = () => {
  const navigation = useNavigation(); 

  // Map labels to corresponding screen names
  const screenMapping = {
    Receivables: 'receivable',
    'Payments/Receipts': 'payment',
    Payables: 'payable',
    'Bank Balances': 'bankBalances',
    'Cash in Hand': 'CashinHand',
    'Loans/ODs': 'loans',
  };

  // Function to handle row click
  const handleRowPress = item => {
    const screenName = screenMapping[item.label];
    if (screenName) {
      navigation.navigate(screenName, {
        label: item.label,
        amount: item.amount,
        change: item.change,
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <MaterialIcons name="trending-up" size={24} color="#5A6B8C" />
        </View>
        <Text style={styles.headerText}>Cashflow</Text>
      </View>

      <View style={styles.rowContainer}>
        <CashflowCard iconName="trending-up" title="Net Cash" amount={606.21} />
        <CashflowCard
          iconName="bar-chart"
          title="Gross Cash"
          amount="1200.50"
        />
      </View>

      <View style={styles.balanceContainer}>
        <BalanceIndicator
          progress={77}
          amount="20,830"
          updatedTime="5 minutes"
        />
      </View>

      <View style={styles.metricsContainer}>
        {financialMetrics.map((item, index) => (
          <TouchableOpacity key={index} onPress={() => handleRowPress(item)}>
            <View style={styles.metricRow}>
              <View style={styles.metricLabelContainer}>
                <Text style={styles.metricLabel}>{item.label}</Text>
              </View>
              <View style={styles.metricAmountContainer}>
                <Text style={styles.metricAmount}>{item.amount}</Text>
              </View>
              <View style={styles.metricChangeContainer}>
                <Text style={[styles.metricChange, {color: item.changeColor}]}>
                  {item.change}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const financialMetrics = [
  {
    label: 'Receivables',
    amount: '₹3,50,000',
    change: '▲ +2% vs last month',
    changeColor: 'green',
  },
  {
    label: 'Payments/Receipts',
    amount: '₹3,50,000',
    change: '▲ +2% vs last month',
    changeColor: 'green',
  },
  {
    label: 'Payables',
    amount: '₹5,61,500',
    change: '▼ -0.3% vs last month',
    changeColor: 'red',
  },
  {
    label: 'Bank Balances',
    amount: '₹4,70,000',
    change: '▲ +1% vs last month',
    changeColor: 'green',
  },
  {
    label: 'Cash in Hand',
    amount: '₹130.00',
    change: '▲ +3% vs last month',
    changeColor: 'green',
  },
  {
    label: 'Loans/ODs',
    amount: '₹1,62,500',
    change: '▼ -0.9% vs last month',
    changeColor: 'red',
  },
];

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#2C3E50',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F4F5FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  balanceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  metricsContainer: {
    marginTop: 12,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  metricLabelContainer: {
    flex: 2,
    justifyContent: 'center',
  },
  metricAmountContainer: {
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricChangeContainer: {
    width: 120,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#6c757d',
    textAlign: 'left',
  },
  metricAmount: {
    fontSize: 14,
    fontWeight: '400',
    color: '#343a40',
    textAlign: 'center',
  },
  metricChange: {
    fontSize: 12,
    textAlign: 'right',
  },
});

export default NetCashCard;
