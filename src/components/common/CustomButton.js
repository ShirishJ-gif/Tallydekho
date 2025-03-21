import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import {globalStyles} from '../../utils/Constants';

const CustomButton = ({title, color = '#07624c', onPress}) => {
  return (
    <TouchableOpacity
      style={[styles.button, {backgroundColor: color}]}
      onPress={onPress}>
      <Text style={[globalStyles.textMedium(14), styles.buttonText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 120,
    borderRadius: 32,
    marginTop: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default CustomButton;
