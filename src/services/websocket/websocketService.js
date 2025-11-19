/**
 * WebSocket Service for Real-Time Communication
 * Handles real-time notifications from server including device unpair events
 */

import {Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {API_CONFIG} from '../api/config';
import {Logger} from '../utils/logger';

class WebSocketService {
  constructor() {
    this.ws = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 3000; // 3 seconds
    this.isConnecting = false;
    this.isIntentionallyClosed = false;
    this.heartbeatInterval = null;
    this.eventHandlers = new Map();
  }

  /**
   * Connect to WebSocket server
   */
  async connect() {
    if (this.ws?.readyState === WebSocket.OPEN || this.isConnecting) {
      Logger.debug('[WebSocket] Already connected or connecting');
      return;
    }

    try {
      this.isConnecting = true;
      this.isIntentionallyClosed = false;

      // Get auth token for authentication
      const authToken = await AsyncStorage.getItem('authToken');
      if (!authToken) {
        Logger.warn('[WebSocket] No auth token - not connecting');
        this.isConnecting = false;
        return;
      }

      // Check if device is paired
      const isPaired = await AsyncStorage.getItem('isPaired');
      if (isPaired !== 'true') {
        Logger.debug('[WebSocket] Device not paired - not connecting');
        this.isConnecting = false;
        return;
      }

      // Build WebSocket URL with auth token
      const wsUrl = `${API_CONFIG.WS_URL}/mobile?token=${authToken}`;
      
      console.log('🔌 [WebSocket] Connecting to:', API_CONFIG.WS_URL);
      Logger.info('[WebSocket] Connecting...', {url: API_CONFIG.WS_URL});

      this.ws = new WebSocket(wsUrl);

      // Connection opened
      this.ws.onopen = () => {
        console.log('✅ [WebSocket] Connected successfully!');
        Logger.info('[WebSocket] Connected');
        this.reconnectAttempts = 0;
        this.isConnecting = false;
        
        // Send authentication message
        this.send({
          type: 'AUTH',
          token: authToken,
        });

        // Start heartbeat to keep connection alive
        this.startHeartbeat();
        
        // Trigger connected event
        this.emit('connected');
      };

      // Message received
      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log('📩 [WebSocket] Message received:', data);
          Logger.debug('[WebSocket] Message', data);
          
          this.handleMessage(data);
        } catch (error) {
          Logger.error('[WebSocket] Failed to parse message', error);
        }
      };

      // Connection error
      this.ws.onerror = (error) => {
        console.log('❌ [WebSocket] Error:', error);
        Logger.error('[WebSocket] Error', error);
        this.isConnecting = false;
      };

      // Connection closed
      this.ws.onclose = (event) => {
        console.log('🔌 [WebSocket] Disconnected:', event.code, event.reason);
        Logger.warn('[WebSocket] Disconnected', {
          code: event.code,
          reason: event.reason,
        });
        
        this.isConnecting = false;
        this.stopHeartbeat();
        
        // Trigger disconnected event
        this.emit('disconnected');

        // Auto-reconnect if not intentionally closed
        if (!this.isIntentionallyClosed) {
          this.reconnect();
        }
      };
    } catch (error) {
      console.log('❌ [WebSocket] Connection failed:', error);
      Logger.error('[WebSocket] Connection failed', error);
      this.isConnecting = false;
      this.reconnect();
    }
  }

  /**
   * Handle incoming WebSocket messages
   */
  handleMessage(data) {
    const {type, payload} = data;

    switch (type) {
      case 'DEVICE_UNPAIRED':
        this.handleDeviceUnpaired(payload);
        break;

      case 'AUTH_SUCCESS':
        console.log('✅ [WebSocket] Authentication successful');
        Logger.info('[WebSocket] Authenticated');
        break;

      case 'AUTH_FAILED':
        console.log('❌ [WebSocket] Authentication failed');
        Logger.warn('[WebSocket] Auth failed');
        this.disconnect();
        break;

      case 'PONG':
        // Heartbeat response
        Logger.debug('[WebSocket] Heartbeat received');
        break;

      case 'COMPANY_UPDATED':
        // Company data changed
        this.emit('companyUpdated', payload);
        break;

      case 'DATA_SYNCED':
        // Data sync completed from desktop
        this.emit('dataSynced', payload);
        break;

      default:
        // Emit custom event for other message types
        this.emit(type.toLowerCase(), payload);
        break;
    }
  }

  /**
   * Handle device unpaired notification
   */
  async handleDeviceUnpaired(payload) {
    console.log('🚨 [WebSocket] DEVICE UNPAIRED notification received!');
    Logger.warn('[WebSocket] Device unpaired from desktop', payload);

    // Clear all pairing data immediately
    await AsyncStorage.removeItem('pairedDevice');
    await AsyncStorage.setItem('isPaired', 'false');
    await AsyncStorage.removeItem('authToken');
    await AsyncStorage.removeItem('cachedCompanies');
    await AsyncStorage.removeItem('hasFetchedCompanies');

    // Disconnect WebSocket
    this.disconnect();

    // Show alert to user
    Alert.alert(
      'Device Unpaired',
      'Your device has been unpaired from the desktop. You will need to pair again to continue using the app.',
      [
        {
          text: 'OK',
          onPress: () => {
            Logger.info('[WebSocket] User acknowledged unpair alert');
            // Emit event for app to handle (e.g., navigate to login)
            this.emit('deviceUnpaired');
          },
        },
      ],
      {cancelable: false},
    );
  }

  /**
   * Send message to server
   */
  send(data) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
      Logger.debug('[WebSocket] Message sent', data);
    } else {
      Logger.warn('[WebSocket] Cannot send - not connected');
    }
  }

  /**
   * Disconnect from WebSocket
   */
  disconnect() {
    console.log('🔌 [WebSocket] Disconnecting...');
    this.isIntentionallyClosed = true;
    this.stopHeartbeat();
    
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    
    Logger.info('[WebSocket] Disconnected');
  }

  /**
   * Reconnect with exponential backoff
   */
  reconnect() {
    if (this.isIntentionallyClosed || this.isConnecting) {
      return;
    }

    this.reconnectAttempts++;

    if (this.reconnectAttempts > this.maxReconnectAttempts) {
      console.log('❌ [WebSocket] Max reconnect attempts reached');
      Logger.warn('[WebSocket] Max reconnect attempts reached');
      return;
    }

    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
    console.log(
      `🔄 [WebSocket] Reconnecting in ${delay / 1000}s (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`,
    );

    setTimeout(() => {
      console.log('🔄 [WebSocket] Attempting to reconnect...');
      this.connect();
    }, delay);
  }

  /**
   * Start heartbeat to keep connection alive
   */
  startHeartbeat() {
    this.stopHeartbeat();
    
    this.heartbeatInterval = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.send({type: 'PING'});
      }
    }, 30000); // Send ping every 30 seconds
  }

  /**
   * Stop heartbeat
   */
  stopHeartbeat() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  /**
   * Register event handler
   */
  on(event, handler) {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, []);
    }
    this.eventHandlers.get(event).push(handler);
  }

  /**
   * Unregister event handler
   */
  off(event, handler) {
    if (this.eventHandlers.has(event)) {
      const handlers = this.eventHandlers.get(event);
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }

  /**
   * Emit event to all registered handlers
   */
  emit(event, data) {
    if (this.eventHandlers.has(event)) {
      this.eventHandlers.get(event).forEach(handler => {
        try {
          handler(data);
        } catch (error) {
          Logger.error('[WebSocket] Event handler error', error);
        }
      });
    }
  }

  /**
   * Check if connected
   */
  isConnected() {
    return this.ws?.readyState === WebSocket.OPEN;
  }
}

// Export singleton instance
const wsService = new WebSocketService();
export default wsService;
