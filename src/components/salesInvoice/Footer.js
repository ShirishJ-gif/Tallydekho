import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {Button} from 'react-native-paper';

const Footer = () => {
  return (
    <View style={styles.footer}>
      {/* <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity> */}
      <Button
        mode="contained"
        style={styles.submitButton}
        onPress={() => console.log('Form Submitted')}>
        Submit
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: 'white',
    paddingVertical: 0,

    alignItems: 'center',
  },
  submitButton: {
    padding: 10,
    marginTop: 10,
    backgroundColor: '#0f5132',
    width: '100%', // Full width of the parent container
    height: 60, // Fixed height for proper visibility
    justifyContent: 'center', // Centers text vertically
    alignItems: 'center', // Centers text horizontally
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Footer;
