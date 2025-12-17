import React from 'react';
import {ScrollView, View} from 'react-native';
import Header from '../../components/common/Header';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import PaymentVoucherForm from '../../components/voucher/PaymentVoucherForm';
import BottomArea from '../../components/common/BottomArea';
import {commonScreenStyles} from '../Invoice/ScreenStyles';

const PaymentVoucher = ({navigation}) => {
  return (
    <View style={commonScreenStyles.container}>
      <Header
        title="Payment Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={commonScreenStyles.scrollContent}>
        <VoucherInfo />
        <PaymentVoucherForm />
        <View style={commonScreenStyles.bottomSpacer} />
      </ScrollView>
      <BottomArea buttonText="Submit Payment" showSecondButton={true} />
    </View>
  );
};

export default PaymentVoucher;
