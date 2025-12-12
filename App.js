import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {Platform} from 'react-native';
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
import LockScreen from './src/components/security/LockScreen';
import screenLockService from './src/services/security/screenLockService';
// import {WebSocketProvider} from './src/context/WebSocketProvider';

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);
  const [isConnected, setIsConnected] = useState(null);
  const [isLocked, setIsLocked] = useState(true); // Start locked by default
  const [isCheckingLock, setIsCheckingLock] = useState(true);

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

  // Check screen lock status on app startup (before rendering)
  useEffect(() => {
    const checkScreenLock = async () => {
      try {
        // Only check if user is logged in
        const authToken = await AsyncStorage.getItem('authToken');
        const loggedOut = await AsyncStorage.getItem('loggedOut');
        
        if (authToken && loggedOut !== 'true') {
          const isEnabled = await screenLockService.isScreenLockEnabled();
          console.log('🔒 Initial screen lock check - enabled:', isEnabled);
          
          if (isEnabled) {
            setIsLocked(true);
            console.log('🔒 App locked on startup');
          } else {
            setIsLocked(false);
            console.log('🔓 Screen lock not enabled');
          }
        } else {
          setIsLocked(false);
        }
      } catch (error) {
        console.log('❌ Error checking screen lock:', error);
        setIsLocked(false);
      } finally {
        setIsCheckingLock(false);
      }
    };

    checkScreenLock();
  }, []);

  // Initialize screen lock service
  useEffect(() => {
    const initializeScreenLock = async () => {
      try {
        const isEnabled = await screenLockService.isScreenLockEnabled();
        console.log('🔒 Screen lock service initialization - enabled:', isEnabled);
        
        if (isEnabled) {
          // Initialize screen lock service with callbacks
          screenLockService.initialize(
            () => {
              // On lock callback
              console.log('🔒 App locked via callback');
              setIsLocked(true);
            },
            () => {
              // On unlock callback
              console.log('🔓 App unlocked via callback');
              setIsLocked(false);
            },
          );
        }
      } catch (error) {
        console.log('❌ Error initializing screen lock service:', error);
      }
    };

    // Only initialize after initial route is set and user is logged in
    if (initialRoute && initialRoute !== 'login' && initialRoute !== 'Splash') {
      // Add a delay to ensure AsyncStorage is ready
      const timer = setTimeout(() => {
        initializeScreenLock();
      }, Platform.OS === 'ios' ? 500 : 200);

      return () => {
        clearTimeout(timer);
        screenLockService.cleanup();
      };
    }
  }, [initialRoute]);

  // App state listener removed - we only lock on app startup, not on background/foreground

  const handleRetry = () => {
    NetInfo.fetch().then(state => {
      setIsConnected(state.isConnected);
    });
  };

  if (isConnected === false) {
    return <NoInternetOverlay onRetry={handleRetry} />;
  }

  if (!initialRoute || isCheckingLock) {
    return null;
  }

  const handleUnlock = () => {
    setIsLocked(false);
  };

  return (
    <AuthProvider>
      {/* <WebSocketProvider> */}
      <SafeAreaProvider>
        <SafeAreaView edges={['top']} style={{flex: 1}}>
          {isLocked ? (
            <LockScreen onUnlock={handleUnlock} />
          ) : (
            <>
              <NavigationContainer>
                <AppNavigator initialRoute={initialRoute} />
              </NavigationContainer>
              <Toast />
            </>
          )}
        </SafeAreaView>
      </SafeAreaProvider>
      {/* </WebSocketProvider> */}
    </AuthProvider>
  );
}
