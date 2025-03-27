import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';

const Header = ({
  title,
  leftIcon = 'chevron-left',
  rightIcon, // optional
  onLeftPress,
  onRightPress,
}) => {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onLeftPress || navigation.goBack}>
        <Feather name={leftIcon} size={24} color="#8F939E" />
      </TouchableOpacity>

      <Text style={styles.headerTitle}>{title}</Text>

      {/* Conditionally render right icon only if it's provided */}
      {rightIcon && (
        <TouchableOpacity onPress={onRightPress}>
          <Feather name={rightIcon} size={24} color="#8F939E" />
        </TouchableOpacity>
      )}
    </View>
  );
};


const styles = StyleSheet.create({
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
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
    color: '#494D58',
  },
});

export default Header;
