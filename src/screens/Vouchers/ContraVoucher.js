import React from 'react';
import {ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import ContraVoucherForm from '../../components/voucher/ContraVoucherForm';
import BottomArea from '../../components/common/BottomArea';
import {voucherScreenStyles} from '../../components/voucher/shared/VoucherStyles';

const ContraVoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Contra Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={voucherScreenStyles.container}>
        <VoucherInfo />
        <ContraVoucherForm />
        <BottomArea buttonText="Submit Contra" showSecondButton={true} />
      </ScrollView>
    </>
  );
};

export default ContraVoucher;
