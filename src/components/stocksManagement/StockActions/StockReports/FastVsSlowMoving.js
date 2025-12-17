// import React, {useState, useCallback} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Dimensions,
// } from 'react-native';
// import Feather from 'react-native-vector-icons/Feather';
// import {Svg, Rect, Line, Circle} from 'react-native-svg';
// import {useNavigation} from '@react-navigation/native';
// import Header from '../../../common/Header';
// import FastVsSlowMovingFilterModal from './FastVsSlowMovingFilterModal';

// const {width} = Dimensions.get('window');

// const FastVsSlowMovingScreen = () => {
//   const navigation = useNavigation();
//   const [selectedTab, setSelectedTab] = useState('fast');

//   // Filter state
//   const [showFilterModal, setShowFilterModal] = useState(false);
//   const [selectedDateRange, setSelectedDateRange] = useState({
//     startDate: '01/02/2025',
//     endDate: '01/02/2025',
//   });
//   const [selectedWarehouses, setSelectedWarehouses] = useState(['1', '2']); // Default selected
//   const [selectedCategory, setSelectedCategory] = useState('electronics');
//   const [selectedPeriod, setSelectedPeriod] = useState('custom'); // Default to custom
//   const [customDay, setCustomDay] = useState('');

//   const handleFilterPress = useCallback(() => {
//     setShowFilterModal(true);
//   }, []);

//   const handleFilterClose = useCallback(() => {
//     setShowFilterModal(false);
//   }, []);

//   const handleFilterSave = useCallback(filterData => {
//     console.log('Filter applied:', filterData);
//     // Here you would apply the filters to your data
//     setSelectedDateRange(filterData.dateRange);
//     setSelectedWarehouses(filterData.warehouses);
//     setSelectedCategory(filterData.category);
//     setSelectedPeriod(filterData.period);
//     setCustomDay(filterData.customDay);
//   }, []);

//   // Mock data for the chart
//   const chartData = [
//     {sku: 'SKU-A', salesValue: 12000, cumulativePercent: 15},
//     {sku: 'SKU-B', salesValue: 18000, cumulativePercent: 35},
//     {sku: 'SKU-C', salesValue: 28000, cumulativePercent: 55},
//     {sku: 'SKU-D', salesValue: 22000, cumulativePercent: 70},
//     {sku: 'SKU-E', salesValue: 15000, cumulativePercent: 80},
//     {sku: 'SKU-F', salesValue: 10000, cumulativePercent: 90},
//     {sku: 'SKU-G', salesValue: 25000, cumulativePercent: 100},
//   ];

//   const maxSalesValue = Math.max(...chartData.map(item => item.salesValue));
//   const chartHeight = 200;
//   const chartWidth = width - 40;
//   const barWidth = (chartWidth - 60) / chartData.length;

//   // Mock data for products
//   const fastMovingProducts = [
//     {
//       id: 'PRD-1002-ABC',
//       name: 'Black JBL',
//       unitsSold: 3643,
//       avgDaysToSell: 36,
//       sales: 5000,
//       currentOnHand: 63,
//       turnoverRatio: 3.2,
//     },
//     {
//       id: 'PRD-1003-DEF',
//       name: 'White Sony',
//       unitsSold: 2891,
//       avgDaysToSell: 42,
//       sales: 4200,
//       currentOnHand: 45,
//       turnoverRatio: 2.8,
//     },
//     {
//       id: 'PRD-1004-GHI',
//       name: 'Red Samsung',
//       unitsSold: 2156,
//       avgDaysToSell: 51,
//       sales: 3800,
//       currentOnHand: 38,
//       turnoverRatio: 2.4,
//     },
//   ];

