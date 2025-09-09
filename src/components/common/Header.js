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
  hideBottomBorder = false,
  rightIcon2,
  rightIcon2Type = 'Feather',
  onRightPress2,
  rightIcon2Color = '#8F939E',
  rightText = false,
  rightTextStyle,
}) => {
  const navigation = useNavigation();

  const LeftIconComponent = iconSets[leftIconType] || Feather;
  const RightIconComponent = iconSets[rightIconType] || Feather;
  const RightIconComponent2 = iconSets[rightIcon2Type] || Feather;

  // helper for rendering right icons (string = vector-icon, component = svg)
  const renderRightIcon = (icon, IconComponent, color, onPress) => {
    if (!icon) return null;

    if (typeof icon === 'string') {
      // vector icon
      return (
        <TouchableOpacity onPress={onPress}>
          <IconComponent name={icon} size={24} color={color} />
        </TouchableOpacity>
      );
    }

    // svg component
    const SvgIcon = icon;
    return (
      <TouchableOpacity onPress={onPress}>
        <SvgIcon width={24} height={24} fill={color} />
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[styles.header, !hideBottomBorder && styles.headerBorder, style]}>
      <View style={styles.leftIconContainer}>
        <TouchableOpacity
          onPress={
            onLeftPress
              ? onLeftPress
              : () => {
                  if (navigation.canGoBack()) {
                    navigation.goBack();
                  } else {
                    try {
                      navigation.navigate('MainTabs', {screen: 'dashboard'});
                    } catch (error) {
                      console.warn('Navigation fallback failed:', error);
                    }
                  }
                }
          }>
          <LeftIconComponent name={leftIcon} size={24} color={leftIconColor} />
        </TouchableOpacity>
      </View>

      <TextSemibold
        style={styles.headerTitle}
        fontSize={18}
        color={'#494D58'}
        fontWeight="600">
        {title}
      </TextSemibold>

      <View style={styles.rightIconContainer}>
        {rightText ? (
          <Text style={[styles.rightText, rightTextStyle]}>{rightText}</Text>
        ) : null}

        {renderRightIcon(
          rightIcon,
          RightIconComponent,
          rightIconColor,
          onRightPress,
        )}
        {renderRightIcon(
          rightIcon2,
          RightIconComponent2,
          rightIcon2Color,
          onRightPress2,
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
    flexDirection: 'row',
    minWidth: 30,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  rightText: {
    fontSize: 10,
    color: '#494D58',
  },
  leftIconContainer: {
    minWidth: 54,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
});

export default Header;
