import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, StyleSheet} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {BackHandler} from 'react-native';

import BottomNav from '../components/common/NavBar';

import AccountList from '../components/ledger/AccountList';
import Header from '../components/common/Header';
import Colors from '../utils/Colors';

const Ledger = ({navigation}) => {
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        navigation.reset({
          index: 0,
          routes: [{name: 'dashboard'}],
        });
        return true; // Prevent default back action
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [navigation]),
  );

  const [selectedTab, setSelectedTab] = useState('7D'); // Default selected tab

  return (
    <>
      {/* <Header /> */}
      <Header
        title="Ledgers"
        // leftIcon="chevron-left"
        // onLeftPress={() => navigation.navigate("dashboard")}
      />
      <View style={styles.container}>
        {/* Tab Filters */}
        <View style={styles.tabContainer}>
          {['7D', '1M', '3M', '6M'].map(tab => (
            <TouchableOpacity
              key={tab}
              style={selectedTab === tab ? styles.activeTab : styles.tab}
              onPress={() => setSelectedTab(tab)}>
              <Text
                style={
                  selectedTab === tab ? styles.activeTabText : styles.tabText
                }>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <AccountList></AccountList>
      </View>
      <BottomNav />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    marginTop: 10,
    paddingHorizontal: 16,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#EDEFF2',
    borderRadius: 10,
    padding: 4,
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  tabText: {
    color: '#888',
    fontWeight: '500',
  },
  activeTabText: {
    color: Colors.black,
    fontWeight: 'bold',
  },
});

export default Ledger;
