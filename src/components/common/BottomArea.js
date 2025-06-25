import React from 'react';
import {View, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';
import CustomBottomButtonTwo from './CustomBottomButtonThree';

const BottomArea = ({
  buttonText = 'Submit Credit Note',
  secondButtonText = 'Share PDF',
  showSecondButton = true,
  onPress = () => console.log('Pressed'),
  onSecondPress,
}) => {
  return (
    <View style={styles.container}>
      <CustomBottomButtonTwo
        onPress={onPress}
        buttonText={buttonText}
        buttonColor="#07624C"
        textColor="#FFFFFF"
        showSecondButton={showSecondButton}
        secondButtonText={secondButtonText}
        onSecondPress={onSecondPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    backgroundColor: Colors.white,
  },
});

export default BottomArea;
