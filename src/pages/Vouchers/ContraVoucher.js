import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import PartyInformation from '../../components/voucher/PartyInformation';
import Remarks from '../../components/voucher/Remarks';
import TransactionDetails from '../../components/voucher/TransactionDetails';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const Contravoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Contra Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <PartyInformation
          showHeading={true}
          showEntryMode={true}
          showCustomerDropdown={false}
        />
        <TransactionDetails
          showDate={true}
          showDebit={true}
          showCredit={true}
          showVoucherNumber={false}
          showAmountBoxAtTop={true}
          showAmountBoxAtBottom={false}
          labelDebit="From Account"
          labelCredit="To Account"
          labelAmount="Transfer Amount"
        />

        <Remarks showReference={false} showRemarks={true} />
      </ScrollView>
      <CustomBottomButton
        onPress={() => console.log('Pressed')}
        buttonText="Next"
        buttonColor="#07624C"
        textColor="#FFFFFF"
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default Contravoucher;
