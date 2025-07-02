import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import BalanceIndicator from './CircularProgress';
import CashflowCard from './CashFlowCard';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {financialMetrics} from '../../utils/Constants';
import Colors from '../../utils/Colors';

const NetCashCard = () => {
  const navigation = useNavigation();

  // Map labels to corresponding screen names
  const screenMapping = {
    Receivables: 'receivable',
    Payments: 'payment',
    Receipts: 'receipt',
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
        <CashflowCard
          iconName="trending-up"
          title="Net Cash"
          amount="606676677.21"
          color={'#54C392'}
        />
        <CashflowCard
          iconName="bar-chart"
          title="Gross Cash"
          amount="123456897.50"
          color={'#F9DC68'}
        />
      </View>

      <View style={styles.balanceContainer}>
        <BalanceIndicator
          progress={77}
          amount="20,830"
          updatedTime="5 minutes"
        />
      </View>

      {/* <View style={styles.metricsContainer}>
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
      </View> */}

      <View style={styles.metricsContainer}>
        {financialMetrics.map((item, index) => (
          <TouchableOpacity key={index} onPress={() => handleRowPress(item)}>
            <View
              style={[
                styles.metricRow,
                index === financialMetrics.length - 1 && {borderBottomWidth: 0}, // remove border for last item
              ]}>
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

const styles = StyleSheet.create({
  container: {
    padding: 8,
    backgroundColor: Colors.white,
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    fontSize: 16,
    fontWeight: 'bold',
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
    borderColor: Colors.border,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balanceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  metricsContainer: {
    marginTop: 10,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  // metricRow: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   paddingVertical: 10,
  //   paddingHorizontal: 12,
  //   backgroundColor: Colors.white,
  //   marginBottom: 10,
  //   borderRadius: 8,
  //   shadowColor: Colors.black,
  //   shadowOffset: {width: 0, height: 4},
  //   shadowOpacity: 0.04,
  //   shadowRadius: 16,
  //   elevation: 1,
  // },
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
    width: 150,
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
