import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {TextSemibold} from '../../../../utils/CustomText';
import Colors from '../../../../utils/Colors';
import Header from '../../../common/Header';

const Financial = () => {
  const navigation = useNavigation();
  const [expandedSections, setExpandedSections] = useState({
    profitLoss: true,
    balanceSheet: true,
    trialBalance: true,
  });

  const [selectedTab, setSelectedTab] = useState('Liability');

  const toggleSection = section => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Style combinations for cleaner code
  const getLiabilityHeaderStyle = column => [
    styles.tableHeaderText,
    styles.liabilitiesTableCell,
    styles[column],
  ];

  const getLiabilityCellStyle = column => [
    styles.tableCell,
    styles.liabilitiesTableCell,
    styles[column],
  ];

  const getAssetsCellStyle = () => [styles.tableCell, styles.assetsTableCell];

  const getAssetsHeaderStyle = () => [
    styles.tableHeaderText,
    styles.assetsTableCell,
  ];

  const renderProfitLossSection = () => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => toggleSection('profitLoss')}>
        <TextSemibold style={styles.sectionTitle}>Profit & Loss</TextSemibold>
        <Ionicons
          name={expandedSections.profitLoss ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#6B7280"
        />
      </TouchableOpacity>

      {expandedSections.profitLoss && (
        <View style={styles.gridContainer}>
          {/* Opening Stock and Closing Stock in same box */}
          <View style={styles.combinedGridItem}>
            <View style={styles.combinedItemRow}>
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Opening Stock</Text>
                <Text style={styles.gridValue}>₹150,000</Text>
              </View>
              <View style={styles.verticalSeparator} />
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Closing Stock</Text>
                <Text style={styles.gridValue}>₹7.4M</Text>
              </View>
            </View>
          </View>

          {/* Purchase and Sales */}
          <View style={styles.combinedGridItem}>
            <View style={styles.combinedItemRow}>
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Purchase</Text>
                <Text style={styles.gridValue}>₹150,000</Text>
              </View>
              <View style={styles.verticalSeparator} />
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Sales</Text>
                <Text style={styles.gridValue}>₹7.4M</Text>
              </View>
            </View>
          </View>

          {/* Direct Expense and Indirect Expense */}
          <View style={styles.combinedGridItem}>
            <View style={styles.combinedItemRow}>
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Direct Expense</Text>
                <Text style={styles.gridValue}>₹150,000</Text>
              </View>
              <View style={styles.verticalSeparator} />
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Indirect Expense</Text>
                <Text style={styles.gridValue}>₹7.4M</Text>
              </View>
            </View>
          </View>

          {/* Indirect Income and Direct Income */}
          <View style={styles.combinedGridItem}>
            <View style={styles.combinedItemRow}>
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Indirect Income</Text>
                <Text style={styles.gridValue}>₹150,000</Text>
              </View>
              <View style={styles.verticalSeparator} />
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Direct Income</Text>
                <Text style={styles.gridValue}>₹7.4M</Text>
              </View>
            </View>
          </View>

          {/* Gross Profit and Gross Loss */}
          <View style={styles.combinedGridItem}>
            <View style={styles.combinedItemRow}>
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Gross Profit</Text>
                <Text style={styles.gridValue}>₹150,000</Text>
              </View>
              <View style={styles.verticalSeparator} />
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Gross Loss</Text>
                <Text style={styles.gridValue}>₹7.4M</Text>
              </View>
            </View>
          </View>

          {/* Net Profit and Net Loss */}
          <View style={styles.combinedGridItem}>
            <View style={styles.combinedItemRow}>
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Net Profit</Text>
                <Text style={styles.gridValue}>₹150,000</Text>
              </View>
              <View style={styles.verticalSeparator} />
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Net Loss</Text>
                <Text style={styles.gridValue}>₹7.4M</Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );

  const renderBalanceSheetSection = () => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => toggleSection('balanceSheet')}>
        <TextSemibold style={styles.sectionTitle}>Balance Sheet</TextSemibold>
        <Ionicons
          name={expandedSections.balanceSheet ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#6B7280"
        />
      </TouchableOpacity>

      {expandedSections.balanceSheet && (
        <View>
          {/* Tabs */}
          <View style={styles.tabsContainer}>
            <TouchableOpacity
              style={[
                styles.tab,
                selectedTab === 'Liability' && styles.selectedTab,
              ]}
              onPress={() => setSelectedTab('Liability')}>
              <Text
                style={[
                  styles.tabText,
                  selectedTab === 'Liability' && styles.selectedTabText,
                ]}>
                Liability
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tab,
                selectedTab === 'Assets' && styles.selectedTab,
              ]}
              onPress={() => setSelectedTab('Assets')}>
              <Text
                style={[
                  styles.tabText,
                  selectedTab === 'Assets' && styles.selectedTabText,
                ]}>
                Assets
              </Text>
            </TouchableOpacity>
          </View>

          {/* Liability Table */}
          {selectedTab === 'Liability' && (
            <View style={styles.tableContainer}>
              <View style={styles.tableHeader}>
                <Text style={getLiabilityHeaderStyle('liabilityColumn')}>
                  Liability
                </Text>
                <Text style={getLiabilityHeaderStyle('openingBalanceColumn')}>
                  Opening Balance
                </Text>
                <Text style={getLiabilityHeaderStyle('currentPeriodColumn')}>
                  Current Period
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={getLiabilityCellStyle('liabilityColumn')}>
                  Capital Account
                </Text>
                <Text style={getLiabilityCellStyle('openingBalanceColumn')}>
                  ₹500,000
                </Text>
                <Text style={getLiabilityCellStyle('currentPeriodColumn')}>
                  ₹520,000
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={getLiabilityCellStyle('liabilityColumn')}>
                  Current Liability
                </Text>
                <Text style={getLiabilityCellStyle('openingBalanceColumn')}>
                  ₹120,000
                </Text>
                <Text style={getLiabilityCellStyle('currentPeriodColumn')}>
                  ₹100,000
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={getLiabilityCellStyle('liabilityColumn')}>
                  Loan Liabilities
                </Text>
                <Text style={getLiabilityCellStyle('openingBalanceColumn')}>
                  ₹300,000
                </Text>
                <Text style={getLiabilityCellStyle('currentPeriodColumn')}>
                  ₹280,000
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={getLiabilityCellStyle('liabilityColumn')}>
                  Miscellaneous
                </Text>
                <Text style={getLiabilityCellStyle('openingBalanceColumn')}>
                  ₹25,000
                </Text>
                <Text style={getLiabilityCellStyle('currentPeriodColumn')}>
                  ₹30,000
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={getLiabilityCellStyle('liabilityColumn')}>
                  Profit & Loss
                </Text>
                <Text style={getLiabilityCellStyle('openingBalanceColumn')}>
                  ₹0
                </Text>
                <Text style={getLiabilityCellStyle('currentPeriodColumn')}>
                  ₹40,000
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={getLiabilityCellStyle('liabilityColumn')}>
                  Total Liabilities
                </Text>
                <Text
                  style={getLiabilityCellStyle('openingBalanceColumn')}></Text>
                <Text
                  style={[
                    getLiabilityCellStyle('currentPeriodColumn'),
                    styles.totalCell,
                  ]}>
                  ₹970,000
                </Text>
              </View>
            </View>
          )}

          {/* Assets Table */}
          {selectedTab === 'Assets' && (
            <View style={styles.tableContainer}>
              <View style={[styles.tableHeader, styles.assetsTableHeader]}>
                <Text style={getAssetsHeaderStyle()}>Asset</Text>
                <Text style={getAssetsHeaderStyle()}>Amount (INR)</Text>
              </View>

              <View style={[styles.tableRow, styles.assetsTableRow]}>
                <Text style={getAssetsCellStyle()}>Fixed Asset</Text>
                <Text style={getAssetsCellStyle()}>₹600,000</Text>
              </View>
              <View style={[styles.tableRow, styles.assetsTableRow]}>
                <Text style={getAssetsCellStyle()}>Current Assets</Text>
                <Text style={getAssetsCellStyle()}>₹250,000</Text>
              </View>
              <View style={[styles.tableRow, styles.assetsTableRow]}>
                <Text style={getAssetsCellStyle()}>Investments</Text>
                <Text style={getAssetsCellStyle()}>₹50,000</Text>
              </View>
              <View style={[styles.tableRow, styles.assetsTableRow]}>
                <Text style={getAssetsCellStyle()}>
                  Difference in Opening Balance
                </Text>
                <Text style={getAssetsCellStyle()}>₹70,000</Text>
              </View>
              <View style={[styles.tableRow, styles.assetsTableRow]}>
                <Text style={getAssetsCellStyle()}>Total Assets</Text>
                <Text style={[getAssetsCellStyle(), styles.totalCell]}>
                  ₹970,000
                </Text>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );

  const renderTrialBalanceSection = () => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => toggleSection('trialBalance')}>
        <TextSemibold style={styles.sectionTitle}>Trial Balance</TextSemibold>
        <Ionicons
          name={expandedSections.trialBalance ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#6B7280"
        />
      </TouchableOpacity>

      {expandedSections.trialBalance && (
        <View style={styles.gridContainer}>
          {/* Current Assets and Miscellaneous Expenses */}
          <View style={styles.combinedGridItem}>
            <View style={styles.combinedItemRow}>
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Current Assets</Text>
                <Text style={styles.gridValue}>₹250,000</Text>
              </View>
              <View style={styles.verticalSeparator} />
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Miscellaneous Expenses</Text>
                <Text style={styles.gridValue}>₹15,000</Text>
              </View>
            </View>
          </View>

          {/* Sales Account and Purchase Accounts */}
          <View style={styles.combinedGridItem}>
            <View style={styles.combinedItemRow}>
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Sales Account</Text>
                <Text style={styles.gridValue}>₹480,000</Text>
              </View>
              <View style={styles.verticalSeparator} />
              <View style={styles.combinedItemColumn}>
                <Text style={styles.gridLabel}>Purchase Accounts</Text>
                <Text style={styles.gridValue}>₹320,000</Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );

  return (
    <>
      <Header
        title={'Financial'}
        leftIcon={'chevron-left'}
        onLeftPress={() => navigation.goBack()}
        rightIcon={'share'}
        onRightPress={() => {}}
      />
      <View style={styles.container}>
        {/* <StatusBar barStyle="dark-content" backgroundColor={Colors.white} /> */}
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Financial Overview */}
          <View style={styles.contentCard}>
            {renderProfitLossSection()}
            {renderBalanceSheetSection()}
            {renderTrialBalanceSection()}
          </View>
        </ScrollView>
      </View>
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
    paddingBottom: 40,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  contentCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  section: {
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
  },
  gridContainer: {
    gap: 12,
  },
  gridLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 4,
  },
  gridValue: {
    fontSize: 16,
    color: '#494D58',
    fontWeight: '500',
  },
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  selectedTab: {
    backgroundColor: Colors.white,
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  selectedTabText: {
    color: '#111827',
  },
  tableContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    justifyContent: 'space-around',
  },
  tableHeaderText: {
    flex: 1,
    fontSize: 12,
    color: '#667085',
    fontWeight: '400',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    justifyContent: 'space-around',
  },
  tableCell: {
    flex: 1,
    fontSize: 12,
    color: '#667085',
    fontWeight: '400',
  },
  totalCell: {
    fontWeight: '700',
  },
  combinedGridItem: {
    backgroundColor: Colors.white,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  combinedItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  combinedItemColumn: {
    flex: 1,
    alignItems: 'center',
  },
  verticalSeparator: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.border,
  },
  assetsTableHeader: {
    justifyContent: 'space-between',
  },
  assetsTableRow: {
    justifyContent: 'space-between',
  },
  assetsTableCell: {
    flex: 0,
  },
  liabilitiesTableCell: {
    flex: 0,
  },
  liabilityColumn: {
    flex: 1, // Takes more space for longer text
  },
  openingBalanceColumn: {
    flex: 1, // Takes less space
  },
  currentPeriodColumn: {
    flex: 0, // Takes less space
  },
});

export default Financial;
