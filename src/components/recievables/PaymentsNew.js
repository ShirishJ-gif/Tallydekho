import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const PaymentNew = () => {
  const [activeTab, setActiveTab] = useState('All');

  const data3 = [
    {name: 'Sales Revenue', date: 'Jan 20, 2025', amount: '₹500,000'},
    {name: 'Vendor Payments', date: 'Jan 18, 2025', amount: '₹125,000'},
    {name: 'Sales Revenue', date: 'Jan 20, 2025', amount: '₹500,000'},
    {name: 'Vendor Payments', date: 'Jan 18, 2025', amount: '₹125,000'},
    {name: 'Marketing Expenses', date: 'Jan 14 , 2025', amount: '₹50.00'},
  ];

  const data4 = [
    {
      name: 'Marqus Horizon',
      amount: '₹50.00',
    },
    {
      name: 'Diego Ashley',
      amount: '₹50.00',
    },
    {
      name: 'Dolores Patrick',
      amount: '₹50.00',
    },
    {
      name: 'Julia Martinez',
      amount: '₹50.00',
    },
    {
      name: 'Papito Balareik',
      amount: '₹50.00',
    },
    {
      name: 'John drew',
      amount: '₹50.00',
    },
  ];

  const COLORS = [
    '#FF6B6B', // Soft Red
    '#4ECDC4', // Teal
    '#FF9F1C', // Orange
    '#6A0572', // Deep Purple
    '#1D3557', // Navy Blue
    '#457B9D', // Muted Blue
    '#2A9D8F', // Turquoise Green
    '#D62828', // Brick Red
    '#F4A261', // Warm Yellow
    '#264653', // Dark Teal
  ];

  const assignedColors = {}; // Store assigned colors to avoid duplicates

  const getUniqueColor = name => {
    if (assignedColors[name]) return assignedColors[name]; // Return existing color if assigned

    // Pick a color that hasn't been assigned yet
    const availableColors = COLORS.filter(
      color => !Object.values(assignedColors).includes(color),
    );

    const color =
      availableColors.length > 0
        ? availableColors[0] // Take first available color
        : COLORS[Math.floor(Math.random() * COLORS.length)]; // Fallback: random from list if all used

    assignedColors[name] = color; // Store assigned color
    return color;
  };

  return (
    <>
      <View style={styles.container}>
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Outstanding Payments</Text>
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

        {/* Conditional FlatList Rendering */}
        {activeTab === 'Overdue' ? (
          <FlatList
            data={data3}
            removeClippedSubviews={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <>
                <View style={styles.listItem}>
                  <View style={styles.iconContainer}>
                    <Feather name="file-text" size={20} color="#555" />
                  </View>
                  <View style={styles.listTextContainer}>
                    <Text style={styles.listTitle}>{item.name}</Text>
                    <Text style={styles.listDate}>{item.date}</Text>
                  </View>
                  <Text style={styles.listAmount}>{item.amount}</Text>
                </View>
                {index !== data3.length - 1 && <View style={styles.divider} />}
              </>
            )}
          />
        ) : (
          <FlatList
            data={data4}
            removeClippedSubviews={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => {
              // Generate a random background color

              return (
                <>
                  <View style={styles.listItem}>
                    {/* Circular Container with Initial */}
                    <View
                      style={[
                        styles.circularContainer,
                        {backgroundColor: getUniqueColor(item.name)},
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
                  {index !== data4.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </>
              );
            }}
          />
        )}
      </View>
    </>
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
  imageStyle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 10,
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
  iconContainer: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  listTextContainer: {
    flex: 1,
  },
  listTitle: {
    fontSize: 14,
    color: Colors.secondaryText,
  },
  listDate: {
    fontSize: 12,
    color: 'gray',
  },
  listAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primaryText,
  },
  invoiceContainer: {
    marginTop: 10,
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 10,
  },
  circularContainer: {
    width: 35,
    height: 35,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  initialText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.white,
  },
});

export default PaymentNew;
