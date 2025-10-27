import React from 'react';
import {ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import PaymentVoucherForm from '../../components/voucher/PaymentVoucherForm';
import BottomArea from '../../components/common/BottomArea';
import {voucherScreenStyles} from '../../components/voucher/shared/VoucherStyles';
import { CustomBottomButton } from '../../components/common';

const PaymentVoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Payment Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={voucherScreenStyles.container}>
        <VoucherInfo />
        <PaymentVoucherForm />
        <BottomArea buttonText="Submit Payment" showSecondButton={true} />
      </ScrollView>
      {/* <CustomBottomButton
        buttonText="Submit Payment"
        showSecondButton
        secondButtonText="Share PDF"
        secondButtonColor="#F7F9FC"
      /> */}
    </>
  );
};

export default PaymentVoucher;
