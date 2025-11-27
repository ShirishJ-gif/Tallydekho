import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Animated,
} from 'react-native';
import Header from '../common/Header';
import {useRoute, useNavigation} from '@react-navigation/native';
import {PieChart} from 'react-native-svg-charts';
import Colors from '../../utils/Colors';
import LedgerInformationModal from './LedgerInformationModal';
import LedgerTilesList from './LedgerTilesList';
import CustomCalendar from '../common/Calender';
import {CustomBottomButton} from '../common';
import apiService from '../../services/api/apiService';
import {Logger} from '../../services/utils/logger';
import {useAuth} from '../../hooks/useAuth';
import {formatTallyDate, groupVouchersByMonth} from './helper';

const LedgerDetails = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {ledger} = route.params || {};
  const [infoVisible, setInfoVisible] = React.useState(false);
  const [ledgerData, setLedgerData] = useState(null);
  const [loading, setLoading] = useState(false);

  const {selectedGuid, companies, selectedFY} = useAuth();

  const fetchData = async () => {
    const fromDate = formatTallyDate(selectedFY?.yearStart);
    const toDate = formatTallyDate(selectedFY?.yearEnd);

    setLoading(true);
    try {
      const body = {
        companyGuid: selectedGuid,
        ledgerGuid: ledger?.guid,
        fromDate,
        toDate,
      };

      Logger.debug('Fetching ledger details', {
        companyGuid: body.companyGuid,
        ledgerGuid: body.ledgerGuid,
      });

      const response = await apiService.fetchLedgerDetails(body);

      Logger.debug('Ledger details received', {
        ledgerName: response?.data?.ledger?.name,
        vouchersCount: response?.data?.ledger?.vouchers?.length,
      });

      // ✅ Correct Extraction
      const ledgerObj = response?.data?.ledger;

      // Wait 1 second before showing data
      await new Promise(resolve => setTimeout(resolve, 10));

      setLedgerData(ledgerObj);
    } catch (err) {
      Logger.error('Ledger details fetch error', err);
      // Better error handling with new API service
      if (err.isNetworkError) {
        Logger.warn('Network error fetching ledger details');
      } else if (err.isTimeout) {
        Logger.warn('Request timed out');
      }
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const pieData = [
    {
      key: 1,
      value: 33,
      svg: {fill: '#1DB39B'},
      label: 'INR 33K Cr',
    },
    {
      key: 2,
      value: 67,
      svg: {fill: '#F47B6E'},
      label: 'INR 67K Dr',
    },
  ];

  // Show loading state
  if (loading || !ledgerData) {
    return (
      <>
        <Header
          title={ledger?.name || 'Ledger Detail'}
          leftIcon="chevron-left"
          onLeftPress={() => navigation.goBack()}
          onRightPress={() => setInfoVisible(true)}
          rightIcon="info"
          rightIconType="Feather"
        />
      </>
    );
  }

  const grouped = ledgerData?.vouchers
    ? groupVouchersByMonth(ledgerData.vouchers)
    : [];

  return (
    <>
      <Header
        title={ledger?.name || 'Ledger Detail'}
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        onRightPress={() => setInfoVisible(true)}
        rightIcon="info"
        rightIconType="Feather"
      />

      <View style={{flex: 1, backgroundColor: '#F6F8FA'}}>
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 12,
            paddingBottom: 10,
            paddingTop: 8,
          }}
          showsVerticalScrollIndicator={false}>
          <LedgerInformationModal
            visible={infoVisible}
            onClose={() => setInfoVisible(false)}
            data={ledgerData}
          />
          <View style={styles.section}>
            <View style={styles.detailHeaderRow}>
              <Text style={styles.detailTitle}></Text>
              <TouchableOpacity style={styles.filterRow}>
                <CustomCalendar label="Select Date Range" />
              </TouchableOpacity>
            </View>
            <View style={styles.card}>
              <View style={styles.infoRowSingle}>
                <Text style={styles.label}>Group</Text>
                <Text style={styles.value}>{ledgerData?.parent}</Text>
              </View>

              <View style={styles.infoRowSingle}>
                <Text style={styles.label}>Closing Balance</Text>
                <Text style={styles.amount}>
                  ₹ {Number(ledgerData?.closingBalance).toLocaleString('en-IN')}
                </Text>
              </View>

              <PieChart
                style={{height: 120, marginVertical: 10}}
                data={pieData}
                innerRadius={30}
                padAngle={0.05}
              />
              <View style={styles.pieLabelsRow}>
                <View style={styles.pieLabelItem}>
                  <View style={[styles.pieDot, {backgroundColor: '#1DB39B'}]} />
                  <Text style={styles.pieLabelText}>INR 33K Cr</Text>
                </View>
                <View style={styles.pieLabelItem}>
                  <View style={[styles.pieDot, {backgroundColor: '#F47B6E'}]} />
                  <Text style={styles.pieLabelText}>INR 67K Dr</Text>
                </View>
              </View>
            </View>
            <View style={styles.statsCard}>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Opening</Text>
                <Text style={styles.statsValue}>
                  {ledgerData?.openingBalance}
                </Text>
              </View>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Closing</Text>
                <Text style={styles.statsValue}>
                  ₹ {Number(ledgerData?.closingBalance).toLocaleString('en-IN')}
                </Text>
              </View>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Total Credit</Text>
                <Text style={styles.statsValue}>
                  ₹ {Number(ledgerData?.totalCredit).toLocaleString('en-IN')}
                </Text>
              </View>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Total Debit</Text>
                <Text style={styles.statsValue}>
                  ₹ {Number(ledgerData?.totalDebit).toLocaleString('en-IN')}
                </Text>
              </View>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Vouchers</Text>
                <Text style={styles.statsValue}>
                  {ledgerData?.totalVouchers}
                </Text>
              </View>
            </View>

            <LedgerTilesList tilesData={grouped} />
          </View>
        </ScrollView>
      </View>
      <CustomBottomButton buttonText="Share PDF/XLSX" />
    </>
  );
};

const styles = StyleSheet.create({
  section: {
    marginTop: 8,
  },
  detailHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primaryText,
    flex: 1,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterText: {
    marginLeft: 4,
    color: Colors.primaryText,
    fontSize: 14,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoRowSingle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    color: Colors.secondaryText,
    fontSize: 13,
  },
  value: {
    color: Colors.primaryText,
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 2,
  },
  amount: {
    color: Colors.primaryText,
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 2,
  },
  pieLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  pieLabelItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  pieDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 4,
  },
  pieLabelText: {
    fontSize: 13,
    color: Colors.primaryText,
  },
  statsCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statsRowSingle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statsCol: {
    flex: 1,
    alignItems: 'center',
  },
  statsLabel: {
    color: Colors.secondaryText,
    fontSize: 13,
  },
  statsValue: {
    color: Colors.primaryText,
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 2,
  },
});

export default LedgerDetails;
