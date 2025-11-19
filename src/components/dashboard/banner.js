import React, {useEffect, useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import Colors from '../../utils/Colors';
import {Icons} from '../../utils/Icons';
import {useNavigation, useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Banner.js
const Banner = ({onVisibilityChange}) => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [isPaired, setIsPaired] = useState(false);

  useEffect(() => {
    const checkPairedState = async () => {
      const stored = await AsyncStorage.getItem('pairedDevice');
      setIsPaired(!!stored);
      onVisibilityChange && onVisibilityChange(!stored); // notify parent
    };
    if (isFocused) {
      checkPairedState();
    }
  }, [isFocused]);

  const handlePress = () => {
    navigation.navigate('tallyerp');
  };

  if (isPaired) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.syncBanner} onPress={handlePress}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
        <Text style={styles.syncText}>Connect Tally Prime to sync data</Text>
        {/* <Icons.TallyPrime height={32} width={32} style={styles.icon} /> */}
       
      </TouchableOpacity>
    </View>
  );
};

const styles = {
  container: {
    width: '98%',
  },
  syncBanner: {
    backgroundColor: '#009688',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  logo: {width: 24, height: 24, marginRight: 8},
  syncText: {color: Colors.white, fontWeight: 'bold', fontSize: 16},
  icon: {marginHorizontal: 8},
};

export default Banner;
