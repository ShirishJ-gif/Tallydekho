import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Svg, {Circle, G} from 'react-native-svg';

const BalanceIndicator = ({progress, amount, updatedTime}) => {
  const size = 180;
  const strokeWidth = 8;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * progress) / 100;

  return (
    <View style={styles.balanceContainer}>
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${center}, ${center}`}>
          {/* Background Circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#ECEFF7"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress Circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#54C392"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </G>
      </Svg>

      {/* Text inside the Circular Progress */}
      <View style={styles.innerTextContainer}>
        <Text style={styles.balanceLabel}>Net Cash</Text>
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
    top: '33%',
  },
  balanceLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  updatedText: {
    fontSize: 10,
    color: 'gray',
    marginTop: 2,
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
