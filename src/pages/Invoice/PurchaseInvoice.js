import React, {useRef} from 'react';
import {ScrollView, View} from 'react-native';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import PurchaseInvoiceInfo from '../../components/Sales-purchaseInvoice/PurchaseInvoiceInfo';
import AddOrderSection from '../../components/orders/AddOrders';
import Header from '../../components/common/Header';
import BottomArea from '../../components/common/BottomArea';
import {commonScreenStyles} from './ScreenStyles';

const PurchaseInvoice = ({navigation}) => {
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
        title=" Create Purchase Invoice"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon={'upload'}
      />
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={commonScreenStyles.scrollContent}>
        <PurchaseInvoiceInfo scrollViewRef={scrollViewRef} />
        <AddOrderSection stockButtonText="Add Product ＋" />
        <View ref={summaryRef}>
          <Summary showPaymentDropdown={true} onExpand={handleSummaryExpand} />
        </View>
        <View style={commonScreenStyles.bottomSpacer} />
      </ScrollView>
      <BottomArea
        buttonText="Save as Draft"
        secondButtonText="Submit Invoice"
      />
    </View>
  );
};

export default PurchaseInvoice;
