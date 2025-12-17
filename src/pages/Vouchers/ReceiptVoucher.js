import React from 'react';
import {ScrollView, View} from 'react-native';
import Header from '../../components/common/Header';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import ReceiptVoucherForm from '../../components/voucher/ReceiptVoucherForm';
import BottomArea from '../../components/common/BottomArea';
import {commonScreenStyles} from '../Invoice/ScreenStyles';

const ReceiptVoucher = ({navigation}) => {
  return (
    <View style={commonScreenStyles.container}>
      <Header
        title="Receipt Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={commonScreenStyles.scrollContent}>
        <VoucherInfo />
        <ReceiptVoucherForm />
        <View style={commonScreenStyles.bottomSpacer} />
      </ScrollView>
      <BottomArea buttonText="Submit Receipt" showSecondButton={true} />
    </View>
  );
};

export default ReceiptVoucher;
