import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Colors from '../../utils/Colors';

const PaymentCard = ({label, rightComponent}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.iconContainer}>
          <Icon name="users" size={24} color="#A0A0A0" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.amount}>
            ₹130
            <Text style={styles.decimal}>.00</Text>
          </Text>
        </View>
      </View>

      {/* Right Section - Optional */}
      {rightComponent && (
        <View style={styles.rightSection}>{rightComponent}</View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: '#F4F5FA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  textContainer: {
    marginLeft: 10,
  },
  label: {
    fontSize: 12,
    color: '#A0A0A0',
  },
  amount: {
    marginTop: 6,
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
  },
  decimal: {
    fontSize: 16,
    color: Colors.secondaryText,
  },
  rightSection: {
    padding: 8,
    backgroundColor: '#F4F5FA',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
});

export default PaymentCard;
