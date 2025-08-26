import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Dimensions,
  PanResponder,
  TouchableOpacity,
} from 'react-native';
import Svg, {Path, Line, Circle, Text as SvgText, Rect} from 'react-native-svg';
import * as d3 from 'd3-shape';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../../../common/Header';
import Colors from '../../../../utils/Colors';

const {width} = Dimensions.get('window');

const MovementAnalyticsScreen = () => {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');

  const dataList = [
    {
      id: '1',
      name: 'Black JBL',
      code: 'PRD-1002-ABC',
      tr: 0.75,
      dsi: 23,
      price: 1300,
      date: '25 Jun',
      chartData: [25, 32, 28, 41, 38, 47, 43, 51, 48, 55, 52, 58],
      dates: [
        '23 Jun',
        '24 Jun',
        '25 Jun',
        '26 Jun',
        '27 Jun',
        '28 Jun',
        '29 Jun',
        '30 Jun',
        '1 Jul',
        '2 Jul',
        '3 Jul',
        '4 Jul',
      ],
    },
    {
      id: '2',
      name: 'White JBL',
      code: 'PRD-1003-XYZ',
      tr: 0.92,
      dsi: 18,
      price: 1300,
      date: '26 Jun',
      chartData: [80, 95, 88, 102, 98, 115, 108, 122, 118, 130, 125, 135],
      dates: [
        '23 Jun',
        '24 Jun',
        '25 Jun',
        '26 Jun',
        '27 Jun',
        '28 Jun',
        '29 Jun',
        '30 Jun',
        '1 Jul',
        '2 Jul',
        '3 Jul',
        '4 Jul',
      ],
    },
    {
      id: '3',
      name: 'Red JBL',
      code: 'PRD-1004-DEF',
      tr: 0.68,
      dsi: 31,
      price: 700,
      date: '24 Jun',
      chartData: [65, 72, 68, 75, 71, 78, 74, 81, 77, 84, 80, 87],
      dates: [
        '23 Jun',
        '24 Jun',
        '25 Jun',
        '26 Jun',
        '27 Jun',
        '28 Jun',
        '29 Jun',
        '30 Jun',
        '1 Jul',
        '2 Jul',
        '3 Jul',
        '4 Jul',
      ],
    },
    // {
    //   id: '4',
    //   name: 'Blue JBL',
    //   code: 'PRD-1005-GHI',
    //   tr: 0.85,
    //   dsi: 21,
    //   price: 1300,
    //   date: '25 Jun',
    //   chartData: [0, 1100, 1300, 1000, 12000, 90000],
    //   dates: ['23 Jun', '24 Jun', '25 Jun', '26 Jun', '27 Jun', '28 Jun'],
    // },
    // {
    //   id: '5',
    //   name: 'Green JBL',
    //   code: 'PRD-1006-JKL',
    //   tr: 0.73,
    //   dsi: 26,
    //   price: 1200,
    //   date: '26 Jun',
    //   chartData: [0, 800, 1000, 1200, 9000, 60000],
    //   dates: ['23 Jun', '24 Jun', '25 Jun', '26 Jun', '27 Jun', '28 Jun'],
    // },
  ];

  const Chart = ({data, dates}) => {
    const chartHeight = 120;
    const chartWidth = width - 120; // Reduced width to give more space for Y-axis
    const maxY = Math.max(...data);

    // Use logarithmic scale for better visualization
    const logMax = Math.log10(maxY + 1);
    const logMin = Math.log10(Math.min(...data) + 1);
    const logRange = logMax - logMin;

    const yScale = value =>
      chartHeight - ((Math.log10(value + 1) - logMin) / logRange) * chartHeight;
    const xScale = index => (index / (data.length - 1)) * chartWidth;

    const [selectedIndex, setSelectedIndex] = useState(2);

    // Path for line chart - using linear interpolation for jagged/zigzag lines
    const path = d3
      .line()
      .x((d, i) => xScale(i))
      .y(d => yScale(d))
      .curve(d3.curveLinear)(data);

    // Pan responder for drag
    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove: (evt, gestureState) => {
          const touchX = Math.min(
            Math.max(gestureState.x0 + gestureState.dx - 30, 0),
            chartWidth,
          );
          const index = Math.round((touchX / chartWidth) * (data.length - 1));
          setSelectedIndex(index);
        },
      }),
    ).current;

    return (
      <View style={{marginTop: 10}} {...panResponder.panHandlers}>
        <Svg height={chartHeight + 40} width={chartWidth + 100}>
          {/* Y-axis labels */}
          {['₹150', '₹120', '₹90', '₹60', '₹30'].map((label, idx) => (
            <SvgText
              key={idx}
              x={12}
              y={(idx / 4) * chartHeight + 5}
              fontSize="11"
              fill="#8F939E">
              {label}
            </SvgText>
          ))}

          {/* Chart line - positioned with left margin */}
          <Path
            d={path}
            fill="none"
            stroke="#f4c430"
            strokeWidth={2}
            transform={`translate(40, 0)`}
          />

          {/* Vertical dashed line */}
          <Line
            x1={xScale(selectedIndex) + 40}
            y1={0}
            x2={xScale(selectedIndex) + 40}
            y2={chartHeight}
            stroke="#ccc"
            strokeDasharray={[4, 4]}
          />

          {/* Black marker dot */}
          <Circle
            cx={xScale(selectedIndex) + 40}
            cy={yScale(data[selectedIndex])}
            r={4}
            fill="black"
          />

          {/* Price/date badge */}
          <Rect
            x={xScale(selectedIndex) + 20}
            y={yScale(data[selectedIndex]) - 25}
            width={45}
            height={15}
            rx={6}
            fill="#fff"
            stroke="#ccc"
          />
          <SvgText
            x={xScale(selectedIndex) + 25}
            y={yScale(data[selectedIndex]) - 13}
            fontSize="10"
            fill="#000">
            ₹{data[selectedIndex]}
          </SvgText>
        </Svg>

        {/* X-axis labels */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginLeft: 45,
            marginRight: 20,
          }}>
          {dates.map((label, idx) => (
            <Text key={idx} style={{fontSize: 10, color: '#777'}}>
              {label}
            </Text>
          ))}
        </View>
      </View>
    );
  };

  const renderCard = ({item}) => (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.icon}>
          <Feather name="box" size={20} color="#16C47F" />
        </View>
        <View style={styles.productInfo}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.code}>{item.code}</Text>
        </View>
      </View>

      {/* Metrics */}
      <View style={styles.metrics}>
        <View style={styles.metricItem}>
          <Text style={styles.metricLabel}>TR (Turnover Ratio)</Text>
          <Text style={styles.metricValue}>{item.tr}</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricLabel}>DSI (Days Sales of...)</Text>
          <Text style={styles.metricValue}>{item.dsi}</Text>
        </View>
      </View>

      {/* Chart */}
      <View style={{minHeight: 200, overflow: 'visible'}}>
        <Chart data={item.chartData} dates={item.dates} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <Header
        title="Movement Analytics"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Feather
            name="search"
            size={20}
            color="#666"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearch('')}>
              <Feather name="x" size={18} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* List */}
      <FlatList
        data={dataList}
        keyExtractor={item => item.id}
        renderItem={renderCard}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        removeClippedSubviews={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  clearButton: {
    padding: 4,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'visible',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8FFFE',
    borderWidth: 2,
    borderColor: '#16C47F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  productInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  code: {
    fontSize: 14,
    color: '#8F939E',
    fontWeight: '500',
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  metricItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: 8,
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8F939E',
    marginRight: 8,
    textAlign: 'left',
    letterSpacing: 0.3,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'left',
  },
});

export default MovementAnalyticsScreen;
