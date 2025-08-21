import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  PanResponder,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';
import Svg, {Line, Circle, Text as SvgText, Path} from 'react-native-svg';

const {width} = Dimensions.get('window');

const AIInsightsCard = ({onPress}) => {
  const [selectedIndex, setSelectedIndex] = useState(3); // Default to Week 4

  // Mock data for sales forecast vs actual - matching the image
  const weeks = [
    'Week 1',
    'Week 2',
    'Week 3',
    'Week 4',
    'Week 5',
    'Week 6',
    'Week 7',
    'Week 8',
  ];

  // Sales forecast data - starts around ₹100, peaks around ₹1k
  const forecastData = [100, 200, 150, 300, 400, 600, 1100, 900];

  // Actual sales data - starts around ₹1k, peaks around ₹10k
  const actualData = [1000, 1200, 1100, 1500, 2000, 3000, 9500, 8000];

  const graphWidth = width - 80;
  const graphHeight = 120;
  const padding = 40;

  // Logarithmic scale for Y-axis
  const yScale = [0, 100, 1000, 10000, 100000];

  const getYPosition = value => {
    if (value === 0) return graphHeight;
    const logValue = Math.log10(value);
    const logMin = Math.log10(100);
    const logMax = Math.log10(100000);
    return (
      graphHeight - ((logValue - logMin) / (logMax - logMin)) * graphHeight
    );
  };

  const getXPosition = index => {
    return (index / (weeks.length - 1)) * graphWidth;
  };

  const formatCurrency = amount => {
    if (amount >= 100000) {
      return `${(amount / 1000).toFixed(0)}k`;
    } else if (amount >= 1000) {
      return `${(amount / 1000).toFixed(1)}k`;
    } else {
      return `${amount}`;
    }
  };

  // Create smooth path for forecast line
  const createForecastPath = () => {
    let path = `M ${getXPosition(0) + padding} ${getYPosition(
      forecastData[0],
    )}`;
    for (let i = 1; i < forecastData.length; i++) {
      path += ` L ${getXPosition(i) + padding} ${getYPosition(
        forecastData[i],
      )}`;
    }
    return path;
  };

  // Create smooth path for actual line
  const createActualPath = () => {
    let path = `M ${getXPosition(0) + padding} ${getYPosition(actualData[0])}`;
    for (let i = 1; i < actualData.length; i++) {
      path += ` L ${getXPosition(i) + padding} ${getYPosition(actualData[i])}`;
    }
    return path;
  };

  // Pan responder for drag interaction
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        const touchX = Math.min(
          Math.max(gestureState.x0 + gestureState.dx - 40, 0),
          graphWidth,
        );
        const index = Math.round((touchX / graphWidth) * (weeks.length - 1));
        setSelectedIndex(Math.max(0, Math.min(index, weeks.length - 1)));
      },
    }),
  ).current;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.iconContainer}>
            <Icon name="zap" size={16} color="#F59E0B" />
          </View>
          <Text style={styles.title}>AI Insights</Text>
        </View>
        <Icon name="chevron-right" size={16} color="#6B7280" />
      </View>

      <View style={styles.graphContainer} {...panResponder.panHandlers}>
        {/* Interactive Tooltip */}
        <View style={styles.tooltip}>
          <View style={styles.tooltipRow}>
            <View style={[styles.tooltipDot, {backgroundColor: '#10B981'}]} />
            <Text style={styles.tooltipText}>
              Sales forecast : ₹{formatCurrency(forecastData[selectedIndex])}
            </Text>
          </View>
          <View style={styles.tooltipRow}>
            <View style={[styles.tooltipDot, {backgroundColor: '#F59E0B'}]} />
            <Text style={styles.tooltipText}>
              Actual : ₹{formatCurrency(actualData[selectedIndex])}
            </Text>
          </View>
        </View>

        <Svg width={graphWidth + padding * 2} height={graphHeight + 40}>
          {/* Grid lines */}
          {yScale.map((value, index) => (
            <Line
              key={index}
              x1={padding}
              y1={getYPosition(value)}
              x2={graphWidth + padding}
              y2={getYPosition(value)}
              stroke="#E5E7EB"
              strokeWidth="1"
              strokeDasharray={[2, 2]}
            />
          ))}

          {/* Y-axis labels */}
          {yScale.map((value, index) => (
            <SvgText
              key={index}
              x={0}
              y={getYPosition(value) + 4}
              fontSize="10"
              fill="#6B7280">
              {value === 0 ? '0' : formatCurrency(value)}
            </SvgText>
          ))}

          {/* Sales Forecast line (green) */}
          <Path
            d={createForecastPath()}
            stroke="#10B981"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Actual Sales line (yellow) */}
          <Path
            d={createActualPath()}
            stroke="#F59E0B"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Vertical dashed line */}
          <Line
            x1={getXPosition(selectedIndex) + padding}
            y1={0}
            x2={getXPosition(selectedIndex) + padding}
            y2={graphHeight}
            stroke="#D1D5DB"
            strokeWidth="1"
            strokeDasharray={[4, 4]}
          />

          {/* Black marker dots for both lines */}
          <Circle
            cx={getXPosition(selectedIndex) + padding}
            cy={getYPosition(forecastData[selectedIndex])}
            r="4"
            fill="#000"
            stroke="#fff"
            strokeWidth="2"
          />
          <Circle
            cx={getXPosition(selectedIndex) + padding}
            cy={getYPosition(actualData[selectedIndex])}
            r="4"
            fill="#000"
            stroke="#fff"
            strokeWidth="2"
          />

          {/* X-axis labels */}
          {weeks.map((week, index) => (
            <SvgText
              key={index}
              x={getXPosition(index) + padding}
              y={graphHeight + 15}
              fontSize="10"
              fill="#6B7280"
              textAnchor="middle">
              {week}
            </SvgText>
          ))}
        </Svg>
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, {backgroundColor: '#10B981'}]} />
          <Text style={styles.legendText}>Sales forecast</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, {backgroundColor: '#F59E0B'}]} />
          <Text style={styles.legendText}>Actual</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primaryTitle,
  },
  graphContainer: {
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  tooltip: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    zIndex: 1,
  },
  tooltipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  tooltipDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  tooltipText: {
    fontSize: 10,
    color: Colors.primaryText,
    fontWeight: '500',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: Colors.secondaryText,
    fontWeight: '500',
  },
});

export default AIInsightsCard;
