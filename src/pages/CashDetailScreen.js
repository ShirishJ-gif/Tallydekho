import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import Header from '../components/common/Header';
import PayableCard from '../components/payables/PayableCard';
import CardList from '../components/loans/CardList';
import BankBalanceBody from '../components/bankBalance/BankBalanceBody';
import PaymentCard from '../components/payments/PaymentsCard';
import PaymentsNew from '../components/recievables/PaymentsNew';
import Card from '../components/CashInHand/Card';
import PaymentBody from '../components/payments/PaymentsBody';
import CashInHandPayments from '../components/CashInHand/Payments';
import LoansBody from '../components/loans/LoansBody';
import Colors from '../utils/Colors';
import Feather from 'react-native-vector-icons/Feather';
import PayableNew from '../components/payables/PayablesNew';
import ReceiptBody from '../components/Receipts/ReceiptsBody';

const CashDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {label, amount, change} = route.params;

  // Helper for Loans/ODs custom section
  const LoansSection = () => {
    const formatAmount = amount => {
      const [main, decimal] = amount.replace('₹', '').split('.');
      return {main, decimal};
    };
    return (
      <View style={{paddingHorizontal: 0}}>
        {/* Card with rounded top corners, visually connected to section below */}
        <View
          style={{
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            overflow: 'hidden',
          }}>
          <PayableCard label={'Loans/ODs'} />
        </View>
        {/* Section with icons and stats, visually connected to card above */}
        <View
          style={[
            styles.borderedContainer,
            {marginBottom: 10, borderTopLeftRadius: 0, borderTopRightRadius: 0},
          ]}>
          <View style={styles.salesSection}>
            <View
              style={[
                styles.iconContainer,
                {
                  backgroundColor: '#16C47F',
                  borderWidth: 1,
                  borderColor: '#00924D',
                },
              ]}>
              <Feather name="check-circle" size={24} color="white" />
            </View>
            <View>
              <Text style={styles.title}>Outstanding Loan</Text>
              <Text style={styles.amount}>
                {formatAmount('₹130.00').main}
                <Text style={styles.decimal}>
                  .{formatAmount('₹130.00').decimal}
                </Text>
              </Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.salesSection}>
            <View
              style={[
                styles.iconContainer,
                {
                  backgroundColor: '#DA3E29',
                  borderWidth: 1,
                  borderColor: Colors.border,
                },
              ]}>
              <Feather name="alert-circle" size={24} color="white" />
            </View>
            <View>
              <Text style={styles.title}>Overdue</Text>
              <Text style={styles.amount}>
                {formatAmount('₹130.00').main}
                <Text style={styles.decimal}>
                  .{formatAmount('₹130.00').decimal}
                </Text>
              </Text>
            </View>
          </View>
        </View>
        {/* CardList and LoansBody with spacing */}
        <View style={{marginBottom: 16}}>
          <CardList />
        </View>
        <View>
          <LoansBody />
        </View>
      </View>
    );
  };

  let content = null;
  switch (label) {
    case 'Receivables':
      content = (
        <>
          <PaymentCard
            label={'Total Receivables'}
            rightComponent={
              <Text style={{fontSize: 12, color: Colors.secondaryText}}>
                Overdue vs. Total receivable.
              </Text>
            }
          />
          <PaymentsNew />
        </>
      );
      break;
    case 'Payments':
      content = (
        <>
          <PaymentCard label={'Total Payments'} />
          <PaymentBody />
        </>
      );
      break;
    case 'Receipts':
      content = <ReceiptBody />;
      break;
    case 'Payables':
      content = (
        <>
          <PayableCard label={'Total Payables'} />
          <View style={{marginTop: 10}}>
            <PayableNew />
          </View>
        </>
      );
      break;
    case 'Bank Balances':
      content = (
        <>
          <PayableCard label={'Total Balances'} />
          <CardList />
          <BankBalanceBody />
        </>
      );
      break;
    case 'Cash in Hand':
      content = (
        <>
          <Card label={'Net Cash Available'} />
          <CashInHandPayments title={'Cash Balance'} />
        </>
      );
      break;
    case 'Loans/ODs':
      content = <LoansSection />;
      break;
    default:
      content = <Text>No details available.</Text>;
  }

  const needsScrollView = !['Payments', 'Receipts'].includes(label);

  return (
    <>
      <Header
        title={label}
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      {needsScrollView ? (
        <ScrollView style={styles.container}>{content}</ScrollView>
      ) : (
        <View style={styles.container}>{content}</View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 10,
  },
  mainContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    borderRadius: 20,
    marginTop: 4,
  },
  borderedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    borderBottomRightRadius: 15,
    borderBottomLeftRadius: 15,
  },
  divider: {
    width: 1,
    backgroundColor: Colors.border,
    height: '100%',
  },
  salesSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.secondaryText,
  },
  amount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.black,
  },
  decimal: {
    fontSize: 14,
    color: '#666',
  },
});

export default CashDetailScreen;
