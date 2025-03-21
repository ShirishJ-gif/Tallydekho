import React from 'react';
import {View, Text, Image, ScrollView} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SyncScrollable = () => {
  return (
    <ScrollView
      style={styles.scrollContainer}
      showsVerticalScrollIndicator={false}>
      {/* Sync Notification with Horizontal Scrolling */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {[1, 2, 3, 4].map((item, index) => (
          <View key={index} style={styles.syncBanner}>
            <Image
              source={require('../../assets/logo.png')}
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
        ))}
      </ScrollView>
    </ScrollView>
  );
};

const styles = {
  scrollContainer: {flex: 1, marginTop: 10},
  syncBanner: {
    backgroundColor: '#009688',
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10, // Added margin for spacing in horizontal scroll
    width: 350, // Ensures proper horizontal scrolling
  },
  syncLogo: {width: 24, height: 24, marginRight: 10},
  syncTextContainer: {flex: 1},
  syncText: {color: '#fff', fontWeight: 'bold'},
  syncSubText: {color: '#fff'},
};

export default SyncScrollable;
