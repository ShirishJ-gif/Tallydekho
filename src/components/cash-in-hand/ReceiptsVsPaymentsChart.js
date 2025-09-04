import React from 'react';
import {View, StyleSheet, Text, Dimensions} from 'react-native';
import Svg, {
  Rect,
  Text as SvgText,
  G,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';

const {width} = Dimensions.get('window');
const CHART_WIDTH = width - 24; // Reduced padding to accommodate more spacing
const CHART_HEIGHT = 200;
const BAR_WIDTH = 18;
const BAR_SPACING = 50;

const ReceiptsVsPaymentsChart = ({data = []}) => {
  const maxValue = Math.max(
    ...data.flatMap(item => [item.receipts, item.payments]),
  );

  const scaleY = value => CHART_HEIGHT - (value / maxValue) * CHART_HEIGHT;

  const renderBar = (value, x, color, isReceipt) => {
    const height = (value / maxValue) * CHART_HEIGHT;
    const y = scaleY(value);

    return (
      <Rect
        key={`${isReceipt ? 'receipt' : 'payment'}-${x}`}
        x={x}
        y={y}
        width={BAR_WIDTH}
        height={height}
        fill={color}
        rx={4}
      />
    );
  };

  const renderYAxisLabels = () => {
    const labels = ['₹100k', '₹10k', '₹1k', '₹100', '0'];
    const step = CHART_HEIGHT / (labels.length - 1);

    return labels.map((label, index) => (
      <SvgText
        key={label}
        x={0}
        y={index * step + 8}
        fontSize="10"
        fill="#6B7280"
        textAnchor="start">
        {label}
      </SvgText>
    ));
  };

  const renderXAxisLabels = () => {
    return data.map((item, index) => (
      <SvgText
        key={item.date}
        x={index * BAR_SPACING + BAR_WIDTH / 2}
        y={CHART_HEIGHT + 20}
        fontSize="10"
        fill="#6B7280"
        textAnchor="middle">
        {item.date}
      </SvgText>
    ));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Receipts vs Payments</Text>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, {backgroundColor: '#A78BFA'}]} />
          <Text style={styles.legendText}>Receipts</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, {backgroundColor: '#86EFAC'}]} />
          <Text style={styles.legendText}>Payments</Text>
        </View>
      </View>

      {/* Chart */}
      <Svg width={CHART_WIDTH} height={CHART_HEIGHT + 40}>
        <Defs>
          <LinearGradient id="receiptsGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#A78BFA" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#A78BFA" stopOpacity="0.6" />
          </LinearGradient>
          <LinearGradient id="paymentsGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#86EFAC" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#86EFAC" stopOpacity="0.6" />
          </LinearGradient>
        </Defs>

        {/* Y-axis labels */}
        <G x={30} y={0}>
          {renderYAxisLabels()}
        </G>

        {/* Bars */}
        <G x={60} y={0}>
          {data.map((item, index) => (
            <G key={index}>
              {/* Receipts bar */}
              {renderBar(
                item.receipts,
                index * BAR_SPACING,
                'url(#receiptsGradient)',
                true,
              )}
              {/* Payments bar */}
              {renderBar(
                item.payments,
                index * BAR_SPACING + BAR_WIDTH + 2,
                'url(#paymentsGradient)',
                false,
              )}
            </G>
          ))}
        </G>

        {/* X-axis labels */}
        <G x={60} y={0}>
          {renderXAxisLabels()}
        </G>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 12,
    gap: 14,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  legendText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
});

export default ReceiptsVsPaymentsChart;
