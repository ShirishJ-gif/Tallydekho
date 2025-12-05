import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AppNavigator from './src/navigation/AppNavigator';
import {AuthProvider} from './src/context/AuthContext';
import NoInternetOverlay from './src/utils/NoInternet';
// import {WebSocketProvider} from './src/context/WebSocketProvider';

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);
  const [isConnected, setIsConnected] = useState(null);

  useEffect(() => {
    Ionicons.loadFont?.();
    Feather.loadFont?.();
    MaterialIcons.loadFont?.();
    FontAwesome.loadFont?.();
  }, []);

  useEffect(() => {
    const init = async () => {
      const splashShown = await AsyncStorage.getItem('splashShownOnce');
      const onboarded = await AsyncStorage.getItem('onboardingDone');
      const authToken = await AsyncStorage.getItem('authToken');
      const loggedOut = await AsyncStorage.getItem('loggedOut');
      if (!splashShown) {
        setInitialRoute('Splash');
      } else if (loggedOut === 'true') {
        setInitialRoute('login');
      } else if (onboarded === 'true' && authToken) {
        setInitialRoute('MainTabs');
      } else {
        setInitialRoute('login');
      }
    };
    init();
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });
    return unsubscribe;
  }, []);

  const handleRetry = () => {
    NetInfo.fetch().then(state => {
      setIsConnected(state.isConnected);
    });
  };

  if (isConnected === false) {
    return <NoInternetOverlay onRetry={handleRetry} />;
  }

  if (!initialRoute) {
    return null;
  }

  return (
    <AuthProvider>
      {/* <WebSocketProvider> */}
      <SafeAreaProvider>
        <SafeAreaView edges={['top']} style={{flex: 1}}>
          <NavigationContainer>
            <AppNavigator initialRoute={initialRoute} />
          </NavigationContainer>
          <Toast />
        </SafeAreaView>
      </SafeAreaProvider>
      {/* </WebSocketProvider> */}
    </AuthProvider>
  );
}
