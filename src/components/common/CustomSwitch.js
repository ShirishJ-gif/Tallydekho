import React, {useState, useRef} from 'react';
import {View, TouchableOpacity, Animated, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';

const CustomSwitch = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const toggleSwitch = () => {
    Animated.timing(animation, {
      toValue: isEnabled ? 0 : 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    setIsEnabled(!isEnabled);
  };

  const switchBackgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['#ccc', '#4cd964'], // Gray when off, Green when on
  });

  const translateX = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22], // Moves thumb from left to right
  });

  return (
    <TouchableOpacity activeOpacity={1} onPress={toggleSwitch}>
      <Animated.View
        style={[
          styles.switchContainer,
          {backgroundColor: switchBackgroundColor},
        ]}>
        <Animated.View
          style={[styles.switchThumb, {transform: [{translateX}]}]}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  switchContainer: {
    width: 50,
    height: 26,
    borderRadius: 20,
    padding: 2,
    justifyContent: 'center',
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 20,
    backgroundColor: Colors.white,
  },
});

export default CustomSwitch;
