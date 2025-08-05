import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const COLORS = [
  '#FF6B6B',
  '#4ECDC4',
  '#FF9F1C',
  '#6A0572',
  '#1D3557',
  '#457B9D',
  '#2A9D8F',
  '#D62828',
  '#F4A261',
  '#264653',
];
const OVERDUE_COLORS = [
  '#264653',
  '#F4A261',
  '#D62828',
  '#2A9D8F',
  '#457B9D',
  '#1D3557',
  '#6A0572',
  '#FF9F1C',
  '#4ECDC4',
  '#FF6B6B',
];

const OutstandingPaymentsList = ({
  data = [],
  onItemPress,
  sectionTitle = 'Outstanding Payments',
}) => {
  const [activeTab, setActiveTab] = useState('All');
  const assignedColors = {};

  const getUniqueColor = (name, tab) => {
    const palette = tab === 'Overdue' ? OVERDUE_COLORS : COLORS;
    if (assignedColors[name + tab]) return assignedColors[name + tab];
    const availableColors = palette.filter(
      color => !Object.values(assignedColors).includes(color),
    );
    const color =
      availableColors.length > 0
        ? availableColors[0]
        : palette[Math.floor(Math.random() * palette.length)];
    assignedColors[name + tab] = color;
    return color;
  };

  const sortedData =
    activeTab === 'Overdue'
      ? [...data].sort(
          (a, b) =>
            parseFloat(b.amount.replace('₹', '').replace(',', '')) -
            parseFloat(a.amount.replace('₹', '').replace(',', '')),
        )
      : data;

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{sectionTitle}</Text>
        <Feather name="more-horizontal" size={20} color="#555" />
      </View>
      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {['All', 'Overdue'].map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.activeTab]}>
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* FlatList */}
      <FlatList
        data={sortedData}
        scrollEnabled={false}
        removeClippedSubviews={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item, index}) => (
          <>
            <TouchableOpacity onPress={() => onItemPress(item)}>
              <View style={styles.listItem}>
                <View
                  style={[
                    styles.circularContainer,
                    {backgroundColor: getUniqueColor(item.name, activeTab)},
                  ]}>
                  <Text style={styles.initialText}>
                    {item.name.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.listTextContainer}>
                  <Text style={styles.listTitle}>{item.name}</Text>
                </View>
                <Text style={styles.listAmount}>{item.amount}</Text>
              </View>
            </TouchableOpacity>
            {index !== sortedData.length - 1 && <View style={styles.divider} />}
          </>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 10,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.backgroundColorPrimary,
    borderRadius: 5,
    padding: 5,
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 5,
  },
  activeTab: {
    backgroundColor: Colors.white,
  },
  tabText: {
    fontSize: 12,
    color: '#808080',
    fontWeight: 'bold',
  },
  activeTabText: {
    color: Colors.black,
  },
  circularContainer: {
    width: 35,
    height: 35,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  initialText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  listTextContainer: {
    flex: 1,
  },
  listTitle: {
    fontSize: 14,
    color: Colors.secondaryText,
  },
  listAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
  },
});

export default OutstandingPaymentsList;
