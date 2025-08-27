import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {BackHandler} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import NetCashCard from '../components/dashboard/NetCashCard';
import {allItems, categoryColors} from '../utils/Constants';
import Feather from 'react-native-vector-icons/Feather';
import DateRangeSelector from '../components/dashboard/DateRangeSelector';
import DashboardHeader from '../components/dashboard/Header';
import SyncScrollable from '../components/dashboard/SyncScrollable';
import Header from '../components/common/Header';
import CustomCalendar from '../components/common/Calender';
import Colors from '../utils/Colors';
import SwipeableCards from '../components/common/SwipeableCards';
import FinancialMetricsCards from '../components/common/FinancialMetricsCards';
import RecentActivity from '../components/dashboard/RecentActivity';

const Dashboard = ({navigation}) => {
  const [selectedRange, setSelectedRange] = useState('7D');

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.navigate('MainTabs');
        }
        return false; // Allow default behavior if no navigation back is possible
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => backHandler.remove(); // Correct cleanup
    }, [navigation]),
  );

  const data = [
    {
      index: '0',
      title: 'Expenses',
      amount: '₹130.00',
      // percentage: 50,
      color: '#FF5733',
      categories: ['Direct', 'Indirect'],
      icon: 'trending-down',
    },
    {
      index: '1',
      title: 'Sales',
      amount: '₹130.00',
      // percentage: 75,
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
      // percentage: 30,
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

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const filteredItems = searchQuery
    ? allItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : [];

  const SearchHeader = () => (
    <Header
      hideBottomBorder
      title="Search"
      leftIcon="chevron-left"
      style={{paddingVertical: 4}}
      onLeftPress={() => {
        if (isSearching) {
          setIsSearching(false); // Exit search mode
          setSearchQuery(''); // Clear the search query
        } else {
          navigation.navigate('MainTabs', {screen: 'dashboard'});
        }
      }}
    />
  );

  const onButtonPress = item => {
    switch (item.type.toLowerCase()) {
      case 'stock':
        navigation.navigate('stocks');
        break;
      case 'ledger':
        navigation.navigate('ledger');
        break;
      case 'narration':
        navigation.navigate('invoice2');
        break;
      default:
        console.warn(`No screen found for type: ${item.type}`);
        break;
    }
  };

  return (
    <>
      <View
        style={{backgroundColor: Colors.white, padding: 10, paddingTop: 20}}>
        {isSearching ? <SearchHeader /> : <DashboardHeader />}

        <View style={styles.searchContainer}>
          <Icon
            name="search"
            size={20}
            color="#999"
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Search for recent transactions..."
            style={styles.searchInput}
            placeholderTextColor="#8F939E"
            value={searchQuery}
            // onFocus={() => setIsSearching(true)}
            onFocus={() => {}} // Prevent setting isSearching to true on focus
            onBlur={() => !searchQuery && setIsSearching(false)}
            onChangeText={text => {
              setSearchQuery(text);
              setIsSearching(text.length > 2);
            }}
          />
          {/* <Icon name="mic" size={20} color="#898E9A" style={styles.micIcon} /> */}
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={isSearching ? styles.searchingcontainer : styles.container}>
          {/* Conditional Rendering: Show Search Results or Dashboard */}
          {isSearching ? (
            <FlatList
              data={filteredItems}
              removeClippedSubviews={false}
              scrollEnabled={false}
              keyExtractor={item => item.id.toString()}
              style={styles.dropdown}
              renderItem={({item}) => (
                <View style={styles.dropdownItem}>
                  <Text style={styles.dropdownText}>{item.name}</Text>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => onButtonPress(item)}>
                    <Text style={styles.buttonText}>{item.type}</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          ) : (
            <>

              <SyncScrollable />

              <View style={styles.swipeableCardsContainer}>
                <SwipeableCards
                  showPercentage={false}
                  removeHorizontalPadding={true}
                />
              </View>

              {/* <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                <Text style={styles.sectionTitle}>Overview</Text>
                <TouchableOpacity>
                  <CustomCalendar />
                </TouchableOpacity>
              </View> */}

              <DateRangeSelector onRangeChange={setSelectedRange} />
              <FinancialMetricsCards />
              <NetCashCard />
              <RecentActivity />
            </>
          )}
        </View>
      </ScrollView>

      {!isSearching}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    padding: 8,
  },
  searchingcontainer: {flex: 1, backgroundColor: Colors.white, padding: 16},
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    borderRadius: 8,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 14,
  },
  searchIcon: {marginRight: 8},
  searchInput: {flex: 1, color: Colors.black},
  micIcon: {marginLeft: 16},

  dropdown: {
    position: 'absolute',
    top: 1,
    left: 1,
    right: 1,
    backgroundColor: '#F7F9FC',
    borderRadius: 8,
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#16C47F',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 14,
  },
  swipeableCardsContainer: {
    marginTop: 10,
    marginBottom: 10,
    paddingHorizontal: 8, // Match Dashboard's container padding
  },
});

export default Dashboard;