//   const slowMovingProducts = [
//     {
//       id: 'PRD-2001-XYZ',
//       name: 'Old Model Phone',
//       unitsSold: 156,
//       avgDaysToSell: 180,
//       sales: 800,
//       currentOnHand: 120,
//       turnoverRatio: 0.3,
//     },
//     {
//       id: 'PRD-2002-ABC',
//       name: 'Outdated Laptop',
//       unitsSold: 89,
//       avgDaysToSell: 210,
//       sales: 1200,
//       currentOnHand: 85,
//       turnoverRatio: 0.2,
//     },
//   ];

//   const renderChart = () => (
//     <View style={styles.chartContainer}>
//       <View style={styles.chartHeader}>
//         <Text style={styles.chartTitle}>Sales Analysis</Text>
//       </View>
//       <View style={styles.chartWrapper}>
//         <Svg width={chartWidth} height={chartHeight}>
//           {/* Grid lines */}
//           {[0, 1, 2, 3, 4, 5, 6].map(i => (
//             <Line
//               key={`grid-${i}`}
//               x1={0}
//               y1={(chartHeight / 6) * i}
//               x2={chartWidth}
//               y2={(chartHeight / 6) * i}
//               stroke="#E5E5E5"
//               strokeWidth={1}
//               strokeDasharray="5,5"
//             />
//           ))}

//           {/* Bars */}
//           {chartData.map((item, index) => {
//             const barHeight = (item.salesValue / maxSalesValue) * chartHeight;
//             const x = index * (barWidth + 8) + 60;
//             const y = chartHeight - barHeight;
//             return (
//               <Rect
//                 key={`bar-${index}`}
//                 x={x}
//                 y={y}
//                 width={barWidth}
//                 height={barHeight}
//                 fill="#4A90E2"
//                 rx={2}
//               />
//             );
//           })}

//           {/* Cumulative line */}
//           {chartData.map((item, index) => {
//             if (index === 0) return null;
//             const prevItem = chartData[index - 1];
//             const x1 = (index - 1) * (barWidth + 8) + 60 + barWidth / 2;
//             const y1 =
//               chartHeight - (prevItem.cumulativePercent / 100) * chartHeight;
//             const x2 = index * (barWidth + 8) + 60 + barWidth / 2;
//             const y2 =
//               chartHeight - (item.cumulativePercent / 100) * chartHeight;
//             return (
//               <Line
//                 key={`line-${index}`}
//                 x1={x1}
//                 y1={y1}
//                 x2={x2}
//                 y2={y2}
//                 stroke="#4A90E2"
//                 strokeWidth={2}
//               />
//             );
//           })}

//           {/* Points */}
//           {chartData.map((item, index) => {
//             const x = index * (barWidth + 8) + 60 + barWidth / 2;
//             const y =
//               chartHeight - (item.cumulativePercent / 100) * chartHeight;
//             return (
//               <Circle
//                 key={`point-${index}`}
//                 cx={x}
//                 cy={y}
//                 r={4}
//                 fill="#4A90E2"
//                 stroke="#FFFFFF"
//                 strokeWidth={2}
//               />
//             );
//           })}
//         </Svg>

//         {/* Y-axis labels (left side) */}
//         <View style={styles.yAxisLabelsLeft}>
//           {[6, 5, 4, 3, 2, 1, 0].map(i => (
//             <Text key={`y-label-${i}`} style={styles.yAxisLabel}>
//               {Math.round(((maxSalesValue / 6) * i) / 1000)}k
//             </Text>
//           ))}
//         </View>

//         {/* Y-axis labels (right side) */}
//         <View style={styles.yAxisLabelsRight}>
//           {[5, 4, 3, 2, 1, 0].map(i => (
//             <Text key={`y-percent-${i}`} style={styles.yAxisPercentLabel}>
//               {(5 - i) * 20}%
//             </Text>
//           ))}
//         </View>
//       </View>

//       {/* X-axis labels */}
//       <View style={styles.xAxisContainer}>
//         {chartData.map((item, index) => (
//           <Text key={`x-label-${index}`} style={styles.xAxisLabel}>
//             {item.sku}
//           </Text>
//         ))}
//       </View>
//     </View>
//   );

