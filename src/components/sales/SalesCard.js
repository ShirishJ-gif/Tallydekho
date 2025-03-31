import React from 'react';
import {View, Text, StyleSheet, FlatList ,ScrollView} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import OverviewCard from '../dashboard/OverviewCard';
import {categoryColors} from '../../utils/Constants';

const SalesSummary = () => {
  const data2 = [
    {
      index: '1',
      title: 'Total Sales',
      amount: '₹130.00',
      percentage: 75,
      color: '#33B5E5',
      categories: [
        'Online Sales',
        'In-Store Sales',
        'B2B Orders',
        'Seasonal Promotions',
      ],
      icon: 'shopping-cart',
    },
  ];

  // Function to split amount into main and decimal part
  const formatAmount = amount => {
    const [main, decimal] = amount.split('.');
    return {main, decimal};
  };

  return (
    <ScrollView style={styles.container}>
      {/* Overview Card */}
      <View style={{flexGrow: 1}}>
        <FlatList
          data={data2}
          scrollEnabled={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <OverviewCard
              noMargin
              noRadius
              {...item}
              categoryColors={categoryColors}
            />
          )}
          removeClippedSubviews={false}
        />
      </View>

      {/* Sales Summary Bordered Container */}
      <View style={styles.borderedContainer}>
        {/* Paid Sales Section */}
        <View style={styles.salesSection}>
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: '#16C47F',
                borderWidth: 1,
                borderColor: '#00924D',
              },
            ]}>
            <Feather name="check-circle" size={24} color="white" />
          </View>
          <View>
            <Text style={styles.title}>Paid Sales</Text>
            <Text style={styles.amount}>
              {formatAmount('₹130.00').main}
              <Text style={styles.decimal}>
                .{formatAmount('₹130.00').decimal}
              </Text>
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Outstanding Section */}
        <View style={styles.salesSection}>
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: '#DA3E29',
                borderWidth: 1,
                borderColor: '#9E0200',
              },
            ]}>
            <Feather name="alert-circle" size={24} color="white" />
          </View>
          <View>
            <Text style={styles.title}>Outstanding</Text>
            <Text style={styles.amount}>
              {formatAmount('₹130.00').main}
              <Text style={styles.decimal}>
                .{formatAmount('₹130.00').decimal}
              </Text>
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  borderedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth:1,
    borderColor: '#F0EFF4', // Lighter gray
    backgroundColor: '#FFFFFF',
  },
  divider: {
    width: 1, // Thinner divider
    backgroundColor: '#F0EFF4', // Lighter gray like the border
    height: '100%',
  },
  salesSection: {
    flex: 1, // Equal width for both sections
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15, // Keeps text and icons aligned properly
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  amount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  decimal: {
    fontSize: 14, // Smaller font size for decimal
    color: '#666', // Lighter gray for better visibility
  },
});

export default SalesSummary;
