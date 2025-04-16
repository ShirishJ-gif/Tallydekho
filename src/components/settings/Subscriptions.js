// import React, {useState} from 'react';
// import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import Colors from '../../utils/Colors';

// const SubscriptionScreen = ({navigation}) => {
//   const handleBack = () => {
//     navigation.goBack();
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleBack}>
//           <Icon name="chevron-left" size={24} color="#6F7C97" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Subscriptions</Text>
//         <View style={{width: 24}} />
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.backgroundColorPrimary,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     backgroundColor: Colors.white,
//   },
//   headerTitle: {
//     flex: 1,
//     textAlign: 'center',
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#1F2937',
//   },
// });

// export default SubscriptionScreen;

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import Header from '../common/Header';
import Colors from '../../utils/Colors';

// Sample data for dynamic rendering (can be fetched from an API or state)
const planData = {
  type: 'Free User',
  validUntil: '25/02/2025',
  renewDate: '02/02/2025',
  profileImage: 'https://randomuser.me/api/portraits/women/6.jpg',
  featureImage: 'https://randomuser.me/api/portraits/women/2.jpg',
};

const SubscriptionScreen = ({navigation}) => {
  // Handle navigation to settings or report screen
  const handleUpgrade = () => {
    // Add navigation logic here (e.g., navigate to upgrade screen)
    console.log('Navigate to Upgrade Screen');
  };

  const handleReport = () => {
    // Add logic to download or view report
    console.log('Download Report');
  };

  const handleManageReminders = () => {
    // Add navigation logic here (e.g., navigate to reminders screen)
    console.log('Navigate to Manage Reminders');
  };

  return (
    <>
      <Header title={'Subscriptions'} leftIcon={'chevron-left'} />
      <ScrollView style={styles.container}>
        {/* User Plan Section with improved layout */}
        <View
          style={styles.planCard}
          accessible={true}
          accessibilityLabel="User Plan Details">
          <Image
            style={styles.profileIcon}
            source={{uri: planData.profileImage}}
            accessible={true}
            accessibilityLabel="Profile Icon"
          />
          <View style={styles.planInfo}>
            <Text style={styles.planText}>{planData.type}</Text>
            <Text style={styles.validText}>
              Valid until {planData.validUntil}
            </Text>
          </View>
          <Pressable
            style={styles.upgradeButton}
            onPress={handleUpgrade}
            accessible={true}
            accessibilityRole="button">
            <Text style={styles.upgradeText}>Upgrade to Premium +</Text>
          </Pressable>
          <Text style={styles.renewText}>
            Your plan auto-renews on {planData.renewDate}.{' '}
            <Text
              style={styles.linkText}
              onPress={() => navigation.navigate('Settings')}>
              Click to manage settings
            </Text>
            .
          </Text>
        </View>

        {/* Credits Section with dynamic touch handling */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Credits</Text>
          <Pressable
            style={styles.subSection}
            onPress={handleManageReminders}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Manage Reminders and Purchase Credits">
            <View>
              <Text>Manage Reminders</Text>
              <Text>Purchase Credits For Sending Reminders</Text>
            </View>
            <Text style={styles.chevron}>{'>'}</Text>
          </Pressable>
        </View>

        {/* Credit Consumption History Section */}
        <View style={styles.section}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Credit consumption history.</Text>
            <Pressable
              onPress={handleReport}
              accessible={true}
              accessibilityRole="button">
              <Text style={styles.downloadText}>Report</Text>
            </Pressable>
          </View>
          <View
            style={styles.featureCard}
            accessible={true}
            accessibilityLabel="Feature Benefits">
            <Image
              style={styles.featureIcon}
              source={{uri: planData.featureImage}}
              accessible={true}
              accessibilityLabel="Feature Icon"
            />
            <View style={styles.featureList}>
              <Text style={{color: '#fff'}}>Advanced Financial Reports</Text>
              <Text style={{color: '#fff'}}>Automated Tax Calculations</Text>
              <Text style={{color: '#fff'}}>Priority Customer Support</Text>
            </View>
            <Pressable
              style={styles.upgradeButton}
              onPress={handleUpgrade}
              accessible={true}
              accessibilityRole="button">
              <Text style={styles.upgradeText}>Upgrade to Premium +</Text>
            </Pressable>
            <Text style={styles.renewText}>
              Your plan auto-renews on {planData.renewDate}.{' '}
              <Text
                style={styles.linkText}
                onPress={() => navigation.navigate('Settings')}>
                Click to manage settings
              </Text>
              .
            </Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: Colors.backgroundColorPrimary},
  planCard: {
    backgroundColor: '#1a3c34',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  profileIcon: {width: 50, height: 50, borderRadius: 25, marginBottom: 10},
  planInfo: {alignItems: 'center', marginBottom: 10},
  planText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  validText: {color: '#fff', fontSize: 14, textAlign: 'center'},
  upgradeButton: {
    backgroundColor: '#ffd700',
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
    width: '80%',
  },
  upgradeText: {color: '#000', fontWeight: 'bold', textAlign: 'center'},
  renewText: {color: '#fff', fontSize: 12, textAlign: 'center'},
  linkText: {color: '#00ff00', textDecorationLine: 'underline'},
  section: {marginVertical: 10},
  sectionTitle: {fontSize: 16, fontWeight: 'bold', marginBottom: 10},
  subSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  chevron: {fontSize: 18, color: '#6F7C97'},
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  downloadText: {color: '#00ff00', fontWeight: 'bold'},
  featureCard: {
    backgroundColor: '#1a3c34',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  featureIcon: {width: 50, height: 50, marginBottom: 10},
  featureList: {marginBottom: 10, alignItems: 'center'},
});

export default SubscriptionScreen;
