import React from 'react';
import {ScrollView, View} from 'react-native';
import Header from '../../components/common/Header';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import ContraVoucherForm from '../../components/voucher/ContraVoucherForm';
import BottomArea from '../../components/common/BottomArea';
import {commonScreenStyles} from '../Invoice/ScreenStyles';

const ContraVoucher = ({navigation}) => {
  return (
    <View style={commonScreenStyles.container}>
      <Header
        title="Contra Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={commonScreenStyles.scrollContent}>
        <VoucherInfo />
        <ContraVoucherForm />
        <View style={commonScreenStyles.bottomSpacer} />
      </ScrollView>
      <BottomArea buttonText="Submit Contra" showSecondButton={true} />
    </View>
  );
};

export default ContraVoucher;
