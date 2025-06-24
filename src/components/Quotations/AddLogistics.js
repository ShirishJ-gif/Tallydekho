import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';
import Icon from 'react-native-vector-icons/Ionicons';
// import AddProductSection from './AddProduct';
import AddLogisticModal from '../Sales-purchaseInvoice/LogisticModal';

const AddLogisticsSection = ({
  logisticsHeading = 'Logistics/Shipping',
  logisticsButtonText = 'Add Logistics ＋',
}) => {
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [logistics, setLogistics] = useState([]);
  const [pendingLogisticsAdd, setPendingLogisticsAdd] = useState(false);

  const handleAddLogistics = () => {
    const newLogistic = {
      logisticsCenter: 'Deltamas Logistics Center',
      amount: '2000',
      trackingNo: '3423423534',
      taxRate: 'Single Tax Rate',
      remarks: 'lorem ipsum solati do pol ghyut sum solati do pol  ',
    };
    setLogistics(prev => [...prev, newLogistic]);
  };

  const handleLogisticsModalClose = () => {
    setShowVendorModal(false);
    if (pendingLogisticsAdd) {
      handleAddLogistics();
      setPendingLogisticsAdd(false);
    }
  };

  return (
    <View style={{marginTop: 10}}>
      <View style={[styles.cardContainer, {marginTop: 2}]}>
        <Text style={styles.heading}>{logisticsHeading}</Text>

        {logistics.map((item, index) => (
          <View key={index} style={styles.logisticsCard}>
            <View style={{flexDirection: 'row', margin: 8, marginLeft: 20}}>
              <Icon name="home" size={18} color="#6F7C97" style={styles.icon} />
              <Text style={styles.boldText}>{item.logisticsCenter}</Text>
            </View>

            <View style={styles.logisticsRow}>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Amount</Text>
                <Text style={styles.valueText}>{item.amount}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Tracking No</Text>
                <Text style={styles.valueText}>{item.trackingNo}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Tax on Logistics</Text>
                <Text style={styles.valueText}>{item.taxRate}</Text>
              </View>
            </View>

            <View style={{paddingTop: 4}}>
              <Text style={styles.remarks}>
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
          style={styles.innerCard}
          onPress={() => {
            setPendingLogisticsAdd(true);
            setShowVendorModal(true);
          }}>
          <Text style={styles.cardText}>{logisticsButtonText}</Text>
        </TouchableOpacity>
      </View>
      <AddLogisticModal
        visible={showVendorModal}
        onClose={handleLogisticsModalClose}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heading: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 12,
  },
  logisticsCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  logisticsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  detailItem: {
    flex: 1,
    alignItems: 'flex-start',
  },
  labelText: {
    fontSize: 14,
    color: '#8F939E',
    marginBottom: 4,
  },
  valueText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#494D58',
  },
  boldText: {
    fontWeight: '600',
    fontSize: 14,
  },
  remarks: {
    marginTop: 4,
    fontSize: 13,
    color: '#8F939E',
    marginLeft: 12,
    paddingBottom: 20,
  },
  icon: {
    marginRight: 12,
  },
  innerCard: {
    backgroundColor: '#f4f6fa',
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default AddLogisticsSection;
