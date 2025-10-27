import React from 'react';
import {ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import JournalVoucherForm from '../../components/voucher/JournalVoucherForm';
import {voucherScreenStyles} from '../../components/voucher/shared/VoucherStyles';
import { CustomBottomButton } from '../../components/common';

const JournalVoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Journal Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={voucherScreenStyles.container}>
        <VoucherInfo />
        <JournalVoucherForm />
      </ScrollView>
      <CustomBottomButton
        buttonText="Submit Journal"
        showSecondButton
        secondButtonText="Share PDF"
        secondButtonColor="#F7F9FC"
      />
    </>
  );
};

export default JournalVoucher;
