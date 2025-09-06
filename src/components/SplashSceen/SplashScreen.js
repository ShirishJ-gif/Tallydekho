// VideoSplashScreen.js
import React, {useRef, useState} from 'react'; // Import useState
import {View, StyleSheet, Dimensions} from 'react-native';
import Video from 'react-native-video';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = ({navigation}) => {
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false); // 💡 State to track video load status

 const handleEnd = async () => {
   await AsyncStorage.setItem('splashShownOnce', 'true'); // 👈 Flag splash has shown once

   const onboarded = await AsyncStorage.getItem('onboardingDone');
   if (onboarded === 'true') {
     navigation.replace('MainTabs');
   } else {
     navigation.replace('login');
   }
 };


  return (
    <View style={styles.container}>
      <Video
        source={require('../../assets/splash/splash.mp4')}
        ref={videoRef}
        // Apply opacity based on load status
        style={[styles.video, {opacity: videoLoaded ? 1 : 0}]}
        resizeMode="cover"
        onEnd={handleEnd}
        // Set the state to true once the video is loaded
        onLoad={() => setVideoLoaded(true)}
        muted
        repeat={false}
        controls={false}
        paused={false}
        ignoreSilentSwitch="ignore"
        disableFocus={true}
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  video: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
});
