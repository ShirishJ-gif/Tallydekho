import React from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import OverviewCard from '../dashboard/OverviewCard';
import NetCashCard from '../dashboard/NetCashCard';

import DateRangeSelector from '../dashboard/DateRangeSelector';
import {categoryColors} from '../../utils/Constants';
import CustomCalendar from '../../pages/Calender';
import SyncScrollable from '../dashboard/SyncScrollable';

const dummyData = [
  {
    index: '0',
    title: 'Expenses',
    amount: '₹130.00',
    percentage: 50,
    color: '#FF5733',
    categories: ['Direct', 'Indirect'],
    icon: 'trending-down',
  },
  {
    index: '1',
    title: 'Sales',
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
  {
    index: '2',
    title: 'Purchases',
    amount: '₹130.00',
    percentage: 30,
    color: '#8BC34A',
    categories: [
      'Raw Materials',
      'Packaging Supplies',
      'Others',
      'Inventory Restocking',
      'Vendor Services',
    ],
    icon: 'shopping-bag',
  },
];

const DashboardContent = ({navigation}) => {
  return (
    // <ScrollView
    //   style={styles.scrollContainer}
    //   showsVerticalScrollIndicator={false}>
    //   <View style={styles.syncBanner}>
    //     <Image source={require('../../assets/logo.png')} style={styles.syncLogo} />
    //     <View style={styles.syncTextContainer}>
    //       <Text style={styles.syncText}>Sync your account with Tally!</Text>
    //       <Text style={styles.syncSubText}>Sync for seamless management</Text>
    //     </View>
    //     {/* <Icon name="chevron-right" size={24} color="#fff" /> */}
    //   </View>

    <ScrollView>
      <SyncScrollable></SyncScrollable>

      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Overview</Text>
        <TouchableOpacity>
          <CustomCalendar />
        </TouchableOpacity>
      </View>

      <DateRangeSelector onRangeChange={() => {}} />

      <FlatList
        data={dummyData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <OverviewCard
            title={item.title}
            amount={item.amount}
            percentage={item.percentage}
            color={item.color}
            categories={item.categories}
            icon={item.icon}
            categoryColors={categoryColors}
            onPress={() => {
              navigation.navigate(item.title.toLowerCase(), {data: item});
            }}
          />
        )}
        scrollEnabled={false}
      />

      <NetCashCard />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {flex: 1, marginTop: 10},
  syncBanner: {
    backgroundColor: '#07624C',
    padding: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  syncLogo: {width: 24, height: 24, marginRight: 10},
  syncTextContainer: {flex: 1},
  syncText: {color: '#fff', fontWeight: 'bold'},
  syncSubText: {color: '#fff'},
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  sectionTitle: {fontSize: 18, fontWeight: 'bold', color: '#494D58'},
});

export default DashboardContent;
