import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import CustomSwitch from '../common/CustomSwitch';
import AmountInputWithCurrency from '../notes/AmountWithCurrency';
import CustomCalendar from '../../pages/Calender';

const LogisticsCard = ({
  showDeliveryDate = true,
  showRefNumber = true,
  showHeader = true,
  labelDate = 'Expected Delivery Date',
}) => {
  return (
    <View style={styles.container}>
      {showHeader && <Text style={styles.header}>Logistics</Text>}

      {/* Logistics Shipping Cost */}
      <AmountInputWithCurrency label={'Logistics/Shipping Costs'} />

      {/* Toggle for Tax on Logistics */}
      <View style={styles.toggleRow}>
        <CustomSwitch />
        <Text style={styles.toggleLabel}>Tax on Logistics</Text>
      </View>

      {/* Expected Delivery Date */}
      {showDeliveryDate && (
        <>
          <Text style={styles.label}>{labelDate}</Text>
          <View style={styles.dateBox}>
            <CustomCalendar
              width="100%"
              label="Date"
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            />
          </View>
        </>
      )}

      {/* Ref Number */}
      {showRefNumber && (
        <>
          <Text style={[styles.label , {marginTop:8}]}>Ref. Number</Text>
          <TextInput
            style={styles.refInput}
            placeholder="INV-20250204-4136"
            placeholderTextColor={'#8F939E'}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    backgroundColor: '#fff',
    padding: 12,
    marginTop: 10,
  },
  header: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#494D58',
  },
  label: {
    fontSize: 13,
    color: '#8F939E',
    marginBottom: 6,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 10,
  },
  toggleLabel: {
    fontSize: 12,
    marginLeft: 10,
    color: '#8F939E',
  },
  datePickerBox: {
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  dateText: {
    fontSize: 13,
    color: '#1F1F1F',
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#6F7C97',
  },
  refInput: {
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#8F939E',
  },
  dateBox: {
    borderWidth: 1,
    borderColor: '#f0eff4',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical:4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default LogisticsCard;