//   const renderProductCard = product => (
//     <View key={product.id} style={styles.productCard}>
//       {/* Left: icon + basic info */}
//       <View style={styles.productLeft}>
//         <View style={styles.productIcon}>
//           <Feather name="box" size={20} color="#FFFFFF" />
//         </View>
//         <View style={styles.productInfo}>
//           <Text style={styles.productName}>{product.name}</Text>
//           <Text style={styles.productId}>{product.id}</Text>
//         </View>
//       </View>

//       {/* Right: metrics (3 on left, 2 on right) */}
//       <View style={styles.productRight}>
//         <View style={styles.metricsMainContainer}>
//           {/* Left column (3 labels) */}
//           <View style={styles.metricsLeftColumn}>
//             <View style={styles.metricRow}>
//               <Text style={styles.metricLabel}>Units Sold</Text>
//               <Text style={styles.metricValue}>{product.unitsSold}</Text>
//             </View>
//             <View style={styles.metricRow}>
//               <Text style={styles.metricLabel}>Sales</Text>
//               <Text style={styles.metricValue}>{product.sales}rs</Text>
//             </View>
//             <View style={styles.metricRow}>
//               <Text style={styles.metricLabel}>Turnover Ratio</Text>
//               <Text style={styles.metricValue}>{product.turnoverRatio}x</Text>
//             </View>
//           </View>

//           {/* Right column (2 labels) */}
//           <View style={styles.metricsRightColumn}>
//             <View style={styles.metricRow}>
//               <Text style={styles.metricLabel}>Average Days to Sell</Text>
//               <Text style={styles.metricValue}>{product.avgDaysToSell}D</Text>
//             </View>
//             <View style={styles.metricRow}>
//               <Text style={styles.metricLabel}>Current On-Hand</Text>
//               <Text style={styles.metricValue}>{product.currentOnHand}pcs</Text>
//             </View>
//           </View>
//         </View>
//       </View>
//     </View>
//   );

//   return (
//     <>
//       <Header
//         title={'Fast Vs slow Moving Analysis'}
//         leftIcon="chevron-left"
//         onLeftPress={navigation.goBack}
//         rightIcon={'filter'}
//         rightIconType="Ionicons"
//         onRightPress={handleFilterPress}
//       />
//       <View style={styles.container}>
//         <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//           {renderChart()}

//           <View style={styles.toggleContainer}>
//             <TouchableOpacity
//               style={[
//                 styles.toggleButton,
//                 selectedTab === 'fast' && styles.toggleButtonActive,
//               ]}
//               onPress={() => setSelectedTab('fast')}>
//               <Text
//                 style={[
//                   styles.toggleText,
//                   selectedTab === 'fast' && styles.toggleTextActive,
//                 ]}>
//                 Fast
//               </Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={[
//                 styles.toggleButton,
//                 selectedTab === 'slow' && styles.toggleButtonActive,
//               ]}
//               onPress={() => setSelectedTab('slow')}>
//               <Text
//                 style={[
//                   styles.toggleText,
//                   selectedTab === 'slow' && styles.toggleTextActive,
//                 ]}>
//                 Slow
//               </Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.productList}>
//             {(selectedTab === 'fast'
//               ? fastMovingProducts
//               : slowMovingProducts
//             ).map(renderProductCard)}
//           </View>
//         </ScrollView>
//       </View>

