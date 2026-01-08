import React, {useRef} from 'react';
import {ScrollView, View} from 'react-native';
import Header from '../../components/common/Header';
import AddSection from '../../components/Sales-purchaseInvoice/AddSection';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import SalesInvoiceInfo from '../../components/Sales-purchaseInvoice/SalesInvoiceInfo';
import PaymentCollection from '../../components/Sales-purchaseInvoice/PaymentCollection';
import BottomArea from '../../components/common/BottomArea';
import {commonScreenStyles} from './ScreenStyles';

const SalesInvoiceScreen = ({navigation}) => {
  const scrollViewRef = useRef(null);
  const summaryRef = useRef(null);

  const handleSummaryExpand = () => {
    // Auto-scroll to summary when expanded
    setTimeout(() => {
      summaryRef.current?.measure((x, y, width, height, pageX, pageY) => {
        scrollViewRef.current?.scrollTo({
          y: y - 20,
          animated: true,
        });
      });
    }, 200);
  };

  return (
    <View style={commonScreenStyles.container}>
      <Header
        title="Invoice Creation"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={commonScreenStyles.scrollContent}>
        <SalesInvoiceInfo scrollViewRef={scrollViewRef} />
        <AddSection
          stockHeading="Item/Services"
          stockButtonText="Add Product ＋"
        />
        <PaymentCollection />
        <View ref={summaryRef}>
          <Summary showPaymentDropdown={true} onExpand={handleSummaryExpand} />
        </View>
        <View style={commonScreenStyles.bottomSpacer} />
      </ScrollView>
      <BottomArea
        buttonText="Submit Invoice"
        showSecondButton={false}
        onPress={() => console.log('Pressed')}
      />
    </View>
  );
};

export default SalesInvoiceScreen;
