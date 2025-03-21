import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {RadioButton} from 'react-native-paper';
import CustomSwitch from '../common/CustomSwitch';

const TaxesAndDiscounts = () => {
  const [entryMode, setEntryMode] = useState('Percentages');
  const unitPrice = 5000;

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>
        Taxes and Discounts <Text style={styles.asterisk}>*</Text>
        <Text style={styles.optionalText}> optional</Text>
      </Text>

      <Text style={styles.subTitle}>Tax</Text>
      {['GST', 'CGST', 'SGST'].map((tax, index) => (
        <View key={index} style={styles.taxContainer}>
          {/* Tax Name with Vertical Line */}
          <View style={styles.taxLabelContainer}>
            <Text style={styles.taxText}>{tax}</Text>
          </View>

          {/* Tax Amount */}
          <Text style={styles.taxValue}>₹{unitPrice.toLocaleString()}</Text>
        </View>
      ))}
      <View style={styles.switchRow}>
        {/* <Switch
            value={taxOnLogistics}
            onValueChange={value => setTaxOnLogistics(value)}
          /> */}

        <CustomSwitch></CustomSwitch>
        <Text style={styles.taxonlogistics}>
          Separate Tax Calculation For Logistics
        </Text>
      </View>

      <Text style={styles.subTitle}>Discounts</Text>
      <View style={styles.radioGroup}>
        {['Percentages', 'Flat discounts'].map(mode => (
          <TouchableOpacity
            key={mode}
            style={[
              styles.radioButtonContainer,
              entryMode === mode && styles.selectedMode,
            ]}
            onPress={() => setEntryMode(mode)}>
            <RadioButton
              value={mode}
              color="#16C47F"
              status={entryMode === mode ? 'checked' : 'unchecked'}
              onPress={() => setEntryMode(mode)}
            />
            <Text style={styles.radioButtonText}>{mode}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#494D58',
  },
  optionalText: {
    color: 'red',
  },
  subTitle: {
    fontSize: 14,
    marginBottom: 5,
    marginTop: 10,
    color: '#8F939E',
  },
  optionalText: {
    color: 'gray',
    fontSize: 12,
  },
  asterisk: {
    color: 'red',
    fontSize: 16,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  taxonlogistics: {
    marginLeft: 10,
    fontSize: 12,
    color: '#8F939E',
  },
  taxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  taxLabelContainer: {
    width: '20%',
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#F0EFF4',
  },
  taxText: {
    color: '#16C47F',
    fontWeight: 'bold',
    paddingRight: 10,
  },
  taxValue: {
    fontSize: 14,
    fontWeight: '600',
    paddingLeft: 10,
    color: '#8F939E',
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    width: '48%',
    borderColor: '#F0EFF4',
    backgroundColor: '#fff',
  },
  selectedMode: {
    borderColor: '#F0EFF4',
    backgroundColor: '#fff',
  },
  radioButtonText: {
    fontSize: 14,
    marginLeft: 5,
  },
});

export default TaxesAndDiscounts;
