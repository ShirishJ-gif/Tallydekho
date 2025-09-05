import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import Header from '../../../common/Header';
import WarehouseAvailabilityModal from './WarehouseAvailabilityModal';
// import WarehouseAvailabilityModal from './WarehouseAvailabilityModal';

const ItemDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {item} = route.params || {};
  const [activeTab, setActiveTab] = useState('All');
  const [warehouseModalVisible, setWarehouseModalVisible] = useState(false);

  // Debug modal state
  console.log('Warehouse modal visible:', warehouseModalVisible);

  // Dummy transaction data
  const transactions = [
    {
      id: '1',
      type: 'Sales Revenue',
      date: 'Jan 20, 2025',
      amount: '₹500,000',
      icon: 'file-text',
    },
    {
      id: '2',
      type: 'Vendor Payments',
      date: 'Jan 18, 2025',
      amount: '₹125,000',
      icon: 'credit-card',
    },
    {
      id: '3',
      type: 'Sales Revenue',
      date: 'Jan 20, 2025',
      amount: '₹500,000',
      icon: 'file-text',
    },
    {
      id: '4',
      type: 'Vendor Payments',
      date: 'Jan 18, 2025',
      amount: '₹125,000',
      icon: 'credit-card',
    },
    {
      id: '5',
      type: 'Marketing Expenses',
      date: 'Jan 10, 2025',
      amount: '₹50.00',
      icon: 'trending-up',
    },
    {
      id: '6',
      type: 'Marketing Expenses',
      date: 'Jan 10, 2025',
      amount: '₹50.00',
      icon: 'trending-up',
    },
  ];

  const renderTransaction = ({item: transaction, index}) => (
    <View
      style={[
        styles.transactionItem,
        index === transactions.length - 1 && styles.lastTransactionItem,
      ]}>
      <View style={styles.transactionLeft}>
        <View style={styles.transactionIcon}>
          <Feather name={transaction.icon} size={16} color="#666" />
        </View>
        <View style={styles.transactionInfo}>
          <Text style={styles.transactionType}>{transaction.type}</Text>
          <Text style={styles.transactionDate}>{transaction.date}</Text>
        </View>
      </View>
      <Text style={styles.transactionAmount}>{transaction.amount}</Text>
    </View>
  );

  const tabs = ['All', 'Sales', 'Purchase'];

  return (
    <>
      <Header
        title={'Item Detail'}
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        {/* Header */}
        {/* <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={24} color="#666" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Item Detail</Text>
        <View style={styles.headerSpacer} />
      </View> */}

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Item Identification Card */}
          <View style={styles.card}>
            <View style={styles.itemHeader}>
              <View style={styles.itemIcon}>
                <Feather name="box" size={20} color="#16C47F" />
              </View>
            </View>

            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item?.name || 'Black JBL'}</Text>
              <Text style={styles.itemId}>
                {item?.productId || 'PRD-1002-ABC'}
              </Text>
            </View>

            {/* Barcode placeholder */}
            <View style={styles.barcodeContainer}>
              <View style={styles.barcode}>
                <Text style={styles.barcodeText}>
                  || || || || || || || || || || || ||
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.warehouseButton}
              onPress={() => {
                console.log('Warehouse button pressed!');
                setWarehouseModalVisible(true);
              }}
              activeOpacity={0.7}>
              <Text style={styles.warehouseButtonText}>
                Warehouse Availability
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <View style={styles.sectionRow}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Total Quantity</Text>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>On-Hand:</Text>
                  <Text style={styles.dataValue}>67</Text>
                </View>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>Available:</Text>
                  <Text style={styles.dataValue}>92</Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}></Text>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>Committed</Text>
                  <Text style={styles.dataValue}>34</Text>
                </View>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>Reserved</Text>
                  <Text style={styles.dataValue}>23</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.sectionRow}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Valuation</Text>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>Total INR</Text>
                  <Text style={styles.dataValue}>₹ 34000.00</Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}></Text>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>Quantity</Text>
                  <Text style={styles.dataValue}>1200</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.sectionRow}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Batches Wise</Text>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>Expiry</Text>
                  <Text style={styles.dataValue}>67</Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}></Text>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>Received qty</Text>
                  <Text style={styles.dataValue}>34</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.sectionRow}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Re-order Level</Text>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}>-</Text>
                  <Text style={styles.dataValue}></Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}></Text>
                <View style={styles.dataRow}>
                  <Text style={styles.dataLabel}></Text>
                  <Text style={styles.dataValue}>-</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Narration Card */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Narration</Text>
            <Text style={styles.narrationText}>
              This is a sample narration text for the item. It can contain
              additional information about the product, its specifications, or
              any other relevant details that need to be displayed to the user.
            </Text>
          </View>

          {/* Recent Transactions Card */}
          <View style={styles.card}>
            <Text style={styles.transactionsTitle}>Recent Transactions</Text>

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
              {tabs.map(tab => (
                <TouchableOpacity
                  key={tab}
                  style={[styles.tab, activeTab === tab && styles.activeTab]}
                  onPress={() => setActiveTab(tab)}>
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === tab && styles.activeTabText,
                    ]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Transactions List */}
            <FlatList
              data={transactions}
              removeClippedSubviews={false}
              renderItem={renderTransaction}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.transactionsListContainer}
            />
          </View>
        </ScrollView>
      </View>

      {/* Warehouse Availability Modal */}
      <WarehouseAvailabilityModal
        visible={warehouseModalVisible}
        onClose={() => setWarehouseModalVisible(false)}
        productName={item?.name || 'Black JBL'}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 12,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  itemHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#16C47F',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  itemInfo: {
    alignItems: 'center',
    marginBottom: 12,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  itemId: {
    fontSize: 14,
    color: '#666',
  },
  barcodeContainer: {
    marginBottom: 12,
  },
  barcode: {
    backgroundColor: '#F8F8F8',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  barcodeText: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  warehouseButton: {
    backgroundColor: '#07624C',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  warehouseButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  section: {
    flex: 0.48,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  dataLabel: {
    fontSize: 14,
    color: '#666',
  },
  dataValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },

  narrationText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    lineHeight: 20,
  },

  transactionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#FFF',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#333',
    fontWeight: '600',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  lastTransactionItem: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  transactionsListContainer: {},
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionType: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: '#666',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
});

export default ItemDetailScreen;
