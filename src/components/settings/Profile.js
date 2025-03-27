import React, {useState} from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';
import Header from '../common/Header';

const Profile = ({navigation}) => {
 
  return (
    <View style={styles.container}>
      <Header
        title="Profile"
        leftIcon="chevron-left"
        rightIcon="log-out"
        onLeftPress={() => navigation.goBack()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FC',
  },
});

export default Profile;
