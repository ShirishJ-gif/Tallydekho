import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import BackgroundWrapper from '../components/common/Backgroundwrapper';
import Logolight from '../components/common/LogoLight';
import {globalStyles} from '../utils/Constants';

const SyncTally = ({navigation}) => {
  const next = () => {
    navigation.navigate('pairWithPassKey');
  };

  const skip = () => {
    navigation.reset({
      index: 0,
      routes: [{name: 'dashboard'}],
      // routes: [{name: 'invoice'}],
    });
  };

  return (
    <BackgroundWrapper>
      <Logolight></Logolight>
      <Text style={[styles.heading, globalStyles.textSemibold(36)]}>
        Would you like to sync with Tally?
      </Text>
      <Text style={[styles.subText, globalStyles.textRegular(14)]}>
        Syncing with Tally ensures accurate, real-time financial data
        integration, keeping records up-to-date and business operations smooth.
      </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.syncButton} onPress={next}>
          <Text style={[globalStyles.textMedium(14), styles.syncButtonText]}>
            Sync with Tally
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipButton} onPress={skip}>
          <Text style={[globalStyles.textRegular(14), styles.skipButtonText]}>
            Skip
          </Text>
        </TouchableOpacity>
      </View>
    </BackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  heading: {
    color: 'white',
    marginTop: 20,
  },
  subText: {
    color: '#93b1a3',
    marginTop: 14,
    paddingRight: 20,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  syncButton: {
    marginTop: 50,
    backgroundColor: 'white',
    paddingVertical: 15,
    width: '100%',
    borderRadius: 30,
    alignSelf: 'center',
  },
  syncButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#00513B',
    textAlign: 'center',
  },
  skipButton: {
    marginTop: 25,
    alignSelf: 'center',
  },
  skipButtonText: {
    fontSize: 16,
    color: 'white',
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
});

export default SyncTally;
