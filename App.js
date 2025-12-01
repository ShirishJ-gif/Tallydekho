import React, {useEffect, useState, useRef} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import AppNavigator from './src/navigation/AppNavigator';
import {AuthProvider} from './src/context/AuthContext';

import {WebSocketProvider} from './src/context/WebSocketProvider';
import {verifySessionToken} from './src/utils/sessionManager';
import wsService from './src/services/websocket/websocketService';
import NoInternetOverlay from './src/components/common/NoInternet';

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);
  const [isConnected, setIsConnected] = useState(null);
  const navigationRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      const splashShown = await AsyncStorage.getItem('splashShownOnce');
      const loggedOut = await AsyncStorage.getItem('loggedOut');
      const authToken = await AsyncStorage.getItem('authToken');

      let session = null;
      if (authToken && loggedOut !== 'true') {
        session = await verifySessionToken(authToken);
      }

      if (!splashShown) {
        setInitialRoute('Splash');
        return;
      }

      if (loggedOut === 'true' || !authToken) {
        setInitialRoute('login');
        return;
      }

      if (!session || session.valid === false) {
        setInitialRoute('login');
        return;
      }

      setInitialRoute(session.hasProfileName ? 'MainTabs' : 'getStarted');
    };
    init();
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });
    return unsubscribe;
  }, []);

  // Set navigation ref in WebSocket service for programmatic navigation
  useEffect(() => {
    if (navigationRef.current) {
      wsService.setNavigationRef(navigationRef);
    }
  }, [navigationRef.current]);

  if (isConnected === false) return <NoInternetOverlay />;

  if (!initialRoute) return null;

  return (
    <AuthProvider>
      <WebSocketProvider>
        <NavigationContainer ref={navigationRef}>
          <AppNavigator initialRoute={initialRoute} />
        </NavigationContainer>
        <Toast />
      </WebSocketProvider>
    </AuthProvider>
  );
}
