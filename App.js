import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import AppNavigator from './src/navigation/AppNavigator';
import {AuthProvider} from './src/context/AuthContext';
import NoInternetOverlay from './src/utils/NoInternet';
import {WebSocketProvider} from './src/context/WebSocketProvider';

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);
  const [isConnected, setIsConnected] = useState(null);

  useEffect(() => {
    
    const init = async () => {
      const splashShown = await AsyncStorage.getItem('splashShownOnce');
      const onboarded = await AsyncStorage.getItem('onboardingDone');
      const authToken = await AsyncStorage.getItem('authToken');
      const loggedOut = await AsyncStorage.getItem('loggedOut');
      if (!splashShown) setInitialRoute('Splash');
      else if (loggedOut === 'true') setInitialRoute('login');
      else if (onboarded === 'true' && authToken) setInitialRoute('MainTabs');
      else setInitialRoute('login');
    };
    init();
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });
    return unsubscribe;
  }, []);

  if (isConnected === false) return <NoInternetOverlay />;

  if (!initialRoute) return null;

  return (
    <AuthProvider>
      {/* <WebSocketProvider> */}
        <NavigationContainer>
          <AppNavigator initialRoute={initialRoute} />
        </NavigationContainer>
        <Toast />
      {/* </WebSocketProvider> */}
    </AuthProvider>
  );
}
