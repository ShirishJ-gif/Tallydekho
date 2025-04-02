import React from 'react';
import {TouchableOpacity, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const IconButton = ({
  type,
  name,
  size = 24,
  color = '#000',
  onPress,
  style,
}) => {
  const IconComponent =
    {
      MaterialIcons,
      Ionicons,
      Feather,
      FontAwesome,
    }[type] || MaterialIcons;
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <IconComponent name={name} size={size} color={color} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
});

export default IconButton;

// Example Usage
/* <IconButton type="Ionicons" name="home" size={30} color="blue" onPress={() => console.log('Pressed')} />
<IconButton type="Feather" name="search" size={25} color="green" onPress={() => console.log('Search')} /> */
