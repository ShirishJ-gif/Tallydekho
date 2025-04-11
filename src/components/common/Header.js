import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import {TextRegular, TextSemibold} from '../../utils/CustomText';
import Colors from '../../utils/Colors';

const Header = ({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  style,
}) => {
  const navigation = useNavigation();

  return (
    <View style={[styles.header, style]}>
      <TouchableOpacity
        onPress={onLeftPress ? onLeftPress : () => navigation.goBack()}>
        <Feather name={leftIcon} size={24} color="#8F939E" />
      </TouchableOpacity>

      {/* <Text style={styles.headerTitle}>{title}</Text> */}
      <TextSemibold
        style={styles.headerTitle}
        fontSize={18}
        color={'494D58'}
        fontWeight="600">
        {title}
      </TextSemibold>

      <View style={styles.rightIconContainer}>
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress}>
            <Feather name={rightIcon} size={24} color="#8F939E" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  headerTitle: {
    // fontSize: 18,
    // fontWeight: '600',
    textAlign: 'center',
    // color: Colors.primaryTitle,
    flex: 1, // Keeps the title centered
  },
  rightIconContainer: {
    width: 30, // Reserves space to prevent shifting
    alignItems: 'flex-end',
  },
});

export default Header;
