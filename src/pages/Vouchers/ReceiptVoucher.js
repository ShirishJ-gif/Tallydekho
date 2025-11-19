import React from 'react';
import {ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import ReceiptVoucherForm from '../../components/voucher/ReceiptVoucherForm';
import BottomArea from '../../components/common/BottomArea';
import {voucherScreenStyles} from '../../components/voucher/shared/VoucherStyles';

const ReceiptVoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Receipt Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={voucherScreenStyles.container}>
        <VoucherInfo />
        <ReceiptVoucherForm />
        <BottomArea buttonText="Submit Receipt" showSecondButton={true} />
      </ScrollView>
    </>
  );
};

export default ReceiptVoucher;
