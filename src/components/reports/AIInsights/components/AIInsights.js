import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  Animated,
  PanResponder,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../../../utils/Colors';
import Header from '../../../common/Header';
import Svg, {Circle, Path, Rect, Text as SvgText, Line} from 'react-native-svg';
import CustomBottomButton from '../../../common/BottomButton';

const AIInsights = () => {
  const navigation = useNavigation();
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipData, setTooltipData] = useState({});
  const [tooltipPosition, setTooltipPosition] = useState({x: 0, y: 0});

  // Mock data
  const revenueData = [
    {week: 'Week 1', value: 800},
    {week: 'Week 2', value: 1200},
    {week: 'Week 3', value: 1300},
    {week: 'Week 4', value: 1100},
  ];

  const expenseData = [
    {month: 'Jan', value: 150},
    {month: 'Feb', value: 120},
    {month: 'Mar', value: 180},
    {month: 'Apr', value: 8500}, // Spike
    {month: 'May', value: 200},
  ];

  const receivablesData = {
    '0-30 Days': 11,
    '31-60 Days': 42,
    '61+ Days': 47,
  };

  const stockOutRisk = [
    {item: 'A101', days: 7},
    {item: 'B204', days: 9},
  ];

  const topSuppliers = [
    {name: 'Alliance Agency', percentage: 58},
    {name: 'Indian Grocery House', percentage: 22},
    {name: 'Netaji Industries', percentage: 9},
  ];

  const renderRevenueForecast = () => {
    const chartHeight = 120;
    const chartWidth = 280;
    const padding = 20;
    const graphWidth = chartWidth - 2 * padding;
    const graphHeight = chartHeight - 2 * padding;
    const maxValue = Math.max(...revenueData.map(d => d.value));

    const points = revenueData
      .map((item, index) => {
        const x = padding + (index / (revenueData.length - 1)) * graphWidth;
        const y = chartHeight - padding - (item.value / maxValue) * graphHeight;
        return `${x},${y}`;
      })
      .join(' ');

    const panResponder = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt, gestureState) => {
        const {locationX} = evt.nativeEvent;
        const index = Math.round(
          ((locationX - padding) / graphWidth) * (revenueData.length - 1),
        );
        if (index >= 0 && index < revenueData.length) {
          const item = revenueData[index];
          const x = padding + (index / (revenueData.length - 1)) * graphWidth;
          const y =
            chartHeight - padding - (item.value / maxValue) * graphHeight;
          setTooltipData({
            week: item.week,
            value: `₹${item.value}`,
          });
          setTooltipPosition({x: x + 20, y: y - 30});
          setTooltipVisible(true);
        }
      },
      onPanResponderMove: (evt, gestureState) => {
        const {locationX} = evt.nativeEvent;
        const index = Math.round(
          ((locationX - padding) / graphWidth) * (revenueData.length - 1),
        );
        if (index >= 0 && index < revenueData.length) {
          const item = revenueData[index];
          const x = padding + (index / (revenueData.length - 1)) * graphWidth;
          const y =
            chartHeight - padding - (item.value / maxValue) * graphHeight;
          setTooltipData({
            week: item.week,
            value: `₹${item.value}`,
          });
          setTooltipPosition({x: x + 20, y: y - 30});
          setTooltipVisible(true);
        }
      },
      onPanResponderRelease: () => {
        setTooltipVisible(false);
      },
    });

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Revenue Forecast</Text>
          <Text style={styles.forecastSummary}>₹7.8 M next 30 days (+12%)</Text>
        </View>

        <View style={styles.chartContainer} {...panResponder.panHandlers}>
          <Svg width={chartWidth} height={chartHeight}>
            {/* Y-axis labels */}
            <SvgText x={5} y={15} fontSize="10" fill="#6B7280">
              ₹100k
            </SvgText>
            <SvgText x={5} y={45} fontSize="10" fill="#6B7280">
              ₹10k
            </SvgText>
            <SvgText x={5} y={75} fontSize="10" fill="#6B7280">
              ₹1k
            </SvgText>
            <SvgText x={5} y={105} fontSize="10" fill="#6B7280">
              ₹100
            </SvgText>

            {/* Grid lines */}
            <Path d="M20 20 L260 20" stroke="#E5E7EB" strokeWidth="1" />
            <Path d="M20 50 L260 50" stroke="#E5E7EB" strokeWidth="1" />
            <Path d="M20 80 L260 80" stroke="#E5E7EB" strokeWidth="1" />
            <Path d="M20 110 L260 110" stroke="#E5E7EB" strokeWidth="1" />

            {/* Revenue line */}
            <Path
              d={`M${points.split(' ')[0].split(',')[0]} ${
                points.split(' ')[0].split(',')[1]
              } L${points.split(' ')[1].split(',')[0]} ${
                points.split(' ')[1].split(',')[1]
              } L${points.split(' ')[2].split(',')[0]} ${
                points.split(' ')[2].split(',')[1]
              } L${points.split(' ')[3].split(',')[0]} ${
                points.split(' ')[3].split(',')[1]
              }`}
              stroke="#10B981"
              strokeWidth="2"
              fill="none"
            />

            {/* Data points */}
            {revenueData.map((item, index) => {
              const x =
                padding + (index / (revenueData.length - 1)) * graphWidth;
              const y =
                chartHeight - padding - (item.value / maxValue) * graphHeight;
              return <Circle key={index} cx={x} cy={y} r={3} fill="#10B981" />;
            })}

            {/* X-axis labels */}
            {revenueData.map((item, index) => {
              const x =
                padding + (index / (revenueData.length - 1)) * graphWidth;
              return (
                <SvgText
                  key={index}
                  x={x}
                  y={chartHeight - 5}
                  fontSize="10"
                  fill="#6B7280"
                  textAnchor="middle">
                  {item.week}
                </SvgText>
              );
            })}
          </Svg>

          {/* Tooltip */}
          {tooltipVisible && (
            <View
              style={[
                styles.tooltip,
                {
                  left: tooltipPosition.x,
                  top: tooltipPosition.y,
                },
              ]}>
              <Text style={styles.tooltipText}>
                {tooltipData.week}: {tooltipData.value}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderCashFlowProjection = () => {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Cash-Flow Projection</Text>
        </View>
        <View style={styles.cashFlowItem}>
          <Text style={styles.cashFlowLabel}>Inflows</Text>
          <Text style={styles.cashFlowValue}>+₹1.3 M</Text>
        </View>
        <View style={styles.cashFlowItem}>
          <Text style={styles.cashFlowLabel}>Outflows</Text>
          <Text style={styles.cashFlowValue}>-₹0.9 M</Text>
        </View>
        <View style={styles.cashFlowItem}>
          <Text style={styles.cashFlowLabel}>Net</Text>
          <Text style={styles.cashFlowValue}>+₹0.4 M</Text>
        </View>
      </View>
    );
  };

  const renderStockOutRisk = () => {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Stock-out Risk</Text>
        </View>
        {stockOutRisk.map((item, index) => (
          <View key={index} style={styles.riskItem}>
            <View style={styles.riskLeft}>
              <Text style={styles.riskItemCode}>{item.item}</Text>
            </View>
            <Text style={styles.riskItemText}>{item.days} days stock left</Text>
            <Ionicons name="warning" size={20} color="#EF4444" />
          </View>
        ))}
      </View>
    );
  };

  const renderExpenseSpikeAlert = () => {
    const chartHeight = 120;
    const chartWidth = 280;
    const padding = 20;
    const graphWidth = chartWidth - 2 * padding;
    const graphHeight = chartHeight - 2 * padding;

    // Use logarithmic scale for better visualization
    const maxValue = 100000; // ₹100k
    const minValue = 100; // ₹100

    const yAxisLabels = [100, 1000, 10000, 100000];

    const getLogY = value => {
      const logValue = Math.log10(value);
      const logMin = Math.log10(minValue);
      const logMax = Math.log10(maxValue);
      return (
        chartHeight -
        padding -
        ((logValue - logMin) / (logMax - logMin)) * graphHeight
      );
    };

    return (
      <View style={styles.card}>
        <View style={styles.alertHeader}>
          <Text style={styles.cardTitle}>Expense Spike Alert</Text>
          <View style={styles.alertBadge}>
            <Ionicons name="warning" size={16} color="#EF4444" />
            <Text style={styles.alertText}>▲ Utilities up 42% vs avg</Text>
          </View>
        </View>

        <View style={styles.chartContainer}>
          <Svg width={chartWidth} height={chartHeight}>
            {/* Y-axis labels */}
            {yAxisLabels.map((label, index) => {
              const y = getLogY(label);
              const displayLabel =
                label >= 1000 ? `₹${label / 1000}k` : `₹${label}`;
              return (
                <SvgText
                  key={index}
                  x={5}
                  y={y + 4}
                  fontSize="10"
                  fill="#6B7280">
                  {displayLabel}
                </SvgText>
              );
            })}

            {/* Grid lines */}
            {yAxisLabels.map((label, index) => {
              const y = getLogY(label);
              return (
                <Path
                  key={index}
                  d={`M20 ${y} L260 ${y}`}
                  stroke="#E5E7EB"
                  strokeWidth="1"
                />
              );
            })}

            {/* Bars */}
            {expenseData.map((item, index) => {
              const barHeight = chartHeight - padding - getLogY(item.value);
              const x = padding + index * (graphWidth / expenseData.length) + 4;
              const y = getLogY(item.value);
              const isSpike = item.month === 'Apr';
              const barWidth = graphWidth / expenseData.length - 8;

              return (
                <Rect
                  key={index}
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill={isSpike ? '#FEE2E2' : '#E9D5FF'}
                  rx={2}
                />
              );
            })}

            {/* Red line on top of spike bar */}
            {expenseData.map((item, index) => {
              if (item.month === 'Apr') {
                const x =
                  padding + index * (graphWidth / expenseData.length) + 4;
                const y = getLogY(item.value);
                const barWidth = graphWidth / expenseData.length - 8;

                return (
                  <Path
                    key={`spike-${index}`}
                    d={`M${x} ${y} L${x + barWidth} ${y}`}
                    stroke="#EF4444"
                    strokeWidth="2"
                  />
                );
              }
              return null;
            })}

            {/* X-axis labels */}
            {expenseData.map((item, index) => {
              const x =
                padding +
                index * (graphWidth / expenseData.length) +
                graphWidth / expenseData.length / 2;
              return (
                <SvgText
                  key={index}
                  x={x}
                  y={chartHeight - 5}
                  fontSize="10"
                  fill="#6B7280"
                  textAnchor="middle">
                  {item.month}
                </SvgText>
              );
            })}
          </Svg>
        </View>
      </View>
    );
  };

  const renderReceivablesRisk = () => {
    const size = 100;
    const strokeWidth = 12;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    const days30Angle = (receivablesData['0-30 Days'] / 100) * 360;
    const days60Angle = (receivablesData['31-60 Days'] / 100) * 360;
    const days90Angle = (receivablesData['61+ Days'] / 100) * 360;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Receivables Risk</Text>
        </View>
        <View style={styles.receivablesContainer}>
          <View style={styles.donutContainer}>
            <Svg width={size} height={size}>
              {/* 0-30 Days (Green) */}
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#10B981"
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={`${
                  (days30Angle / 360) * circumference
                } ${circumference}`}
                strokeDashoffset={0}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
              {/* 31-60 Days (Blue) */}
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#3B82F6"
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={`${
                  (days60Angle / 360) * circumference
                } ${circumference}`}
                strokeDashoffset={-((days30Angle / 360) * circumference)}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
              {/* 61+ Days (Orange) */}
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#F59E0B"
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={`${
                  (days90Angle / 360) * circumference
                } ${circumference}`}
                strokeDashoffset={
                  -(((days30Angle + days60Angle) / 360) * circumference)
                }
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
              {/* Center Text */}
              <SvgText
                x={size / 2}
                y={size / 2 + 5}
                fontSize="12"
                fontWeight="bold"
                textAnchor="middle"
                fill="#1F2937">
                Receivables
              </SvgText>
              <SvgText
                x={size / 2}
                y={size / 2 + 20}
                fontSize="10"
                textAnchor="middle"
                fill="#6B7280">
                Risk
              </SvgText>
            </Svg>
          </View>

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, {backgroundColor: '#10B981'}]} />
              <Text style={styles.legendText}>
                0-30 Days - {receivablesData['0-30 Days']}%
              </Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, {backgroundColor: '#3B82F6'}]} />
              <Text style={styles.legendText}>
                31-60 Days - {receivablesData['31-60 Days']}%
              </Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, {backgroundColor: '#F59E0B'}]} />
              <Text style={styles.legendText}>
                61+ Days - {receivablesData['61+ Days']}%
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const renderTopSuppliers = () => {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Top 3 suppliers</Text>
        </View>
        {topSuppliers.map((supplier, index) => (
          <View key={index} style={styles.supplierItem}>
            <Text style={styles.supplierName}>{supplier.name}</Text>
            <Text style={styles.supplierPercentage}>
              {supplier.percentage}% of spend
            </Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <>
      <Header
        title={'AI Insights'}
        leftIcon={'chevron-left'}
        onLeftPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        {/* <StatusBar barStyle="dark-content" backgroundColor={Colors.white} /> */}
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}>
          {/* Header Info */}
          <View style={styles.headerInfo}>
            <View style={styles.filterItem}>
              <Text style={styles.filterLabel}>FY 2025-26</Text>
              <Ionicons name="chevron-down" size={16} color="#6B7280" />
            </View>
            <Text style={styles.updateTime}>Updated 10 Jul 25 10:41</Text>
          </View>

          {/* Filter Buttons */}
          <View style={styles.filterContainer}>
            <View style={styles.filterItem}>
              <Text style={styles.filterLabel}>Period</Text>
              <Ionicons name="chevron-down" size={16} color="#6B7280" />
            </View>
            <View style={styles.filterItem}>
              <Text style={styles.filterLabel}>Sensitivity</Text>
              <Ionicons name="chevron-down" size={16} color="#6B7280" />
            </View>
          </View>

          {/* Revenue Forecast */}
          {renderRevenueForecast()}

          {/* Cash Flow Projection */}
          {renderCashFlowProjection()}

          {/* Stock Out Risk */}
          {renderStockOutRisk()}

          {/* Expense Spike Alert */}
          {renderExpenseSpikeAlert()}

          {/* Receivables Risk */}
          {renderReceivablesRisk()}

          {/* Top 3 Suppliers */}
          {renderTopSuppliers()}

          {/* Bottom spacing */}
          <View style={{height: 20}} />
        </ScrollView>
      </View>
      <CustomBottomButton buttonText="Share PDF" buttonColor="#07624C" />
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
  headerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  filterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },
  filterLabel: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  updateTime: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '400',
  },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
  },
  forecastSummary: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 12,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  chartContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  tooltip: {
    position: 'absolute',
    backgroundColor: '#1F2937',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    zIndex: 1000,
  },
  tooltipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  cashFlowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  cashFlowLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
  },
  cashFlowValue: {
    fontSize: 12,
    color: '#111111',
    fontWeight: '500',
  },
  riskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  riskLeft: {
    flex: 1,
  },
  riskItemCode: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
    marginBottom: 2,
  },
  riskItemText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '400',
    marginRight: 10,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  alertBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  alertText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '500',
  },
  receivablesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  donutContainer: {
    alignItems: 'center',
  },
  legend: {
    flex: 1,
    marginLeft: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '400',
  },
  supplierItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  supplierName: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  supplierPercentage: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '400',
  },
});

export default AIInsights;
