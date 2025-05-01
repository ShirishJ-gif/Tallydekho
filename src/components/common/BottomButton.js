import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';

const CustomBottomButton = ({
  onPress,
  buttonText = 'Next',
  buttonColor = '#07624C',
  textColor = '#FFFFFF',
  containerStyle = {},
  buttonStyle = {},
  textStyle = {},
}) => {
  return (
    <View style={[styles.bottomcontainer, containerStyle]}>
      <TouchableOpacity
        style={[styles.Button, {backgroundColor: buttonColor}, buttonStyle]}
        onPress={onPress}>
        <Text style={[styles.Text, {color: textColor}, textStyle]}>
          {buttonText}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomcontainer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  Button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  Text: {
    fontSize: 16,
    marginLeft: 6,
  },
});

export default CustomBottomButton;
