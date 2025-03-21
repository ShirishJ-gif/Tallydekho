import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';

const Header = ({}) => {
  const navigation = useNavigation();

  const handleback = () => {
    navigation.navigate('dashboard');
    // navigation.goBack();
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={handleback} activeOpacity={0.7}>
        <Feather name="chevron-left" size={30} color="#898E9A" />
      </TouchableOpacity>
      <Text style={styles.headerText}>Sales</Text>
      <Feather name="menu" size={24} color="#898E9A" />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 8,
  },
});

export default Header;
