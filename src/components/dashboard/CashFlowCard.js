import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const CashflowCard = ({iconName, title, amount}) => {
  // Convert amount to a number safely
  const numericAmount = parseFloat(amount) || 0;

  // Split integer and decimal part
  const [integerPart, decimalPart] = numericAmount.toFixed(2).split('.');

  return (
    <View style={styles.card}>
      {/* Icon Container */}
      <View style={styles.iconContainer}>
        <MaterialIcons name={iconName} size={24} color="#6F7C97" />
      </View>

      {/* Text Container */}
      <View style={styles.textContainer}>
        <Text style={styles.label}>{title}</Text>
        <Text style={styles.amount}>
          <Text style={styles.amountLarge}>₹{integerPart}</Text>
          <Text style={styles.amountSmall}>.{decimalPart}</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // rowContainer: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   paddingHorizontal: 16,
  // },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    flex: 1,
    flexDirection: 'row',
    padding: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0EFF4',
    marginHorizontal: 4, // Add spacing between cards
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F4F5FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  textContainer: {
    flexDirection: 'column',
  },
  label: {
    fontSize: 14,
    color: '#8F939E',
  },
  amount: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  amountLarge: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#494D58',
  },
  amountSmall: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8F939E',
  },
});

export default CashflowCard;
