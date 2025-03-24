import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, FlatList} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import BottomNav from '../components/common/NavBar';
import {useNavigation} from '@react-navigation/native';

const settingsData = [
  {
    title: 'Account',
    data: [
      {id: '1', icon: 'user', name: 'Profile', screen: 'ProfileScreen'},
      {
        id: '2',
        icon: 'layers',
        name: 'Subscription And Plant Management',
        screen: 'SubscriptionScreen',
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
        screen: 'InvoiceScreen',
      },
      {
        id: '5',
        icon: 'clock',
        name: 'Payment Reminder',
        screen: 'PaymentReminderScreen',
      },
      {
        id: '6',
        icon: 'settings',
        name: 'Integrations',
        screen: 'IntegrationsScreen',
      },
    ],
  },
  {
    title: 'Security & Information',
    data: [
      {id: '7', icon: 'lock', name: 'Access', screen: 'AccessScreen'},
      {id: '8', icon: 'help-circle', name: 'Help', screen: 'HelpScreen'},
      {
        id: '9',
        icon: 'download',
        name: 'Data & Export',
        screen: 'DataExportScreen',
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
        <TouchableOpacity onPress={() => navigation.goBack()}>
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
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 10,
    paddingTop: 4,
    paddingBottom:20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
    color: '#494D58',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#494D58',
  },
  cardContainer: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomColor: '#E0E0E0',
  },
  cardWithBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0EFF4',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    backgroundColor: '#F4F5FA',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  cardText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#8F939E',
  },
  separator: {
    height: 5,
  },
});

export default SettingsScreen;
