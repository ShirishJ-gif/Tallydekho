import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Header from '../common/Header';
import Colors from '../../utils/Colors';
import BankStatementCard from './BankStatementCard';
import BankTable from './BankTable';
import Feather from 'react-native-vector-icons/Feather';

const BankStatements = ({route}) => {
  const {label, amount, change} = route.params;
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Bank Statements"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <BankStatementCard />
        {/* 
        <BankStatementCard
          logo={require('../../assets/hdfc.png')}
          accountNumber="9221 9239 1111 0001"
          statementDate="11/1/2025"
          expPeriod="11/1 to 12/1/2025"
          companyDetails={[
            'Samsung Electronics',
            'Company Limited',
            '1234 Elm Street',
            'Apt. 567',
            'Springfield, IL 62704',
            'United States',
          ]}
          openingBalance={12000}
          totalCredit={12000}
          totalDebit={12000}
          closingBalance={12000}
          totalTransactions={512}
        /> */}

        <View style={{marginTop: 12}}>
          <BankTable />
        </View>
      </ScrollView>
      <View style={styles.bottomcontainer}>
        <TouchableOpacity style={styles.button}>
          <Feather name="share-2" size={18} color="white" />
          <Text style={styles.buttonText}>Share</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  bottomcontainer: {
    padding: 16,
    backgroundColor: Colors.white,
  },
  button: {
    backgroundColor: '#07624C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 6,
  },
});

export default BankStatements;
