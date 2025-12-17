import React from 'react';
import {ScrollView, View} from 'react-native';
import Header from '../../components/common/Header';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import JournalVoucherForm from '../../components/voucher/JournalVoucherForm';
import BottomArea from '../../components/common/BottomArea';
import {commonScreenStyles} from '../Invoice/ScreenStyles';

const JournalVoucher = ({navigation}) => {
  return (
    <View style={commonScreenStyles.container}>
      <Header
        title="Journal Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={commonScreenStyles.scrollContent}>
        <VoucherInfo />
        <JournalVoucherForm />
        <View style={commonScreenStyles.bottomSpacer} />
      </ScrollView>
      <BottomArea
        buttonText="Submit Journal"
        showSecondButton={true}
        secondButtonText="Share PDF"
      />
    </View>
  );
};

export default JournalVoucher;