//       {/* Filter Modal */}
//       <FastVsSlowMovingFilterModal
//         visible={showFilterModal}
//         onClose={handleFilterClose}
//         onSave={handleFilterSave}
//         selectedDateRange={selectedDateRange}
//         setSelectedDateRange={setSelectedDateRange}
//         selectedWarehouses={selectedWarehouses}
//         setSelectedWarehouses={setSelectedWarehouses}
//         selectedCosting={selectedCategory}
//         setSelectedCosting={setSelectedCategory}
//         selectedPeriod={selectedPeriod}
//         setSelectedPeriod={setSelectedPeriod}
//         customDay={customDay}
//         setCustomDay={setCustomDay}
//       />
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8F9FA',
//     padding: 12,
//   },
//   content: {
//     flex: 1,
//   },
//   chartContainer: {
//     margin: 0,
//     padding: 10,
//     borderRadius: 12,
//   },
//   chartHeader: {
//     marginBottom: 20,
//   },
//   chartTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//   },
//   chartWrapper: {
//     position: 'relative',
//   },
//   yAxisLabelsLeft: {
//     position: 'absolute',
//     left: 0,
//     top: 0,
//     height: 200,
//     justifyContent: 'space-between',
//     alignItems: 'flex-end',
//     paddingRight: 8,
//   },
//   yAxisLabelsRight: {
//     position: 'absolute',
//     right: 0,
//     top: 0,
//     height: 200,
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     paddingLeft: 8,
//   },
//   yAxisLabel: {
//     fontSize: 12,
//     color: '#666',
//   },
//   yAxisPercentLabel: {
//     fontSize: 12,
//     color: '#666',
//   },
//   xAxisContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 10,
//     paddingHorizontal: 40,
//   },
//   xAxisLabel: {
//     fontSize: 12,
//     color: '#666',
//     textAlign: 'center',
//   },
//   toggleContainer: {
//     flexDirection: 'row',
//     marginTop: 10,
//     marginBottom: 10,
//     backgroundColor: '#F4F5FA',
//     borderRadius: 8,
//     padding: 6,
//   },
//   toggleButton: {
//     flex: 1,
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
//   toggleButtonActive: {
//     backgroundColor: '#fff',
//   },
//   toggleText: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#999',
//   },
//   toggleTextActive: {
//     color: '#333',
//   },
//   productList: {
//     paddingBottom: 10,
//   },
//   productCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 12,
//   },

//   /* --- Added minor layout helpers for product header & metrics --- */
//   productLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   productRight: {
//     // keeps metrics below the header section
//   },

//   productHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   productIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#4CAF50',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 12,
//   },
//   productIconText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#FFFFFF',
//   },
//   productInfo: {
//     flex: 1,
//   },
//   productName: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 2,
//   },
//   productId: {
//     fontSize: 12,
//     color: '#999',
//   },

//   /* --- Two-column metrics layout --- */
//   metricsMainContainer: {
//     flexDirection: 'row',
//   },
//   metricsLeftColumn: {
//     flex: 1,
//     paddingRight: 10,
//   },
//   metricsRightColumn: {
//     flex: 1,
//     paddingLeft: 10,
//   },
//   metricRow: {
//     marginBottom: 8,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   metricLabel: {
//     fontSize: 12,
//     color: '#666',
//   },
//   metricValue: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: '#333',
//   },
// });

// export default FastVsSlowMovingScreen;


