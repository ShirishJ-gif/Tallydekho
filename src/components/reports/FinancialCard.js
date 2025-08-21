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
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import Svg, {Line, Circle, Text as SvgText, Path, Rect} from 'react-native-svg';

const {width} = Dimensions.get('window');

const FinancialCard = () => {
  const navigation = useNavigation();
  const [selectedIndex, setSelectedIndex] = useState(3); // Default to April (index 3)

  // Mock data for the line graph - using logarithmic scale
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
  const revenueData = [100, 1200, 900, 10000, 1100, 1400, 1200, 1300];
  const expensesData = [100, 950, 1100, 1300, 1150, 1250, 1200, 1300];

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
    return (index / (months.length - 1)) * graphWidth;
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

  // Create smooth path for revenue line
  const createRevenuePath = () => {
    let path = `M ${getXPosition(0) + padding} ${getYPosition(revenueData[0])}`;
    for (let i = 1; i < revenueData.length; i++) {
      path += ` L ${getXPosition(i) + padding} ${getYPosition(revenueData[i])}`;
    }
    return path;
  };

  // Create smooth path for expenses line
  const createExpensesPath = () => {
    let path = `M ${getXPosition(0) + padding} ${getYPosition(
      expensesData[0],
    )}`;
    for (let i = 1; i < expensesData.length; i++) {
      path += ` L ${getXPosition(i) + padding} ${getYPosition(
        expensesData[i],
      )}`;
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
        const index = Math.round((touchX / graphWidth) * (months.length - 1));
        setSelectedIndex(Math.max(0, Math.min(index, months.length - 1)));
      },
    }),
  ).current;

  const handleCardPress = () => {
    navigation.navigate('financial');
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleCardPress}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.iconContainer}>
            <Icon name="dollar-sign" size={16} color="#10B981" />
          </View>
          <Text style={styles.title}>Financial</Text>
        </View>
        <Icon name="chevron-right" size={16} color="#6B7280" />
      </View>

      <View style={styles.graphContainer} {...panResponder.panHandlers}>
        {/* Interactive Tooltip */}
        <View style={styles.tooltip}>
          <View style={styles.tooltipRow}>
            <View style={[styles.tooltipDot, {backgroundColor: '#10B981'}]} />
            <Text style={styles.tooltipText}>
              Revenue : ₹{formatCurrency(revenueData[selectedIndex])}
            </Text>
          </View>
          <View style={styles.tooltipRow}>
            <View style={[styles.tooltipDot, {backgroundColor: '#F59E0B'}]} />
            <Text style={styles.tooltipText}>
              Expenses : ₹{formatCurrency(expensesData[selectedIndex])}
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

          {/* Revenue line */}
          <Path
            d={createRevenuePath()}
            stroke="#10B981"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Expenses line */}
          <Path
            d={createExpensesPath()}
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
            cy={getYPosition(revenueData[selectedIndex])}
            r="4"
            fill="#000"
            stroke="#fff"
            strokeWidth="2"
          />
          <Circle
            cx={getXPosition(selectedIndex) + padding}
            cy={getYPosition(expensesData[selectedIndex])}
            r="4"
            fill="#000"
            stroke="#fff"
            strokeWidth="2"
          />

          {/* X-axis labels */}
          {months.map((month, index) => (
            <SvgText
              key={index}
              x={getXPosition(index) + padding}
              y={graphHeight + 15}
              fontSize="10"
              fill="#6B7280"
              textAnchor="middle">
              {month}
            </SvgText>
          ))}
        </Svg>
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, {backgroundColor: '#10B981'}]} />
          <Text style={styles.legendText}>Revenue</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, {backgroundColor: '#F59E0B'}]} />
          <Text style={styles.legendText}>Expenses</Text>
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

export default FinancialCard;
