import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {AnimatedCircularProgress} from 'react-native-circular-progress';

const BalanceIndicator = ({progress, amount, updatedTime}) => {
  return (
    <View style={styles.balanceContainer}>
      {/* Circular Progress Bar */}
      <AnimatedCircularProgress
        size={180}
        width={8}
        fill={progress} // Dynamic progress value (0 to 100)
        tintColor="#54C392"
        backgroundColor="#ECEFF7"
        rotation={0}
      />

      {/* Text inside the Circular Progress */}
      <View style={styles.innerTextContainer}>
        <Text style={styles.balanceLabel}>Net Realizable Balance</Text>
        <Text style={styles.balanceAmount}>₹{amount}</Text>
        <Text style={styles.updatedText}>Updated {updatedTime} ago</Text>
      </View>

      {/* Income and Outcome Indicator */}
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendLine, {backgroundColor: '#ECEFF7'}]} />
          <Text style={styles.legendText}>Outcome</Text>
        </View>
        <View style={{paddingHorizontal: 5}}></View>
        <View style={styles.legendItem}>
          <View style={[styles.legendLine, {backgroundColor: '#54C392'}]} />
          <Text style={styles.legendText}>Income</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  balanceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  innerTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: '33%', // Adjusted to shift content slightly upward within the circle
  },
  balanceLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 4, // Slightly reducing the gap to the amount
  },
  balanceAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  updatedText: {
    fontSize: 10,
    color: 'gray',
    marginTop: 2, // Reduced spacing to keep it compact
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendLine: {
    width: 25,
    height: 6,
    borderRadius: 5,
    marginRight: 5,
  },
  legendText: {
    fontSize: 12,
    color: '#8F939E',
  },
});

export default BalanceIndicator;
