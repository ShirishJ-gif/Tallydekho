import React, {useRef} from 'react';
import {ScrollView, View} from 'react-native';
import Header from '../../components/common/Header';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import DeliveryNoteInfo from '../../components/notes/DeliveryNoteInfo';
import BottomArea from '../../components/common/BottomArea';
import {commonScreenStyles} from '../Invoice/ScreenStyles';
import DispatchSummary from '../../components/notes/Summary';

const DeliveryNote = ({navigation}) => {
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
        title="Create Delivery Note"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={commonScreenStyles.scrollContent}>
        <DeliveryNoteInfo />
        <View ref={summaryRef}>
          {/* <Summary showPaymentDropdown={false} onExpand={handleSummaryExpand} /> */}
          <DispatchSummary/>
        </View>
        <View style={commonScreenStyles.bottomSpacer} />
      </ScrollView>
      <BottomArea
        buttonText="Submit Delivery Note"
        onPress={() => console.log('Delivery Note submitted')}
      />
    </View>
  );
};

export default DeliveryNote;