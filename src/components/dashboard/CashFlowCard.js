import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Colors from '../../utils/Colors';

const CashflowCard = ({iconName, title, amount, color}) => {
  // Convert amount to a number safely
  const numericAmount = parseFloat(amount) || 0;

  // Split integer and decimal part
  const [integerPart, decimalPart] = numericAmount.toFixed(2).split('.');

  return (
    <View style={styles.card}>
      {/* Icon Container */}
      <View style={styles.iconContainer}>
        <MaterialIcons name={iconName} size={26} color={color} />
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
    backgroundColor: Colors.white,
    borderRadius: 12,
    flex: 1,
    flexDirection: 'row',
    padding: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    marginHorizontal: 4, // Add spacing between cards
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  textContainer: {
    flexDirection: 'column',
    flex: 1, // take remaining space after the icon
    minWidth: 0, // helps with truncation/shrink
  },

  label: {
    fontSize: 14,
    color: Colors.secondaryText,
  },
  amount: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap', // allow wrapping if space is tight
    maxWidth: '100%', // make sure it doesn’t exceed the card width
  },

  amountLarge: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
    flexShrink: 1, // allow shrinking
  },

  amountSmall: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.secondaryText,
    flexShrink: 1, // allow shrinking
  },
});

export default CashflowCard;
