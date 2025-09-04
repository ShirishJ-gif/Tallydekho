import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {PieChart} from 'react-native-svg-charts';
import {Circle, G, Text as SvgText} from 'react-native-svg';
import Header from '../../../common/Header';
import CustomBottomButton from '../../../common/BottomButton';
import ValuationSummaryFilterModal from './ValuationSummaryFilterModal';

const warehouses = [
  {
    id: '1',
    name: 'Echo Depot',
    location: 'New Delhi, India',
    value: '₹66 L',
    skus: 1260,
    ratio: '58%',
    color: '#13A76D',
    percentage: 40,
  },
  {
    id: '2',
    name: 'Sierra Storage',
    location: 'New Delhi, India',
    value: '₹66 L',
    skus: 1260,
    ratio: '58%',
    color: '#3BC9DB',
    percentage: 30,
  },
  {
    id: '3',
    name: 'Delta Hub',
    location: 'New Delhi, India',
    value: '₹66 L',
    skus: 1260,
    ratio: '58%',
    color: '#5F3DC4',
    percentage: 20,
  },
  {
    id: '4',
    name: 'Zulu Center',
    location: 'New Delhi, India',
    value: '₹66 L',
    skus: 1260,
    ratio: '58%',
    color: '#FF6B6B',
    percentage: 10,
  },
];

const Labels = () => (
  <G>
    <SvgText
      x="90"
      y="90"
      textAnchor="middle"
      alignmentBaseline="middle"
      fontSize="12"
      fill="#6b7280"></SvgText>
  </G>
);

const ValuationSummary = () => {
  // Filter state
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState({
    startDate: '01/02/2025',
    endDate: '01/02/2025',
  });
  const [selectedWarehouses, setSelectedWarehouses] = useState(['1', '2']); // Default selected
  const [selectedCosting, setSelectedCosting] = useState('fifo');

  const handleFilterPress = useCallback(() => {
    setShowFilterModal(true);
  }, []);

  const handleFilterClose = useCallback(() => {
    setShowFilterModal(false);
  }, []);

  const handleFilterSave = useCallback(filterData => {
    console.log('Filter applied:', filterData);
    // Here you would apply the filters to your data
    setSelectedDateRange(filterData.dateRange);
    setSelectedWarehouses(filterData.warehouses);
    setSelectedCosting(filterData.costing);
  }, []);

  return (
    <>
      <Header
        title={'Valuation Summary'}
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
        onRightPress={handleFilterPress}
      />
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {/* Placeholder for Pie Chart */}
        <View style={styles.chartContainer}>
          <View style={{alignItems: 'center', marginBottom: 16}}>
            <PieChart
              style={{height: 180, width: 180}}
              outerRadius={'95%'}
              innerRadius={'70%'}
              data={warehouses.map((item, index) => ({
                key: index,
                value: item.percentage,
                svg: {fill: item.color},
              }))}>
              {/* Center text */}
              <Labels />
            </PieChart>
          </View>

          {warehouses.map(item => (
            <View key={item.id} style={styles.legendRow}>
              <View style={[styles.colorDot, {backgroundColor: item.color}]} />
              <Text style={styles.legendText}>{item.name}</Text>
              <Text style={styles.legendValue}>₹670,000</Text>
            </View>
          ))}
        </View>

        {/* Cards List */}
        <FlatList
          data={warehouses}
          keyExtractor={item => item.id}
          contentContainerStyle={{paddingBottom: 10}}
          scrollEnabled={false}
          removeClippedSubviews={false}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.headerRow}>
                <View
                  style={[styles.iconContainer, {backgroundColor: item.color}]}>
                  <Icon name="warehouse" size={20} color="white" />
                </View>
                <View>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text style={styles.cardSubtitle}>{item.location}</Text>
                </View>
                <Text style={styles.value}>{item.value}</Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.metaText}>SKUs</Text>
                <Text style={styles.metaText}>{item.skus}</Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.metaText}>Ratio</Text>
                <Text style={styles.metaText}>{item.ratio}</Text>
              </View>
            </View>
          )}
        />
      </ScrollView>
      <CustomBottomButton buttonText="Share" />

      {/* Filter Modal */}
      <ValuationSummaryFilterModal
        visible={showFilterModal}
        onClose={handleFilterClose}
        onSave={handleFilterSave}
        selectedDateRange={selectedDateRange}
        setSelectedDateRange={setSelectedDateRange}
        selectedWarehouses={selectedWarehouses}
        setSelectedWarehouses={setSelectedWarehouses}
        selectedCosting={selectedCosting}
        setSelectedCosting={setSelectedCosting}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#F6F8FA',
    flex: 1,
  },
  chartContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  chartTitle: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  legendText: {
    flex: 1,
    fontSize: 14,
    color: '#212529',
  },
  legendValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#6C757D',
  },
  value: {
    marginLeft: 'auto',
    fontSize: 16,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#495057',
  },
});

export default ValuationSummary;
