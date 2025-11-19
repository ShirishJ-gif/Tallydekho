/**
 * WebSocket Provider
 * Manages WebSocket connection lifecycle across the app
 * Automatically connects/disconnects based on pairing status and app state
 */

import React, {createContext, useEffect, useContext} from 'react';
import {AppState} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import wsService from '../services/websocket/websocketService';
import {Logger} from '../services/utils/logger';

export const WebSocketContext = createContext({
  ws: wsService,
  isConnected: false,
});

export const WebSocketProvider = ({children}) => {
  const appState = React.useRef(AppState.currentState);

  // Initialize WebSocket on mount
  useEffect(() => {
    const initWebSocket = async () => {
      const isPaired = await AsyncStorage.getItem('isPaired');
      if (isPaired === 'true') {
        Logger.info('[WS Provider] Device paired - connecting WebSocket');
        wsService.connect();
      } else {
        Logger.debug('[WS Provider] Device not paired - skipping WebSocket');
      }
    };

    initWebSocket();

    // Cleanup on unmount
    return () => {
      Logger.info('[WS Provider] Unmounting - disconnecting WebSocket');
      wsService.disconnect();
    };
  }, []);

  // Handle app state changes (foreground/background)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', async nextAppState => {
      Logger.debug('[WS Provider] App state changed', {
        from: appState.current,
        to: nextAppState,
      });

      // App coming to foreground
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        const isPaired = await AsyncStorage.getItem('isPaired');
        if (isPaired === 'true' && !wsService.isConnected()) {
          Logger.info('[WS Provider] App active - reconnecting WebSocket');
          wsService.connect();
        }
      }
      // App going to background - disconnect to save battery
      else if (nextAppState.match(/inactive|background/)) {
        Logger.info('[WS Provider] App backgrounded - disconnecting WebSocket');
        wsService.disconnect();
      }

      appState.current = nextAppState;
    });

    return () => subscription.remove();
  }, []);

  // Monitor pairing status changes
  useEffect(() => {
    const checkPairingStatus = setInterval(async () => {
      const isPaired = await AsyncStorage.getItem('isPaired');
      
      // Connect if paired and not connected
      if (isPaired === 'true' && !wsService.isConnected() && AppState.currentState === 'active') {
        Logger.info('[WS Provider] Device paired - connecting WebSocket');
        wsService.connect();
      }
      // Disconnect if not paired
      else if (isPaired !== 'true' && wsService.isConnected()) {
        Logger.info('[WS Provider] Device unpaired - disconnecting WebSocket');
        wsService.disconnect();
      }
    }, 5000); // Check every 5 seconds

    return () => clearInterval(checkPairingStatus);
  }, []);

  return (
    <WebSocketContext.Provider value={{ws: wsService}}>
      {children}
    </WebSocketContext.Provider>
  );
};

// Custom hook to use WebSocket
export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within WebSocketProvider');
  }
  return context;
};

export default WebSocketProvider;

