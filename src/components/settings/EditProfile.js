import React, {useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Avatar, Card, IconButton} from 'react-native-paper';

import Header from '../common/Header';
import Colors from '../../utils/Colors';

const EditProfile = ({navigation}) => {
  return (
    <>
      <Header
        title=" Edit Profile"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        {/* Profile Card */}
        <Card style={styles.profileCard}>
          <View style={styles.profileContent}>
            <View style={styles.avatarWrapper}>
              <Avatar.Image
                size={80}
                source={{
                  uri: 'https://randomuser.me/api/portraits/women/3.jpg',
                }}
              />
            </View>

            <Text style={styles.name}>Adam Juan</Text>
            <Text style={styles.phone}>+1 (9)3942894290</Text>
            <Text style={styles.email}>adam@gmail.com</Text>
          </View>
        </Card>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FC',
    alignItems: 'center',
    paddingTop: 20,
  },
  profileCard: {
    width: '90%',
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },
  profileContent: {
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  phone: {
    fontSize: 14,
    color: '#6e6e6e',
    marginTop: 4,
  },
  email: {
    fontSize: 14,
    color: '#6e6e6e',
  },
  avatarWrapper: {
    position: 'relative',
    width: 80,
    height: 80,
  },
});

export default EditProfile;
