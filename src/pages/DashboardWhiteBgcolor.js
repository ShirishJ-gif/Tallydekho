import React, {useState, useCallback} from 'react';
import {
  View,
  Modal,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {Calendar} from 'react-native-calendars';
import {BackHandler} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import BottomNav from '../components/common/NavBar';
import OverviewCard from '../components/dashboard/OverviewCard';
import NetCashCard from '../components/dashboard/NetCashCard';
import {categoryColors} from '../utils/Constants';
import Feather from 'react-native-vector-icons/Feather';
import DateRangeSelector from '../components/dashboard/DateRangeSelector';
import Header from '../components/dashboard/Header';

const DashboardNew = ({navigation}) => {
  const [selectedRange, setSelectedRange] = useState('7D');

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0],
  ); // Format YYYY-MM-DD
  const [calendarVisible, setCalendarVisible] = useState(false); // Control calendar modal

  const handleNext = () => {
    navigation.navigate('notification');
  };

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.navigate('dashboard');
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

  return (
    <>
      <View style={{backgroundColor: '#fff', padding: 16, paddingTop: 20}}>

      <Header></Header>
        {/* <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logoWrapper}>
              <Image
                source={require('../assets/logo.png')}
                style={styles.logoImage}
              />
              <Text style={styles.appName}>Tally Dekho</Text>
              <Icon
                name="chevron-down"
                size={24}
                color="#898E9A"
                style={styles.chevronIcon}
              />
            </View>
          </View>
          <View style={styles.iconContainer}>
            <TouchableOpacity onPress={handleNext}>
              <Icon name="bell" size={24} color="#898E9A" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('settings')}>
              <Icon
                name="menu"
                size={24}
                color="#898E9A"
                style={styles.iconSpacing}
              />
            </TouchableOpacity>
          </View>
        </View> */}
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
            placeholderTextColor="#000"
          />
          <Icon name="mic" size={20} color="#999" style={styles.micIcon} />
        </View>
      </View>

      {/* Search Bar */}

      <View style={styles.container}>
        {/* Header */}

        {/* Time Range Selector (Fixed Position Above Cards) */}
        {/* <ScrollView >
        <SyncScrollable></SyncScrollable> */}
        {/* Scrollable Section */}
        <ScrollView
          style={styles.scrollContainer}
          showsVerticalScrollIndicator={false}>
          <View style={styles.syncBanner}>
            <Image
              source={require('../assets/logo.png')}
              style={styles.syncLogo}
            />
            <View style={styles.syncTextContainer}>
              <Text style={styles.syncText}>Sync your account with Tally!</Text>
              <Text style={styles.syncSubText}>
                Sync for seamless management
              </Text>
            </View>
            <Icon name="chevron-right" size={24} color="#fff" />
          </View>

          {/* Overview Section */}
          <View>
            {/* Overview Section */}
            <TouchableOpacity
              onPress={() => setCalendarVisible(true)}
              style={styles.overviewRow}>
              <Text style={styles.sectionTitle}>Overview</Text>
              <View style={styles.infoContainer}>
                <Icon name="calendar" size={20} color="#898E9A" />
                <Text style={styles.infoText}>{selectedDate}</Text>

                {/* Show selected date */}
                <Icon name="chevron-down" size={20} color="#898E9A" />
              </View>
            </TouchableOpacity>

            {/* Date Picker */}
          </View>
          <DateRangeSelector onRangeChange={setSelectedRange} />

          {/* FlatList wrapped in View to prevent nested scrolling */}
          <View style={{flexGrow: 1}}>
            <FlatList
              data={data}
              removeClippedSubviews={false}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <OverviewCard
                  title={item.title}
                  amount={item.amount}
                  percentage={item.percentage}
                  color={item.color}
                  categories={item.categories}
                  icon={item.icon}
                  categoryColors={categoryColors}
                  onPress={() => {
                    if (index === 0) navigation.navigate('expenses');
                    else if (index === 1) navigation.navigate('sales');
                    else if (index === 2) navigation.navigate('purchases');
                  }}
                />
              )}
              scrollEnabled={false}
            />
          </View>

          <NetCashCard />
        </ScrollView>

        {/* Bottom Navigation */}
      </View>
      <Modal visible={calendarVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Date</Text>
            <Calendar
              onDayPress={day => {
                setSelectedDate(day.dateString);
                setCalendarVisible(false);
              }}
              markedDates={{
                [selectedDate]: {selected: true, selectedColor: '#16C47F'},
              }}
            />
            <TouchableOpacity
              onPress={() => setCalendarVisible(false)}
              style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <BottomNav></BottomNav>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f5f5f5', padding: 16},
  // header: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  //   backgroundColor: '#fff',
  // },
  chevronIcon: {marginLeft: 8},
  iconContainer: {flexDirection: 'row', alignItems: 'center'},
  iconSpacing: {marginLeft: 15},
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: '#F0EFF4',
    marginTop: 14,
  },
  overviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  infoText: {
    marginHorizontal: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#555',
  },
  // logoContainer: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   borderWidth: 1,
  //   borderColor: '#F0EFF4',
  //   borderRadius: 8,
  // },
  // logoWrapper: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   backgroundColor: '#fff',
  //   paddingHorizontal: 5,
  //   paddingVertical: 5,
  //   borderRadius: 8,
  //   borderWidth: 1,
  //   borderColor: 'transparent',
  // },
  // logoImage: {width: 30, height: 30, marginRight: 5},
  // appName: {fontSize: 16, fontWeight: 'bold', color: '#000'},
  searchIcon: {marginRight: 8},
  searchInput: {flex: 1, color: '#000'},
  micIcon: {marginLeft: 16},
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '90%',
  },
  modalTitle: {fontSize: 18, fontWeight: 'bold', marginBottom: 10},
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

  closeButton: {
    marginTop: 10,
    alignItems: 'center',
    backgroundColor: '#16C47F',
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {color: 'white', fontWeight: 'bold'},
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    marginLeft: 10,
  },
});

export default DashboardNew;
