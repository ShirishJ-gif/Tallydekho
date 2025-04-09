import React, {useState, useCallback, useEffect} from 'react';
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
import {PermissionsAndroid, Platform} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {BackHandler} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import BottomNav from '../components/common/NavBar';
import OverviewCard from '../components/dashboard/OverviewCard';
import NetCashCard from '../components/dashboard/NetCashCard';
import {allItems, categoryColors} from '../utils/Constants';
import Feather from 'react-native-vector-icons/Feather';
import DateRangeSelector from '../components/dashboard/DateRangeSelector';
import DashboardHeader from '../components/dashboard/Header';
import SyncScrollable from '../components/dashboard/SyncScrollable';
import Header from '../components/common/Header';
import CustomCalendar from './Calender';

let Voice;
try {
  Voice = require('@react-native-community/voice').default;
} catch (e) {
  console.error('Failed to load Voice module:', e);
}
const DashboardNew = ({navigation}) => {
  const [selectedRange, setSelectedRange] = useState('7D');

  const handleNext = () => {
    navigation.navigate('notification');
  };

  // useEffect(() => {
  //   if (searchText) {
  //     setSearchQuery(searchText); // Sync searchQuery with searchText
  //     setIsSearching(true); // Open the dropdown
  //   }
  // }, [searchText]);

  const requestMicPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message: 'App needs access to your microphone for voice search.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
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

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const [isListening, setIsListening] = useState(false); // To track mic state

  useEffect(() => {
    Voice.onSpeechStart = () => console.log('🟢 Speech started');
    Voice.onSpeechResults = event => {
      console.log('📢 Speech results:', event.value);
      handleVoiceInput(event.value);
    };
    Voice.onSpeechEnd = () => console.log('🔴 Speech ended');
    Voice.onSpeechError = error => console.error('❗Speech error:', error);

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const validWords = allItems.map(item => item.name.toLowerCase()); // List from API
  // console.log('🟩 Valid words:', validWords);

  //  const handleVoiceInput = text => {
  //    console.log('🎙 Received text:', text);

  //    // Normalize input text
  //    const normalizedText = text.trim().toLowerCase();

  //    const match = validWords.find(
  //      word => word.trim().toLowerCase() === normalizedText,
  //    );

  //    if (match) {
  //      console.log('✅ Valid match found:', match);
  //      // Perform action with matched word
  //    } else {
  //      console.log('❌ No valid match found');
  //    }
  //  };

  const handleVoiceInput = textArray => {
    console.log('🎙 Received text:', textArray);

    const normalizedValidWords = validWords.map(w => w.trim().toLowerCase());

    // const match = textArray.find(text =>
    //   normalizedValidWords.includes(text.trim().toLowerCase()),
    // );

    const match = textArray.find(text =>
      normalizedValidWords.some(word =>
        word.includes(text.trim().toLowerCase()),
      ),
    );

    if (match) {
      console.log('✅ Valid match found:', match);
      setSearchQuery(match); // 🔁 Unified input
      setIsSearching(true); // 🔓 Show dropdown
    } else {
      console.log('❌ No valid match found');
    }
  };

  const toggleListening = async () => {
    if (isListening) {
      await Voice.stop();
      setIsListening(false);
      console.log('🛑 Stopped listening');
    } else {
      const permission = await requestMicPermission();
      if (!permission) {
        console.warn('🚫 Microphone permission not granted');
        return;
      }
      try {
        await Voice.start('en-US');
        setIsListening(true);
        console.log('🎤 Started listening...');
      } catch (error) {
        console.error('❌ Voice start error:', error);
      }
    }
  };

  const filteredItems = searchQuery
    ? allItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : [];

  const SearchHeader = () => (
    <Header
      title="Search"
      leftIcon="chevron-left"
      style={{paddingVertical: 0}}
      onLeftPress={() => {
        if (isSearching) {
          setIsSearching(false); // Exit search mode
          setSearchQuery(''); // Clear the search query
        } else {
          navigation.navigate('dashboard');
        }
      }}
    />
  );

  return (
    <>
      <View style={{backgroundColor: '#fff', padding: 10, paddingTop: 20}}>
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
            value={searchQuery} // ✅ Only use this
            onChangeText={text => {
              setSearchQuery(text);
              setIsSearching(text.length > 2); // Open dropdown only when typing enough
            }}
            onFocus={() => {
              if (searchQuery.length > 2) setIsSearching(true);
            }}
            onBlur={() => {
              if (!searchQuery) setIsSearching(false);
            }}
          />

          <TouchableOpacity onPress={toggleListening}>
            <Icon
              name="mic"
              size={20}
              color={isListening ? 'red' : '#999'} // Change color when listening
              style={styles.micIcon}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={isSearching ? styles.searchingcontainer : styles.container}>
        {/* Conditional Rendering: Show Search Results or Dashboard */}
        {isSearching ? (
          <FlatList
            data={filteredItems}
            removeClippedSubviews={false}
            keyExtractor={item => item.id}
            style={styles.dropdown} // Add this style for dropdown
            renderItem={({item}) => (
              <TouchableOpacity style={styles.dropdownItem}>
                <Text style={styles.dropdownText}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        ) : (
          <>
            {/* Dashboard Content */}

            <ScrollView
              style={styles.scrollContainer}
              showsVerticalScrollIndicator={false}>
              <View style={styles.syncBanner}>
                <Image
                  source={require('../assets/logo.png')}
                  style={styles.syncLogo}
                />
                <View style={styles.syncTextContainer}>
                  <Text style={styles.syncText}>
                    Sync your account with Tally!
                  </Text>
                  <Text style={styles.syncSubText}>
                    Sync for seamless management
                  </Text>
                </View>
                <Icon name="chevron-right" size={24} color="#fff" />
              </View>

              {/* 
            <ScrollView>
            <SyncScrollable></SyncScrollable> */}

              <View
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
              </View>

              <DateRangeSelector onRangeChange={setSelectedRange} />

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
                    // onPress={() => {
                    //   if (index === 0) navigation.navigate('expenses');
                    //   else if (index === 1) navigation.navigate('sales');
                    //   else if (index === 2) navigation.navigate('purchases');
                    // }}

                    onPress={() => {
                      navigation.navigate(item.title.toLowerCase(), {
                        data: item,
                      });
                    }}
                  />
                )}
                scrollEnabled={false}
              />

              <NetCashCard />
            </ScrollView>
          </>
        )}
      </View>

      {!isSearching && <BottomNav />}
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f5f5f5', padding: 16},
  searchingcontainer: {flex: 1, backgroundColor: '#fff', padding: 16},
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    borderRadius: 8,
    padding: 4,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    marginLeft: 10,
    color: '#494D58',
  },
  dropdown: {
    position: 'absolute',
    top: 1,
    left: 1,
    right: 1,
    backgroundColor: '#F7F9FC',
    borderRadius: 8,
  },
  dropdownItem: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#F0eff4',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
});

export default DashboardNew;