import React, {useState, useCallback, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {Svg, Rect, Line, Circle, Path, Defs, LinearGradient, Stop, Text as SvgText} from 'react-native-svg';
import {useNavigation} from '@react-navigation/native';
import Header from '../../../common/Header';
import FastVsSlowMovingFilterModal from './FastVsSlowMovingFilterModal';
import Colors from '../../../../utils/Colors';

const {width} = Dimensions.get('window');

const FastVsSlowMovingScreen = () => {
  const navigation = useNavigation();
  const [selectedTab, setSelectedTab] = useState('fast');
  const chartScrollRef = useRef(null);
  const xAxisScrollRef = useRef(null);
  const isScrollingRef = useRef(false);

  // Filter state
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState({
    startDate: '01/02/2025',
    endDate: '01/02/2025',
  });
  const [selectedWarehouses, setSelectedWarehouses] = useState(['1', '2']); // Default selected
  const [selectedCategory, setSelectedCategory] = useState('electronics');
  const [selectedPeriod, setSelectedPeriod] = useState('custom'); // Default to custom
  const [customDay, setCustomDay] = useState('');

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
    setSelectedCategory(filterData.category);
    setSelectedPeriod(filterData.period);
    setCustomDay(filterData.customDay);
  }, []);

  // Mock data for the chart
  const chartData = [
    {sku: 'SKU-A', salesValue: 12000, cumulativePercent: 15},
    {sku: 'SKU-B', salesValue: 18000, cumulativePercent: 35},
    {sku: 'SKU-C', salesValue: 32000, cumulativePercent: 55},
    {sku: 'SKU-D', salesValue: 22000, cumulativePercent: 70},
    {sku: 'SKU-E', salesValue: 15000, cumulativePercent: 80},
    {sku: 'SKU-F', salesValue: 10000, cumulativePercent: 90},
    {sku: 'SKU-G', salesValue: 25000, cumulativePercent: 100},
  ];

  const maxSalesValue = Math.max(...chartData.map(item => item.salesValue));
  const maxPercent = Math.max(...chartData.map(item => item.cumulativePercent));
  const adjustedMaxSales = maxSalesValue > 0 ? maxSalesValue * 1.1 : 1;
  const adjustedMaxPercent = Math.max(100, Math.min(115, (maxPercent || 100) * 1.05));
  const chartHeight = 220;
  const chartTopPadding = 16;
  const chartBottomPadding = 0;
  const chartInnerHeight = chartHeight - chartTopPadding - chartBottomPadding;
  const barWidth = 40;
  const barSpacing = 12;
  const leftPadding = 10;
  const rightPadding = 20;
  const yAxisLabelWidth = 45;
  // Calculate total chart width based on bars
  const totalChartWidth = leftPadding + (chartData.length * (barWidth + barSpacing)) - barSpacing + rightPadding;

  // Mock data for products
  const fastMovingProducts = [
    {
      id: 'PRD-1002-ABC',
      name: 'Black JBL',
      unitsSold: 3643,
      avgDaysToSell: 36,
      sales: 5000,
      currentOnHand: 63,
      turnoverRatio: 3.2,
    },
    {
      id: 'PRD-1003-DEF',
      name: 'White Sony',
      unitsSold: 2891,
      avgDaysToSell: 42,
      sales: 4200,
      currentOnHand: 45,
      turnoverRatio: 2.8,
    },
    {
      id: 'PRD-1004-GHI',
      name: 'Red Samsung',
      unitsSold: 2156,
      avgDaysToSell: 51,
      sales: 3800,
      currentOnHand: 38,
      turnoverRatio: 2.4,
    },
  ];

  const slowMovingProducts = [
    {
      id: 'PRD-2001-XYZ',
      name: 'Old Model Phone',
      unitsSold: 156,
      avgDaysToSell: 180,
      sales: 800,
      currentOnHand: 120,
      turnoverRatio: 0.3,
    },
    {
      id: 'PRD-2002-ABC',
      name: 'Outdated Laptop',
      unitsSold: 89,
      avgDaysToSell: 210,
      sales: 1200,
      currentOnHand: 85,
      turnoverRatio: 0.2,
    },
  ];

  const handleChartScrollEnd = useCallback((event) => {
    if (isScrollingRef.current) return;
    const offsetX = event.nativeEvent.contentOffset.x;
    if (xAxisScrollRef.current) {
      isScrollingRef.current = true;
      xAxisScrollRef.current.scrollTo({x: offsetX, animated: false});
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 50);
    }
  }, []);

  const handleXAxisScrollEnd = useCallback((event) => {
    if (isScrollingRef.current) return;
    const offsetX = event.nativeEvent.contentOffset.x;
    if (chartScrollRef.current) {
      isScrollingRef.current = true;
      chartScrollRef.current.scrollTo({x: offsetX, animated: false});
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 50);
    }
  }, []);

  const renderChart = () => {
    // Calculate positions
    const getBarX = (index) => leftPadding + index * (barWidth + barSpacing);
    const getBarCenterX = (index) => getBarX(index) + barWidth / 2;
    
    // Build smooth path for cumulative line
    const buildCumulativePath = () => {
      let path = '';
      chartData.forEach((item, index) => {
        const x = getBarCenterX(index);
        const y =
          chartTopPadding +
          (chartInnerHeight -
            (item.cumulativePercent / adjustedMaxPercent) * chartInnerHeight);
        if (index === 0) {
          path += `M ${x} ${y}`;
        } else {
          const prevX = getBarCenterX(index - 1);
          const prevY =
            chartTopPadding +
            (chartInnerHeight -
              (chartData[index - 1].cumulativePercent / adjustedMaxPercent) *
                chartInnerHeight);
          // Use quadratic curve for smoother lines
          const controlX = (prevX + x) / 2;
          path += ` Q ${controlX} ${prevY} ${x} ${y}`;
        }
      });
      return path;
    };

    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Sales Analysis</Text>
          {/* Legend */}
          {/* <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, {backgroundColor: '#07624C'}]} />
              <Text style={styles.legendText}>Sales Value</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendLine]} />
              <Text style={styles.legendText}>Cumulative %</Text>
            </View>
          </View> */}
        </View>
        <View style={styles.chartAreaContainer}>
          {/* Y-axis labels (left side - Sales Value) - Outside ScrollView */}
          <View style={[styles.yAxisLabelsLeft, {height: chartHeight}]}>
          {[5, 4, 3, 2, 1, 0].map(i => (
              <Text key={`y-label-${i}`} style={styles.yAxisLabel}>
                {Math.round(((adjustedMaxSales / 5) * i) / 1000)}k
              </Text>
            ))}
          </View>

          {/* Scrollable chart area */}
          <View style={styles.chartScrollContainer}>
          <ScrollView 
              ref={chartScrollRef}
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.chartScrollView}
              contentContainerStyle={styles.chartScrollContent}
              onMomentumScrollEnd={handleChartScrollEnd}
            >
              <View style={styles.chartWrapper}>
                <Svg width={totalChartWidth} height={chartHeight}>
            <Defs>
              {/* Gradient for bars */}
              <LinearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#4A90E2" stopOpacity="1" />
                <Stop offset="100%" stopColor="#4A90E2" stopOpacity="1" />
              </LinearGradient>
              {/* Gradient for cumulative line area */}
              <LinearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
                <Stop offset="100%" stopColor="#fff" stopOpacity="0.05" />
              </LinearGradient>
            </Defs>

            {/* Grid lines */}
            {[0, 1, 2, 3, 4, 5].map(i => {
              const yPos = chartTopPadding + (chartInnerHeight / 5) * i;
              return (
                <Line
                  key={`grid-${i}`}
                  x1={leftPadding}
                  y1={yPos}
                  x2={totalChartWidth - rightPadding}
                  y2={yPos}
                  stroke="#E5E7EB"
                  strokeWidth={1}
                  strokeDasharray="4,4"
                />
              );
            })}

            {/* Area under cumulative line */}
            <Path
              d={`${buildCumulativePath()} L ${getBarCenterX(chartData.length - 1)} ${
                chartTopPadding + chartInnerHeight
              } L ${getBarCenterX(0)} ${chartTopPadding + chartInnerHeight} Z`}
              fill="url(#lineGradient)"
            />

            {/* Bars with gradient */}
            {chartData.map((item, index) => {
              const barHeight =
                (item.salesValue / adjustedMaxSales) * chartInnerHeight;
              const x = getBarX(index);
              const y = chartTopPadding + (chartInnerHeight - barHeight);
              return (
                <React.Fragment key={`bar-group-${index}`}>
                  <Rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    fill="url(#barGradient)"
                    rx={4}
                    ry={4}
                  />
                  {/* Value label on top of bar */}
                  {barHeight > 20 && (
                    <SvgText
                      x={getBarCenterX(index)}
                      y={Math.max(y - 16, 8)}
                      fontSize="10"
                      fontWeight="600"
                      fill="#000"
                      textAnchor="middle"
                    >
                      {(item.salesValue / 1000).toFixed(1)}k
                    </SvgText>
                  )}
                </React.Fragment>
              );
            })}

            {/* Cumulative line with smooth curve */}
            <Path
              d={buildCumulativePath()}
              fill="none"
              stroke="#3B82F6"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Points on cumulative line */}
            {chartData.map((item, index) => {
              const x = getBarCenterX(index);
              const y =
                chartTopPadding +
                (chartInnerHeight -
                  (item.cumulativePercent / adjustedMaxPercent) * chartInnerHeight);
              return (
                <React.Fragment key={`point-group-${index}`}>
                  <Circle
                    cx={x}
                    cy={y}
                    r={5}
                    fill="#FFFFFF"
                    stroke="#3B82F6"
                    strokeWidth={3}
                  />
                  {/* Percentage label */}
                  <SvgText
                    x={x}
                y={Math.max(y - 24, 8)}
                    fontSize="10"
                    fontWeight="600"
                    fill="#000"
                    textAnchor="middle"
                  >
                    {item.cumulativePercent}%
                  </SvgText>
                </React.Fragment>
              );
            })}
                </Svg>
              </View>
            </ScrollView>
          </View>

          {/* Y-axis labels (right side - Percentage) - Outside ScrollView */}
          <View style={[styles.yAxisLabelsRight, {height: chartHeight}]}>
            {[5, 4, 3, 2, 1, 0].map(i => {
              const pct = Math.round((adjustedMaxPercent / 5) * i);
              return (
                <Text key={`y-percent-${i}`} style={styles.yAxisPercentLabel}>
                  {pct}%
                </Text>
              );
            })}
          </View>
        </View>

        {/* X-axis labels */}
        <View style={styles.xAxisContainer}>
          <View style={styles.xAxisSpacer} />
          <ScrollView
            ref={xAxisScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.xAxisScrollView}
            contentContainerStyle={[
              styles.xAxisScrollContent,
              {width: totalChartWidth + leftPadding + rightPadding},
            ]}
            scrollEnabled={true}
            onMomentumScrollEnd={handleXAxisScrollEnd}>
            {chartData.map((item, index) => {
              const xPosition =
                leftPadding + index * (barWidth + barSpacing) + barWidth / 2;
              return (
                <View
                  key={`x-label-${index}`}
                  style={[
                    styles.xAxisLabelContainer,
                    {left: xPosition - 25, width: 50},
                  ]}>
                  <Text style={styles.xAxisLabel}>{item.sku}</Text>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </View>
    );
  };

  const renderProductCard = product => (
    <View key={product.id} style={styles.productCard}>
      {/* Left: icon + basic info */}
      <View style={styles.productLeft}>
        <View style={styles.productIcon}>
          <Feather name="box" size={20} color="#FFFFFF" />
        </View>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productId}>{product.id}</Text>
        </View>
      </View>

      {/* Right: metrics (3 on left, 2 on right) */}
      <View style={styles.productRight}>
        <View style={styles.metricsMainContainer}>
          {/* Left column (3 labels) */}
          <View style={styles.metricsLeftColumn}>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Units Sold</Text>
              <Text style={styles.metricValue}>{product.unitsSold}</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Sales</Text>
              <Text style={styles.metricValue}>{product.sales}rs</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Turnover Ratio</Text>
              <Text style={styles.metricValue}>{product.turnoverRatio}x</Text>
            </View>
          </View>

          {/* Right column (2 labels) */}
          <View style={styles.metricsRightColumn}>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Average Days to Sell</Text>
              <Text style={styles.metricValue}>{product.avgDaysToSell}D</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Current On-Hand</Text>
              <Text style={styles.metricValue}>{product.currentOnHand}pcs</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <>
      <Header
        title={'Fast Vs Slow Moving Analysis'}
        leftIcon="chevron-left"
        onLeftPress={navigation.goBack}
        rightIcon={'filter'}
        rightIconType="Ionicons"
        onRightPress={handleFilterPress}
      />
      <View style={styles.container}>
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {renderChart()}

          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                selectedTab === 'fast' && styles.toggleButtonActive,
              ]}
              onPress={() => setSelectedTab('fast')}>
              <Text
                style={[
                  styles.toggleText,
                  selectedTab === 'fast' && styles.toggleTextActive,
                ]}>
                Fast
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                selectedTab === 'slow' && styles.toggleButtonActive,
              ]}
              onPress={() => setSelectedTab('slow')}>
              <Text
                style={[
                  styles.toggleText,
                  selectedTab === 'slow' && styles.toggleTextActive,
                ]}>
                Slow
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.productList}>
            {(selectedTab === 'fast'
              ? fastMovingProducts
              : slowMovingProducts
            ).map(renderProductCard)}
          </View>
        </ScrollView>
      </View>

      {/* Filter Modal */}
      <FastVsSlowMovingFilterModal
        visible={showFilterModal}
        onClose={handleFilterClose}
        onSave={handleFilterSave}
        selectedDateRange={selectedDateRange}
        setSelectedDateRange={setSelectedDateRange}
        selectedWarehouses={selectedWarehouses}
        setSelectedWarehouses={setSelectedWarehouses}
        selectedCosting={selectedCategory}
        setSelectedCosting={setSelectedCategory}
        selectedPeriod={selectedPeriod}
        setSelectedPeriod={setSelectedPeriod}
        customDay={customDay}
        setCustomDay={setCustomDay}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    padding: 12,
  },
  content: {
    flex: 1,
  },
  chartContainer: {
    backgroundColor: '#FFFFFF',
    margin: 0,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chartHeader: {
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  legendContainer: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  legendLine: {
    width: 20,
    height: 3,
    backgroundColor: '#3B82F6',
    borderRadius: 2,
  },
  legendText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  chartAreaContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  yAxisLabelsLeft: {
    width: 45,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 8,
    marginTop: 0,
  },
  chartScrollContainer: {
    flex: 1,
    marginLeft: 4,
  },
  chartScrollView: {
    marginRight: 0,
  },
  chartScrollContent: {
    paddingRight: 0,
  },
  chartWrapper: {
    position: 'relative',
  },
  yAxisLabelsRight: {
    width: 35,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingLeft: 8,
    marginLeft: 4,
  },
  yAxisLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  yAxisPercentLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  xAxisContainer: {
    flexDirection: 'row',
    marginTop: 4,
    alignItems: 'flex-start',
  },
  xAxisSpacer: {
    width: 45,
    marginRight: 4,
  },
  xAxisScrollView: {
    flex: 1,
    height: 30,
  },
  xAxisScrollContent: {
    position: 'relative',
    height: 30,
  },
  xAxisLabelContainer: {
    position: 'absolute',
    alignItems: 'center',
    top: 0,
  },
  xAxisLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
    textAlign: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 10,
    backgroundColor: '#F4F5FA',
    borderRadius: 8,
    padding: 6,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#fff',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#999',
  },
  toggleTextActive: {
    color: '#333',
  },
  productList: {
    paddingBottom: 10,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },

  /* --- Added minor layout helpers for product header & metrics --- */
  productLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  productRight: {
    // keeps metrics below the header section
  },

  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  productIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  productIconText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  productId: {
    fontSize: 12,
    color: '#999',
  },

  /* --- Two-column metrics layout --- */
  metricsMainContainer: {
    flexDirection: 'row',
  },
  metricsLeftColumn: {
    flex: 1,
    paddingRight: 10,
  },
  metricsRightColumn: {
    flex: 1,
    paddingLeft: 10,
  },
  metricRow: {
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
  },
  metricValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
});

export default FastVsSlowMovingScreen;
