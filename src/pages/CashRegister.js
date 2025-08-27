import React, {useState} from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../utils/Colors';
import Header from '../components/common/Header';
import CustomBottomButton from '../components/common/BottomButton';

const CashRegister = () => {
  const navigation = useNavigation();
  const [selectedPeriod, setSelectedPeriod] = useState('Period');
  const [selectedType, setSelectedType] = useState('Type');
  const [searchQuery, setSearchQuery] = useState('');

  // Transaction data
  const transactions = [
    {
      id: 'DEP-114',
      type: 'payment',
      description: 'Payment to SBI',
      date: '10 Jul',
      amount: 15000,
      bank: 'SBI',
    },
    {
      id: 'DEP-113',
      type: 'payment',
      description: 'Deposit to ICICI Bank',
      date: '10 Jul',
      amount: 15000,
      bank: 'ICICI',
    },
    {
      id: 'DEP-112',
      type: 'payment',
      description: 'Transfer to Axis Bank',
      date: '10 Jul',
      amount: 15000,
      bank: 'Axis',
    },
    {
      id: 'DEP-111',
      type: 'receipt',
      description: 'Cash Receipt',
      date: '9 Jul',
      amount: 25000,
      bank: 'Cash',
    },
    {
      id: 'DEP-110',
      type: 'payment',
      description: 'Bank Transfer',
      date: '9 Jul',
      amount: 18000,
      bank: 'HDFC',
    },
  ];

  return (
    <>
      <View style={styles.container}>
        <Header title={'Cash Register'} leftIcon={'chevron-left'} />

        {/* Filter and Search Bar */}
        <View style={styles.filterSection}>
          <View style={styles.filterRow}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                selectedPeriod === 'Period' && styles.activeFilterButton,
              ]}
              onPress={() => setSelectedPeriod('Period')}>
              <Text
                style={[
                  styles.filterText,
                  selectedPeriod === 'Period' && styles.activeFilterText,
                ]}>
                Period
              </Text>
              <Feather name="chevron-down" size={16} color={'#6B7280'} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                selectedType === 'Type' && styles.activeFilterButton,
              ]}
              onPress={() => setSelectedType('Type')}>
              <Text
                style={[
                  styles.filterText,
                  selectedType === 'Type' && styles.activeFilterText,
                ]}>
                Type
              </Text>
              <Feather name="chevron-down" size={16} color={'#6B7280'} />
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Feather name="search" size={20} color="#9CA3AF" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Inflow/Outflow Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryLeft}>
            <Text style={styles.summaryLabel}>Inflow</Text>
            <Text style={styles.inflowAmount}>+₹1,274,560</Text>
          </View>
          <View style={styles.summaryRight}>
            <Text style={styles.summaryLabel}>Outflow</Text>
            <Text style={styles.outflowAmount}>-₹138,240</Text>
          </View>
        </View>

        {/* List Transactions Header */}
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>List Transactions</Text>
        </View>
      </View>
      <CustomBottomButton buttonText="Share" />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  filterSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeFilterButton: {
    backgroundColor: '#F6F8FA',
    borderColor: Colors.border,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeFilterText: {
    color: '#6F7C97',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 12,
    borderRadius: 16,
    paddingVertical: 12,
  },
  summaryLeft: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    paddingRight: 12,
  },
  summaryRight: {
    flex: 1,
    alignItems: 'center',
    paddingLeft: 12,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 4,
  },
  inflowAmount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#494D58',
  },
  outflowAmount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#494D58',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 8,
    borderRadius: 12,
  },

  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
});

export default CashRegister;
