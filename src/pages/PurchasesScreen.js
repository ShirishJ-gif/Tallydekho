import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Header from '../components/common/Header';
import {useNavigation, useRoute} from '@react-navigation/native';
import Colors from '../utils/Colors';
import Feather from 'react-native-vector-icons/Feather';
import {FinancialMetricsSection} from '../components/financial';
// import FinancialMetricsSection from '../components/financial/FinancialMetricsSection';

const PurchasesScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const data = route.params?.data ? [route.params.data] : [];
  const [selectedPeriod, setSelectedPeriod] = useState('June 25');
  const [selectedStatus, setSelectedStatus] = useState('Status');
  const [activeTab, setActiveTab] = useState('recent');

  // Purchases-specific data for swipable cards
  const purchasesCards = [
    {
      title: 'Today',
      value: '₹92.000',
      iconColor: '#10B981',
      change: '+12%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      title: 'This Week',
      value: '₹245.500',
      iconColor: '#3B82F6',
      change: '+8%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      title: 'This Month',
      value: '₹892.750',
      iconColor: '#8B5CF6',
      change: '+15%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      title: 'Pending',
      value: '₹45.200',
      iconColor: '#F59E0B',
      change: '-3%',
      changeType: 'negative',
      icon: 'clock',
    },
    {
      title: 'Overdue',
      value: '₹18.500',
      iconColor: '#EF4444',
      change: '+5%',
      changeType: 'negative',
      icon: 'alert-circle',
    },
    {
      title: 'Total',
      value: '₹1,201.950',
      iconColor: '#059669',
      change: '+11%',
      changeType: 'positive',
      icon: 'trending-up',
    },
    {
      title: 'Average',
      value: '₹85.850',
      iconColor: '#06B6D4',
      change: '+7%',
      changeType: 'positive',
      icon: 'bar-chart-2',
    },
  ];

  // Mock transaction data
  const recentPurchases = [
    {
      id: 1,
      status: 'Unpaid',
      reference: 'CN-00712',
      vendor: 'ABC Traders',
      date: '11/01/25 | 09:00 AM',
      amount: '₹3,200',
      isPaid: false,
    },
    {
      id: 2,
      status: 'Paid',
      reference: 'INV-30974',
      vendor: 'PQR Exports',
      date: '11/01/25 | 09:00 AM',
      amount: '₹42,500',
      isPaid: true,
    },
    {
      id: 3,
      status: 'Paid',
      reference: 'CN-00712',
      vendor: 'XYZ Retail',
      date: '11/01/25 | 09:00 AM',
      amount: '₹42,500',
      isPaid: true,
    },
  ];

  const topVendors = [
    {
      id: 1,
      vendor: 'ABC Traders',
      totalAmount: '₹125,000',
      transactionCount: 15,
    },
    {
      id: 2,
      vendor: 'PQR Exports',
      totalAmount: '₹89,500',
      transactionCount: 8,
    },
    {
      id: 3,
      vendor: 'XYZ Retail',
      totalAmount: '₹67,200',
      transactionCount: 12,
    },
  ];

  const handleCardPress = card => {
    // Handle card press if needed
    console.log('Card pressed:', card.title);
  };

  const renderTransactionItem = item => (
    <View style={styles.transactionCard}>
      <View style={styles.transactionHeader}>
        <View style={styles.statusContainer}>
          <View
            style={[
              styles.statusDot,
              {backgroundColor: item.isPaid ? '#10B981' : '#EF4444'},
            ]}
          />
          <Text
            style={[
              styles.statusText,
              {color: item.isPaid ? '#10B981' : '#EF4444'},
            ]}>
            {item.status}
          </Text>
          <Text style={styles.referenceText}>{item.reference}</Text>
        </View>
      </View>

      <View style={styles.transactionContent}>
        <View style={styles.transactionLeft}>
          <View style={styles.vendorIcon}>
            <Feather name="check-circle" size={20} color="#10B981" />
          </View>
          <View style={styles.vendorInfo}>
            <Text style={styles.vendorName}>{item.vendor}</Text>
            <Text style={styles.transactionDate}>{item.date}</Text>
          </View>
        </View>
        <View style={styles.transactionRight}>
          <Text style={styles.transactionAmount}>{item.amount}</Text>
        </View>
      </View>
    </View>
  );

  const renderVendorItem = item => (
    <View style={styles.vendorCard}>
      <View style={styles.vendorInfo}>
        <Text style={styles.vendorName}>{item.vendor}</Text>
        <Text style={styles.vendorStats}>
          {item.transactionCount} transactions
        </Text>
      </View>
      <Text style={styles.vendorAmount}>{item.totalAmount}</Text>
    </View>
  );

  return (
    <>
      <Header
        title="Purchases"
        leftIcon="chevron-left"
        rightIconType="Ionicons"
      />

      {/* Top white section with filters and metrics */}
      <View style={styles.topSection}>
        <View style={styles.filterSection}>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setSelectedPeriod('June 25')}>
            <Text style={styles.filterText}>{selectedPeriod}</Text>
            <Feather name="chevron-down" size={16} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setSelectedStatus('Status')}>
            <Text style={styles.filterText}>{selectedStatus}</Text>
            <Feather name="chevron-down" size={16} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Financial Metrics Section with Swipable Cards */}
        <FinancialMetricsSection
          cards={purchasesCards}
          onCardPress={handleCardPress}
        />
      </View>

      {/* Main content section with white background */}
      <View style={styles.mainContentSection}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.scrollContainer}>
          {/* Tab Navigation */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'recent' && styles.activeTab]}
              onPress={() => setActiveTab('recent')}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'recent' && styles.activeTabText,
                ]}>
                Recent
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === 'vendors' && styles.activeTab]}
              onPress={() => setActiveTab('vendors')}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'vendors' && styles.activeTabText,
                ]}>
                Top vendors
              </Text>
            </TouchableOpacity>
          </View>

          {/* Content based on active tab */}
          {activeTab === 'recent' ? (
            <View style={styles.transactionsList}>
              {recentPurchases.map(renderTransactionItem)}
            </View>
          ) : (
            <View style={styles.vendorsList}>
              {topVendors.map(renderVendorItem)}
            </View>
          )}

          {/* View All Button */}
          <TouchableOpacity style={styles.viewAllButton}>
            <Text style={styles.viewAllText}>View All</Text>
            <Feather name="chevron-right" size={20} color="#6B7280" />
          </TouchableOpacity>
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  topSection: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10,
  },
  filterSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    paddingLeft: 0,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  mainContentSection: {
    backgroundColor: '#fff',
    marginHorizontal: 8,
    borderRadius: 20,
    paddingTop: 12,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  scrollContainer: {
    paddingBottom: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 4,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#fff',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#111827',
  },
  transactionsList: {
    gap: 12,
    marginBottom: 12,
  },
  transactionCard: {
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  referenceText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  transactionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  vendorIcon: {
    marginRight: 12,
  },
  vendorInfo: {
    flex: 1,
  },
  vendorName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  vendorsList: {
    gap: 12,
    marginBottom: 12,
  },
  vendorCard: {
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vendorStats: {
    fontSize: 12,
    color: '#6B7280',
  },
  vendorAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F1F1F',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
});

export default PurchasesScreen;
