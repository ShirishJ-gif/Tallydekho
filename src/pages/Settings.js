import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, FlatList} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import BottomNav from '../components/common/NavBar';
import {useNavigation} from '@react-navigation/native';
import Colors from '../utils/Colors';

const settingsData = [
  {
    title: 'Account',
    data: [
      {id: '1', icon: 'user', name: 'Profile', screen: 'profile'},
      {
        id: '2',
        icon: 'layers',
        name: 'Subscription And Plan Management',
        screen: 'subscriptions',
      },
      {
        id: '3',
        icon: 'clock',
        name: 'Purchase History',
        screen: 'purchaseHistory',
      },
    ],
  },
  {
    title: 'Configurations',
    data: [
      {
        id: '4',
        icon: 'file-text',
        name: 'Invoice & Quotations',
        screen: 'Invoice&Quotation',
      },
      {
        id: '5',
        icon: 'clock',
        name: 'Payment Reminder',
        screen: 'paymentReminder',
      },
      {
        id: '6',
        icon: 'settings',
        name: 'Integrations',
        screen: 'scanner',
      },
    ],
  },
  {
    title: 'Security & Information',
    data: [
      {id: '7', icon: 'lock', name: 'Access', screen: 'voice'},
      {id: '8', icon: 'help-circle', name: 'Help', screen: 'help'},
      {
        id: '9',
        icon: 'download',
        name: 'Data & Export',
        screen: 'dataExport',
      },
    ],
  },
];

const SettingsScreen = () => {
  const navigation = useNavigation();

  const handleNavigation = screenName => {
    navigation.navigate(screenName);
  };

  return (
    <>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('MainTabs')}>
          <Icon name="chevron-left" size={24} color="#6F7C97" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{width: 24}} />
      </View>

      <View style={styles.container}>
        <FlatList
          data={settingsData}
          removeClippedSubviews={false}
          keyExtractor={item => item.title}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({item}) => (
            <View>
              <Text style={styles.sectionTitle}>{item.title}</Text>
              <View style={styles.cardContainer}>
                {item.data.map((option, index) => (
                  <TouchableOpacity
                    key={option.id}
                    style={[
                      styles.card,
                      index !== item.data.length - 1 && styles.cardWithBorder,
                    ]}
                    onPress={() => handleNavigation(option.screen)}>
                    <View style={styles.iconWrapper}>
                      <Icon name={option.icon} size={22} color="#6F7C97" />
                    </View>
                    <Text style={styles.cardText}>{option.name}</Text>
                    <Icon name="chevron-right" size={20} color="#6F7C97" />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    paddingHorizontal: 8,
    paddingTop: 4,
    paddingBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
    color: Colors.primaryTitle,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 10,
    color: Colors.primaryTitle,
  },
  cardContainer: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    // borderBottomColor: 'red',
  },
  cardWithBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    // backgroundColor: '#F4F5FA',
    // borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  cardText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.secondaryText,
  },
  separator: {
    height: 5,
  },
});

export default SettingsScreen;
