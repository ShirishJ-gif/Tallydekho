import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BottomNav from '../components/common/NavBar';
import {useNavigation} from '@react-navigation/native';

const notifications = [
  {
    id: '1',
    title: 'Budget Overspend Warning',
    description:
      "⚠️ Budget Alert: You've exceeded your monthly marketing budget by ₹2,000.",
    time: '5 mins ago',
    tag: 'Warning',
    color: '#FFA500',
    button: 'Adjust plan',
    category: 'Transactions',
  },
  {
    id: '2',
    title: 'Daily Summary Alert',
    description:
      "Your daily financial summary is ready! 📊 Tap to review today's income, expenses, and cash flow.",
    time: '12:02 PM',
    tag: 'Urgent',
    color: '#FF3B30',
    category: 'Analytics',
  },
  {
    id: '3',
    title: 'Goal Progress Update',
    description:
      "Great News! 🎉 You're 75% closer to your savings goal for this month. Keep up the momentum!",
    time: 'Jan 20, 2025',
    color: '#4CAF50',
    category: 'All',
  },
];

const TABS = ['All', 'Transactions', 'Analytics'];

const NotificationItem = React.memo(({item}) => (
  <View style={styles.notificationContainer}>
    <View style={[styles.icon, {backgroundColor: item.color}]}>
      <Icon name="notifications" size={24} color="#FFF" />
    </View>
    <View style={styles.notificationContent}>
      <View style={styles.titleRow}>
        <Text style={styles.notificationTitle}>{item.title}</Text>
        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>
      <Text style={styles.notificationText}>{item.description}</Text>
      {item.button && (
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.buttonText}>{item.button}</Text>
        </TouchableOpacity>
      )}
    </View>
  </View>
));

const NotificationsScreen = () => {
  const navigation = useNavigation();
  const [selectedTab, setSelectedTab] = useState('All');

  const handleBack = () => {
    navigation.goBack();
  };

  const filteredNotifications =
    selectedTab === 'All'
      ? notifications
      : notifications.filter(item => item.category === selectedTab);

  return (
    <>
      <View style={styles.container}>
        {/* Header with Back Button */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={handleBack}
            activeOpacity={0.7}
            style={styles.backButton}>
            <Icon name="chevron-left" size={30} color="#000" />
          </TouchableOpacity>
          <Text style={styles.header}>Notifications</Text>
        </View>

        {/* Tabs Section */}
        <View style={styles.tabContainer}>
          {TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setSelectedTab(tab)}
              style={styles.tab}>
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab && styles.selectedTabText,
                ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>Today</Text>

        {/* Notifications List */}
        <FlatList
          data={filteredNotifications}
          keyExtractor={item => item.id}
          renderItem={({item}) => <NotificationItem item={item} />}
          removeClippedSubviews={false} // Prevents unnecessary component removal
          // initialNumToRender={5} // Controls how many items render initially
          // maxToRenderPerBatch={5} // Limits rendering batches to prevent UI crashes
        />
      </View>
      <BottomNav />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 20,
  },
  /* Header */
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 0,
    zIndex: 10,
  },
  /* Tabs */
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
    paddingBottom: 5,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  tabText: {
    fontSize: 14,
    color: 'grey',
  },
  selectedTabText: {
    color: 'black',
    fontWeight: 'bold',
  },
  /* Section Title */
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  /* Notification Styling */
  notificationContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  notificationContent: {
    flex: 1,
  },
  /* Title & Time in Same Row */
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
  notificationText: {
    fontSize: 14,
    color: '#666',
    marginVertical: 5,
  },
});

export default NotificationsScreen;
