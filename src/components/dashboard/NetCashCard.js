import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import BalanceIndicator from './CircularProgress';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import {Icons} from '../../utils/Icons';

const NetCashCard = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Icons.CashFlow height={28} width={28} />
        </View>
        <Text style={styles.headerText}>Cashflow</Text>
      </View>

      <View style={styles.balanceContainer}>
        <BalanceIndicator
          progress={77}
          amount="20,830"
          updatedTime="5 minutes"
        />
      </View>

      {/* Balance Indicator Grid */}
      <View style={styles.balanceGrid}>
        {/* Top Row */}
        <View style={styles.gridRow}>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>Gross Cash</Text>
            <Text style={styles.metricValue}>₹606.21</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>Net Realisable Balance</Text>
            <Text style={styles.metricValue}>₹20.021</Text>
          </View>
        </View>

        {/* Bottom Row */}
        <View style={styles.gridRow}>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>Gross Profit</Text>
            <Text style={styles.metricValue}>₹470.999</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>Net Profit</Text>
            <Text style={styles.metricValue}>₹130.999</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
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
    borderColor: Colors.border,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balanceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  // New styles for balance indicator grid
  balanceGrid: {
    marginTop: 16,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
});

export default NetCashCard;
