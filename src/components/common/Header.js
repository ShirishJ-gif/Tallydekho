import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {TextSemibold} from '../../utils/CustomText';
import Colors from '../../utils/Colors';

const iconSets = {
  Feather,
  Ionicons,
  // Add other icon sets here if needed
};

const Header = ({
  title,
  leftIcon,
  leftIconType = 'Feather',
  rightIcon,
  rightIconType = 'Feather',
  onLeftPress,
  onRightPress,
  rightIconColor = '#8F939E',
  leftIconColor = '#8F939E',
  style,
  hideBottomBorder = false, // New prop
}) => {
  const navigation = useNavigation();

  const LeftIconComponent = iconSets[leftIconType] || Feather;
  const RightIconComponent = iconSets[rightIconType] || Feather;

  return (
    <View
      style={[
        styles.header,
        !hideBottomBorder && styles.headerBorder, // Conditionally apply border
        style,
      ]}>
      <TouchableOpacity
        onPress={onLeftPress ? onLeftPress : () => navigation.goBack()}>
        <LeftIconComponent name={leftIcon} size={24} color={leftIconColor} />
      </TouchableOpacity>

      <TextSemibold
        style={styles.headerTitle}
        fontSize={18}
        color={'#494D58'}
        fontWeight="600">
        {title}
      </TextSemibold>

      <View style={styles.rightIconContainer}>
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress}>
            <RightIconComponent
              name={rightIcon}
              size={24}
              color={rightIconColor}
            />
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
  headerBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    textAlign: 'center',
    flex: 1,
  },
  rightIconContainer: {
    width: 30,
    alignItems: 'flex-end',
  },
});

export default Header;
