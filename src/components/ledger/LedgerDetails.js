import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import Header from '../common/Header';
import {useRoute, useNavigation} from '@react-navigation/native';
import {PieChart} from 'react-native-svg-charts';
import Colors from '../../utils/Colors';
import LedgerInformationModal from './LedgerInformationModal';
import LedgerTilesList from './LedgerTilesList';
import CustomCalendar from '../common/Calender';
import { CustomBottomButton } from '../common';

const LedgerDetails = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {name, type, amount} = route.params || {};
  const [infoVisible, setInfoVisible] = React.useState(false);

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

  return (
    <>
      <Header
        title={name || 'Ledger Detail'}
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
          />
          <View style={styles.section}>
            <View style={styles.detailHeaderRow}>
              <Text style={styles.detailTitle}>Detail</Text>
              <TouchableOpacity style={styles.filterRow}>
                <CustomCalendar label="Select Date Range" />
                {/* <MaterialIcons
                  name="filter-list"
                  size={20}
                  color={Colors.primaryText}
                />
                <Text style={styles.filterText}>Filter</Text> */}
              </TouchableOpacity>
            </View>
            <View style={styles.card}>
              <View style={styles.infoRowSingle}>
                <Text style={styles.label}>Group</Text>
                <Text style={styles.value}>{type}</Text>
              </View>
              <View style={styles.infoRowSingle}>
                <Text style={styles.label}>Closing Balance</Text>
                <Text style={styles.amount}>{amount}</Text>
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
                <Text style={styles.statsValue}>50.4K</Text>
              </View>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Closing</Text>
                <Text style={styles.statsValue}>80.0k</Text>
              </View>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Total Credit</Text>
                <Text style={styles.statsValue}>87.7K</Text>
              </View>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Total Debit</Text>
                <Text style={styles.statsValue}>17.9K Dr</Text>
              </View>
              <View style={styles.statsRowSingle}>
                <Text style={styles.statsLabel}>Vouchers</Text>
                <Text style={styles.statsValue}>6</Text>
              </View>
            </View>
            <LedgerTilesList />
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
