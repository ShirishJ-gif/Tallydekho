import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {TextSemibold, TextRegular} from '../../utils/CustomText';
import Colors from '../../utils/Colors';
import Header from '../common/Header';
import CustomBottomButton from '../common/BottomButton';

const {width} = Dimensions.get('window');

const GST = () => {
  const navigation = useNavigation();
  const [selectedTab, setSelectedTab] = useState('GSTR-1');

  // Mock data
  const gstSummary = {
    gstCollected: '₹475 K',
    itcBalance: '₹392 K',
    netPayable: '₹83 K',
    unmatchedInvoices: 7,
  };

  const gstTransactions = [
    {
      id: 1,
      transactionId: 'XYD-0909A',
      type: 'Sales',
      companyName: 'Netaji Industries',
      date: '25 July 2025',
      amount: '₹360,000',
      status: 'warning', // red triangle with exclamation
    },
    {
      id: 2,
      transactionId: 'XYD-0908B',
      type: 'Sales',
      companyName: 'ABC Corporation',
      date: '24 July 2025',
      amount: '₹280,000',
      status: 'success', // green checkmark
    },
    {
      id: 3,
      transactionId: 'XYD-0907C',
      type: 'Sales',
      companyName: 'XYZ Limited',
      date: '23 July 2025',
      amount: '₹195,000',
      status: 'success', // green checkmark
    },
  ];

  const tabs = ['GSTR-1', 'GSTR-2A', 'GSTR-9', 'GSTR-4', 'GSTR-3B', 'GSTR-6'];

  const renderGSTSummary = () => (
    <View style={styles.gstSummaryCard}>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>GST Collected</Text>
        <Text style={styles.summaryValue}>{gstSummary.gstCollected}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>ITC Balance</Text>
        <Text style={styles.summaryValue}>{gstSummary.itcBalance}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Net Payable</Text>
        <Text style={styles.summaryValue}>{gstSummary.netPayable}</Text>
      </View>
      <TouchableOpacity style={styles.unmatchedButton}>
        <Text style={styles.unmatchedButtonText}>
          Unmatched {gstSummary.unmatchedInvoices} Invoices
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderGSTLedger = () => (
    <View style={styles.ledgerSection}>
      <TextSemibold style={styles.ledgerTitle}>GST Ledger</TextSemibold>

      {/* Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.selectedTab]}
            onPress={() => setSelectedTab(tab)}>
            <Text
              style={[
                styles.tabText,
                selectedTab === tab && styles.selectedTabText,
              ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Transaction List */}
      <View style={styles.transactionsList}>
        {gstTransactions.map(transaction => (
          <View key={transaction.id} style={styles.transactionItem}>
            <View style={styles.transactionLeft}>
              <View style={styles.statusContainer}>
                {transaction.status === 'warning' ? (
                  <View style={styles.warningIcon}>
                    <Ionicons name="warning" size={16} color="#EF4444" />
                  </View>
                ) : (
                  <View style={styles.successIcon}>
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color="#10B981"
                    />
                  </View>
                )}
              </View>
              <View style={styles.transactionDetails}>
                <View style={styles.transactionHeader}>
                  <Text style={styles.transactionId}>
                    {transaction.transactionId}
                  </Text>
                  <Text style={styles.transactionDot}>•</Text>
                  <Text style={styles.transactionType}>{transaction.type}</Text>
                </View>
                <Text style={styles.companyName}>
                  {transaction.companyName}
                </Text>
                <Text style={styles.transactionDate}>{transaction.date}</Text>
              </View>
            </View>
            <Text style={styles.transactionAmount}>{transaction.amount}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <>
      <Header
        title={'GST'}
        leftIcon={'chevron-left'}
        onLeftPress={() => navigation.goBack()}
        rightIcon={'share'}
        onRightPress={() => {}}
      />
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}>
          {/* Filters */}
          <View style={styles.filtersContainer}>
            <TouchableOpacity style={styles.filterDropdown}>
              <Text style={styles.filterText}>FY 2025-26</Text>
              <Feather name="chevron-down" size={16} color="#6B7280" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterDropdown}>
              <Text style={styles.filterText}>Period</Text>
              <Feather name="chevron-down" size={16} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* GST Summary */}
          {renderGSTSummary()}

          {/* GST Ledger */}
          {renderGSTLedger()}
        </ScrollView>
      </View>
      <CustomBottomButton buttonText="Export" buttonColor="#07624C" />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FA',
  },
  scrollView: {
    flex: 1,
    padding: 12,
  },
  filtersContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  filterDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  filterText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  gstSummaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
  },
  unmatchedButton: {
    backgroundColor: '#07624C',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  unmatchedButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  ledgerSection: {
    borderRadius: 12,
    marginBottom: 24,
  },
  ledgerTitle: {
    fontSize: 14,
    color: '#111111',
    fontWeight: '500',
    marginBottom: 8,
  },
  tabsContainer: {
    marginBottom: 12,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectedTab: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  selectedTabText: {
    color: '#111827',
  },
  transactionsList: {
    gap: 10,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statusContainer: {
    marginRight: 12,
  },
  warningIcon: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    borderWidth: 0,
  },
  successIcon: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    borderWidth: 0,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    justifyContent: 'flex-start',
  },
  transactionId: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
    marginRight: 0,
  },
  transactionDot: {
    fontSize: 14,
    color: '#6B7280',
    marginHorizontal: 4,
  },
  transactionType: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginLeft: 0,
  },
  companyName: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '400',
  },
  transactionAmount: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
  },
});

export default GST;
