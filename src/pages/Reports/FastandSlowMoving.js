import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {BarChart, Grid, YAxis, XAxis} from 'react-native-svg-charts';
import SegmentedControl from '@react-native-segmented-control/segmented-control';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const FastSlowAnalysis = () => {
  const [selectedSegment, setSelectedSegment] = useState('Fast');
  const [sortBy, setSortBy] = useState('turnover');
  const [searchQuery, setSearchQuery] = useState('');

  // Dynamic sample data - in real app this would come from props/API
  const inventoryData = [
    {
      id: 1,
      name: 'Black JBL Speaker',
      sku: 'PRD-1002-ABC',
      unitsSold: 3643,
      avgDaysToSell: 12,
      currentStock: 846,
      turnoverRatio: 4.3,
      category: 'Electronics',
      price: 299.99,
    },
    {
      id: 2,
      name: 'White Airpods Pro',
      sku: 'PRD-2001-XYZ',
      unitsSold: 2890,
      avgDaysToSell: 8,
      currentStock: 234,
      turnoverRatio: 12.3,
      category: 'Electronics',
      price: 249.99,
    },
    {
      id: 3,
      name: 'Gaming Mouse',
      sku: 'PRD-3045-DEF',
      unitsSold: 1567,
      avgDaysToSell: 25,
      currentStock: 445,
      turnoverRatio: 3.5,
      category: 'Electronics',
      price: 89.99,
    },
    {
      id: 4,
      name: 'Bluetooth Keyboard',
      sku: 'PRD-4012-GHI',
      unitsSold: 890,
      avgDaysToSell: 45,
      currentStock: 123,
      turnoverRatio: 7.2,
      category: 'Electronics',
      price: 129.99,
    },
    {
      id: 5,
      name: 'USB Cable Pack',
      sku: 'PRD-5078-JKL',
      unitsSold: 4521,
      avgDaysToSell: 6,
      currentStock: 1200,
      turnoverRatio: 3.8,
      category: 'Accessories',
      price: 19.99,
    },
    {
      id: 6,
      name: 'Laptop Stand',
      sku: 'PRD-6090-MNO',
      unitsSold: 445,
      avgDaysToSell: 67,
      currentStock: 89,
      turnoverRatio: 5.0,
      category: 'Accessories',
      price: 79.99,
    },
  ];

  // Dynamic filtering and categorization
  const categorizedData = useMemo(() => {
    const filtered = inventoryData.filter(
      item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    // Sort products by turnover ratio to determine fast/slow moving
    const sorted = [...filtered].sort(
      (a, b) => b.turnoverRatio - a.turnoverRatio,
    );
    const midpoint = Math.ceil(sorted.length / 2);

    return {
      fast: sorted.slice(0, midpoint),
      slow: sorted.slice(midpoint),
    };
  }, [searchQuery]);

  // Dynamic chart data based on current selection with percentage scale
  const chartData = useMemo(() => {
    const currentData = categorizedData[selectedSegment.toLowerCase()];
    const totalSales = currentData.reduce(
      (sum, item) => sum + item.unitsSold,
      0,
    );
    const maxTurnover = Math.max(
      ...currentData.map(item => item.turnoverRatio),
    );

    return {
      salesPercentage: currentData.map(
        item => (item.unitsSold / totalSales) * 100,
      ),
      turnoverPercentage: currentData.map(
        item => (item.turnoverRatio / maxTurnover) * 100,
      ),
      labels: currentData.map((_, index) => index + 1),
    };
  }, [categorizedData, selectedSegment]);

  // Dynamic sorting
  const sortedProducts = useMemo(() => {
    const products = categorizedData[selectedSegment.toLowerCase()];
    return [...products].sort((a, b) => {
      switch (sortBy) {
        case 'sales':
          return b.unitsSold - a.unitsSold;
        case 'turnover':
          return b.turnoverRatio - a.turnoverRatio;
        case 'stock':
          return b.currentStock - a.currentStock;
        case 'days':
          return a.avgDaysToSell - b.avgDaysToSell;
        default:
          return 0;
      }
    });
  }, [categorizedData, selectedSegment, sortBy]);

  const renderCard = product => (
    <TouchableOpacity style={styles.card} key={product.id}>
      <View style={styles.cardHeader}>
        <View style={styles.iconContainer}>
          <View
            style={[
              styles.productIcon,
              {
                backgroundColor:
                  selectedSegment === 'Fast' ? '#10B981' : '#EF4444',
              },
            ]}>
            <Text style={styles.iconText}>📦</Text>
          </View>
        </View>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.subTitle}>{product.sku}</Text>
        </View>
      </View>

      <View style={styles.metricsContainer}>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Units Sold</Text>
          <Text style={styles.metricValue}>
            {product.unitsSold.toLocaleString()}
          </Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Sales Average Days to Sell</Text>
          <Text style={styles.metricValue}>{product.avgDaysToSell} days</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Current On-Hand</Text>
          <Text style={styles.metricValue}>
            {product.currentStock.toLocaleString()}
          </Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Turnover Ratio</Text>
          <Text style={styles.metricValue}>{product.turnoverRatio}x</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderSortButton = (label, value) => (
    <TouchableOpacity
      style={[styles.sortButton, sortBy === value && styles.sortButtonActive]}
      onPress={() => setSortBy(value)}>
      <Text
        style={[
          styles.sortButtonText,
          sortBy === value && styles.sortButtonTextActive,
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Fast Vs Slow Moving Analysis</Text>
          <Text style={styles.headerSubtitle}>
            {categorizedData.fast.length} Fast • {categorizedData.slow.length}{' '}
            Slow Moving Items
          </Text>
        </View>

        {/* Search Bar */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search products or SKU..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#9CA3AF"
        />

        {/* Dynamic Bar Chart */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>
            {selectedSegment} Moving Items - Sales vs Turnover
          </Text>
          <View style={{flexDirection: 'row'}}>
            <YAxis
              data={[
                ...chartData.salesPercentage,
                ...chartData.turnoverPercentage,
              ]}
              contentInset={{top: 20, bottom: 20}}
              svg={{fontSize: 10, fill: '#6B7280'}}
              formatLabel={value => `${Math.round(value)}%`}
            />
            <BarChart
              style={{height: 200, flex: 1}}
              data={[
                {
                  data: chartData.salesPercentage,
                  svg: {
                    fill: selectedSegment === 'Fast' ? '#10B981' : '#EF4444',
                  },
                },
                {
                  data: chartData.turnoverPercentage,
                  svg: {
                    fill: selectedSegment === 'Fast' ? '#059669' : '#DC2626',
                  },
                },
              ]}
              contentInset={{top: 20, bottom: 20}}
              spacingInner={0.2}
              animate={true}
              gridMin={0}
              gridMax={100}>
              <Grid />
            </BarChart>
          </View>
          <XAxis
            style={{marginHorizontal: 20, marginTop: 10}}
            data={chartData.labels}
            formatLabel={(value, index) => `P${index + 1}`}
            contentInset={{left: 10, right: 10}}
            svg={{fontSize: 10, fill: '#6B7280'}}
          />
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendColor,
                  {
                    backgroundColor:
                      selectedSegment === 'Fast' ? '#10B981' : '#EF4444',
                  },
                ]}
              />
              <Text style={styles.legendText}>Sales %</Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendColor,
                  {
                    backgroundColor:
                      selectedSegment === 'Fast' ? '#059669' : '#DC2626',
                  },
                ]}
              />
              <Text style={styles.legendText}>Turnover %</Text>
            </View>
          </View>
        </View>

        {/* Toggle */}
        <SegmentedControl
          values={['Fast', 'Slow']}
          selectedIndex={selectedSegment === 'Fast' ? 0 : 1}
          onChange={event => setSelectedSegment(event.nativeEvent.value)}
          style={styles.segment}
          tintColor={selectedSegment === 'Fast' ? '#10B981' : '#EF4444'}
        />

        {/* Sort Controls */}
        <View style={styles.sortContainer}>
          <Text style={styles.sortLabel}>Sort by:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {renderSortButton('Turnover', 'turnover')}
            {renderSortButton('Sales', 'sales')}
            {renderSortButton('Stock', 'stock')}
            {renderSortButton('Days to Sell', 'days')}
          </ScrollView>
        </View>

        {/* Dynamic Product Cards */}
        <View style={styles.cardsContainer}>
          {sortedProducts.length > 0 ? (
            sortedProducts.map(product => renderCard(product))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No products found</Text>
            </View>
          )}
        </View>
      </ScrollView>
      <CustomBottomButton
        buttonText='Share'
      />
    </>
  );
};

export default FastSlowAnalysis;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  header: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chartContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
    textAlign: 'center',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  legendText: {
    fontSize: 12,
    color: '#6B7280',
  },
  segment: {
    marginBottom: 16,
  },
  sortContainer: {
    marginBottom: 16,
  },
  sortLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  sortButton: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sortButtonActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  sortButtonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  sortButtonTextActive: {
    color: 'white',
  },
  cardsContainer: {
    gap: 12,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    marginRight: 12,
  },
  productIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 18,
  },
  cardTitleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  subTitle: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '400',
  },
  metricsContainer: {
    gap: 8,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  metricLabel: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  metricValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
  },
});
