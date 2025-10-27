import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const {width: screenWidth} = Dimensions.get('window');

const DashboardHeader = () => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const navigation = useNavigation();

  const companies = [
    {
      id: '1',
      name: 'Company XYZ Private Limited ',
      logo: require('../../assets/logo.png'),
    },
    {id: '2', name: 'Tally Dekho', logo: require('../../assets/logo.png')},
    {id: '3', name: 'Company ABC', logo: require('../../assets/logo.png')},
  ];

  const [selectedCompany, setSelectedCompany] = useState(companies[1]);

  const toggleDropdown = () => setDropdownVisible(!dropdownVisible);

  const selectCompany = company => {
    setSelectedCompany(company);
    setDropdownVisible(false);
  };

  return (
    <View style={styles.header}>
      {/* Company Selector */}
      <View style={styles.logoContainer}>
        <TouchableOpacity onPress={toggleDropdown} style={styles.logoWrapper}>
          <Text style={styles.appName}>
            {selectedCompany.name}
          </Text>
          <Icon name="chevron-down" size={22} color="#898E9A" />
        </TouchableOpacity>

        {dropdownVisible && (
          <View style={styles.dropdown}>
            <FlatList
              data={companies}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => selectCompany(item)}>
                  <Text style={styles.dropdownText}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </View>

      {/* Right side icons */}
      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('notification')}>
          <Icon name="bell" size={24} color="#898E9A" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('settings')}>
          <Icon
            name="menu"
            size={24}
            color="#898E9A"
            style={styles.iconSpacing}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 5,
  },

  // Common dropdown
  dropdown: {
    position: 'absolute',
    top: 45,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingVertical: 5,
    zIndex: 10,
    elevation: 5,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownText: {
    fontSize: 14,
    color: Colors.black,
  },

  // Company container
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Colors.white,
    flex:1
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  appName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.black,
    marginRight: 8,
  },

  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginLeft: 15,
  },
});

export default DashboardHeader;