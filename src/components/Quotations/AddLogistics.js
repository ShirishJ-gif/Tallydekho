import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';
import Icon from 'react-native-vector-icons/Ionicons';
// import AddProductSection from './AddProduct';
import AddLogisticModal from '../Sales-purchaseInvoice/LogisticModal';
import QuotationStyles from './css/QuotationStyles';

const AddLogisticsSection = ({
  logisticsHeading = 'Logistics/Shipping',
  logisticsButtonText = 'Add Logistics ＋',
}) => {
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [logistics, setLogistics] = useState([]);

  const handleLogisticsModalClose = () => {
    setShowVendorModal(false);
  };

  const handleLogisticsSave = logisticsData => {
    setLogistics(prev => [...prev, logisticsData]);
  };

  return (
    <View style={QuotationStyles.marginTop10}>
      <View style={[QuotationStyles.cardContainerWithPadding, {marginTop: 2}]}>
        <Text style={QuotationStyles.heading}>{logisticsHeading}</Text>

        {logistics.map((item, index) => (
          <View key={index} style={QuotationStyles.logisticsCard}>
            <View style={{flexDirection: 'row', margin: 8, marginLeft: 20}}>
              <Icon
                name="home"
                size={18}
                color="#6F7C97"
                style={QuotationStyles.icon12}
              />
              <Text style={QuotationStyles.boldText14}>
                {item.logisticsCenter}
              </Text>
            </View>

            <View style={QuotationStyles.logisticsRow}>
              <View style={QuotationStyles.detailItemFlex}>
                <Text style={QuotationStyles.labelText}>Amount</Text>
                <Text style={QuotationStyles.valueText}>{item.amount}</Text>
              </View>
              <View style={QuotationStyles.detailItemFlex}>
                <Text style={QuotationStyles.labelText}>Tracking No</Text>
                <Text style={QuotationStyles.valueText}>{item.trackingNo}</Text>
              </View>
              <View style={QuotationStyles.detailItemFlex}>
                <Text style={QuotationStyles.labelText}>Tax on Logistics</Text>
                <Text style={QuotationStyles.valueText}>{item.taxRate}</Text>
              </View>
            </View>

            <View style={{paddingTop: 4}}>
              <Text style={QuotationStyles.remarks}>
                <Text style={{}}>Remarks : </Text>
                <Text
                  style={{color: '#494D58', fontWeight: '500', fontSize: 14}}>
                  {item.remarks}
                </Text>
              </Text>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={QuotationStyles.innerCard}
          onPress={() => {
            setShowVendorModal(true);
          }}>
          <Text style={QuotationStyles.cardText}>{logisticsButtonText}</Text>
        </TouchableOpacity>
      </View>

      <AddLogisticModal
        visible={showVendorModal}
        onClose={handleLogisticsModalClose}
        onSave={handleLogisticsSave}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  // All styles moved to QuotationStyles.js
});

export default AddLogisticsSection;
