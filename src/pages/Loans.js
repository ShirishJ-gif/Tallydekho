import React from 'react';
import {View, Text, StyleSheet , ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import BottomNav from '../components/common/NavBar';
import Header from '../components/common/Header';
import PayableCard from '../components/payables/PayableCard';
import Feather from 'react-native-vector-icons/Feather';
import LoansBody from '../components/loans/LoansBody';
import LoanCard from '../components/loans/CardList';
import CardList from '../components/loans/CardList';

const LoansScreen = ({route}) => {
  const {label, amount, change} = route.params;
  const navigation = useNavigation();

  const formatAmount = amount => {
    const [main, decimal] = amount.split('.');
    return {main, decimal};
  };

  return (
    <>
      <Header
        title="Loans/ODs"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        {/* Combined Main Container */}
        <View style={styles.mainContainer}>
          <PayableCard label={'Loans/ODs'} />

          {/* Combined Paid Sales & Outstanding Container */}
          <View style={styles.borderedContainer}>
            {/* Paid Sales Section */}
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

            {/* Divider */}
            <View style={styles.divider} />

            {/* Outstanding Section */}
            <View style={styles.salesSection}>
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: '#DA3E29',
                    borderWidth: 1,
                    borderColor: '#9E0200',
                  },
                ]}>
                <Feather name="alert-circle" size={24} color="white" />
              </View>
              <View>
                <Text style={styles.title}>Overdraft</Text>
                <Text style={styles.amount}>
                  {formatAmount('₹130.00').main}
                  <Text style={styles.decimal}>
                    .{formatAmount('₹130.00').decimal}
                  </Text>
                </Text>
              </View>
            </View>
          </View>
        </View>
        <CardList/>
        <LoansBody></LoansBody>
      </ScrollView>
      <BottomNav />
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5',},
  mainContainer: {
    borderWidth: 1,
    borderColor: '#F0EFF4',
    backgroundColor: '#FFFFFF',
    borderRadius: 15, // Added border radius for main container
  },
  borderedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F0EFF4',
    backgroundColor: '#FFFFFF',
    borderBottomEndRadius: 15,
  },
  divider: {
    width: 1,
    backgroundColor: '#F0EFF4',
    height: '100%',
  },
  salesSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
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
    color: '#8F939E',
  },
  amount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  decimal: {
    fontSize: 14,
    color: '#666',
  },
});

export default LoansScreen;
