import React, {useState, useCallback, useEffect} from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Text,
} from 'react-native';

import Icon from 'react-native-vector-icons/Feather';
import DashboardHeader from '../components/dashboard/Header';
import useBackHandler from '../hooks/useBackHandler';
import DashboardContent from '../components/dashboardPerfect/DashboardContent';
import SearchDropdown from '../components/dashboardPerfect/SearchDropdown';
import BottomNav from '../components/common/NavBar';
import VoiceHandler from '../components/dashboardPerfect/VoiceHandler';
import {allItems} from '../utils/Constants';
// import Header from '../components/common/Header';
// import DashboardHeader from '../components/dashboard/Header';
// import BottomNav from '../components/common/NavBar';
// import SearchDropdown from './SearchDropdown';
// import DashboardContent from './DashboardContent';
// import useBackHandler from '../hooks/useBackHandler';
// import VoiceHandler from './VoiceHandler';

// import {allItems} from '../utils/Constants';

const DashboardPerfect = ({navigation}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const validWords = allItems.map(item => item.name.toLowerCase());

  useBackHandler(navigation);

  const {toggleListening, handleVoiceInput, voiceSetup, voiceCleanup} =
    VoiceHandler({
      isListening,
      setIsListening,
      setSearchQuery,
      setIsSearching,
      validWords,
    });

  useEffect(() => {
    voiceSetup();
    return voiceCleanup;
  }, []);

  const SearchHeader = () => (
    <Header
      title="Search"
      leftIcon="chevron-left"
      style={{paddingVertical: 0}}
      onLeftPress={() => {
        if (isSearching) {
          setIsSearching(false);
          setSearchQuery('');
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
            value={searchQuery}
            onChangeText={text => {
              setSearchQuery(text);
              setIsSearching(text.length > 2);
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
              color={isListening ? 'red' : '#999'}
              style={styles.micIcon}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={isSearching ? styles.searchingcontainer : styles.container}>
        {isSearching ? (
          <SearchDropdown searchQuery={searchQuery} />
        ) : (
          <DashboardContent navigation={navigation} />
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
  searchInput: {flex: 1, paddingHorizontal: 8, color: '#000'},
  micIcon: {marginHorizontal: 10},
});

export default DashboardPerfect;
