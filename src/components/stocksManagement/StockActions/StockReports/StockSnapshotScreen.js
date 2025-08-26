import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import Header from '../../../common/Header';

const StockSnapshotScreen = ({navigation}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('Today');
  const [selectedView, setSelectedView] = useState('Average');

  const stockData = [
    {
      id: 1,
      warehouse: 'Jaipur - Main Depot',
      value: '32.10 L',
      percentage: '48%',
    },
    {
      id: 2,
      warehouse: 'Delhi Depot',
      value: '22.30 L',
      percentage: '33%',
    },
    {
      id: 3,
      warehouse: 'Mumbai Satellite',
      value: '11.60 L',
      percentage: '19%',
    },
  ];

  const grandTotal = '66.00 L';

  const renderTableHeader = () => (
    <View style={styles.tableHeader}>
      <View style={[styles.headerCell, styles.serialCell]}>
        <Text style={styles.headerText}>#</Text>
      </View>
      <View style={[styles.headerCell, styles.warehouseCell]}>
        <Text style={styles.headerText}>Warehouse</Text>
      </View>
      <View style={[styles.headerCell, styles.valueCell]}>
        <Text style={styles.headerText}>Value (₹)</Text>
      </View>
      <View style={[styles.headerCell, styles.percentageCell]}>
        <Text style={styles.headerText}>% Portfolio</Text>
      </View>
    </View>
  );

  const renderTableRow = (item, index) => (
    <View key={item.id} style={styles.tableRow}>
      <View style={[styles.cell, styles.serialCell]}>
        <Text style={styles.cellText}>{item.id}</Text>
      </View>
      <View style={[styles.cell, styles.warehouseCell]}>
        <Text style={styles.cellText}>{item.warehouse}</Text>
      </View>
      <View style={[styles.cell, styles.valueCell]}>
        <Text style={[styles.cellText, styles.valueText]}>{item.value}</Text>
      </View>
      <View style={[styles.cell, styles.percentageCell]}>
        <Text style={[styles.cellText, styles.percentageText]}>
          {item.percentage}
        </Text>
      </View>
    </View>
  );

  const renderGrandTotal = () => (
    <View style={styles.grandTotalRow}>
      <View style={[styles.cell, styles.serialCell]}>
        <Text style={styles.grandTotalText}>-</Text>
      </View>
      <View style={[styles.cell, styles.warehouseCell]}>
        <Text style={styles.grandTotalText}>Grand Total</Text>
      </View>
      <View style={[styles.cell, styles.valueCell]}>
        <Text style={[styles.grandTotalText, styles.valueText]}>
          {grandTotal}
        </Text>
      </View>
      <View style={[styles.cell, styles.percentageCell]}>
        <Text style={[styles.grandTotalText, styles.percentageText]}>100%</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <Header
        title="Stock Snapshot"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      {/* Filter Dropdowns */}
      <View style={styles.filterContainer}>
        <TouchableOpacity style={styles.filterDropdown}>
          <Feather name="calendar" size={16} color="#8F939E" />
          <Text style={styles.filterText}>{selectedPeriod}</Text>
          <Feather name="chevron-down" size={16} color="#8F939E" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterDropdown}>
          <Feather name="refresh-cw" size={16} color="#8F939E" />
          <Text style={styles.filterText}>{selectedView}</Text>
          <Feather name="chevron-down" size={16} color="#8F939E" />
        </TouchableOpacity>
      </View>

      {/* Stock Table */}
      <View style={styles.tableWrapper}>
        <View style={styles.tableContainer}>
          {renderTableHeader()}
          <ScrollView
            style={styles.tableScrollView}
            showsVerticalScrollIndicator={false}>
            {stockData.map((item, index) => renderTableRow(item, index))}
          </ScrollView>
          {renderGrandTotal()}
        </View>
      </View>

      {/* Share Button */}
      <View style={styles.shareButtonContainer}>
        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareButtonText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  filterDropdown: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  filterText: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  tableWrapper: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  tableContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  tableScrollView: {
    maxHeight: 300,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F0F2F9',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerCell: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  serialCell: {
    flex: 0.5,
    alignItems: 'flex-start',
  },
  warehouseCell: {
    flex: 5,
    alignItems: 'flex-start',
  },
  valueCell: {
    flex: 2,
    alignItems: 'flex-end',
  },
  percentageCell: {
    flex: 2.5,
    alignItems: 'center',
    borderRightWidth: 0,
  },
  headerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
  },
  cell: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cellText: {
    fontSize: 12,
    color: '#494D58',
  },
  valueText: {
    fontWeight: '400',
  },
  percentageText: {
    fontWeight: '400',
  },
  grandTotalRow: {
    flexDirection: 'row',
    backgroundColor: '#F7F9FC',
  },
  grandTotalText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#111111',
  },
  shareButtonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  shareButton: {
    backgroundColor: '#07624C',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default StockSnapshotScreen;
