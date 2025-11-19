import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Linking,
  Animated,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import Colors from '../../../utils/Colors';
import Header from '../../common/Header';
import CustomBottomButton from '../../common/BottomButton';
import PairedDeviceCard from './Components/PairedDeviceCard';
import apiService from '../../../services/api/apiService';
import {apiDelete} from '../../../services/api/apiClient';
import {API_ENDPOINTS} from '../../../services/api/config';
import {Logger} from '../../../services/utils/logger';
import {AuthContext} from '../../../context/AuthContext';
import {useAuth} from '../../../hooks/useAuth';

const TallyERPSync = () => {
  const navigation = useNavigation();
  const [code, setCode] = useState(['', '', '', '']);
  const [showModal, setShowModal] = useState(false);
  const [isPairing, setIsPairing] = useState(false);
  const [lastSync, setLastSync] = useState(null);
  const [isPaired, setIsPaired] = useState(false); // NEW: state for paired device
  const inputRefs = useRef([]);

  const {companies, fetchCompaniesData, setCompanies} = useAuth(AuthContext);

  // Animation values for blinking dots
  const dot1Opacity = useRef(new Animated.Value(1)).current;
  const dot2Opacity = useRef(new Animated.Value(1)).current;
  const dot3Opacity = useRef(new Animated.Value(1)).current;
  // Blinking animation effect
  useEffect(() => {
    if (isPairing) {
      const blinkAnimation = () => {
        const animations = [
          Animated.sequence([
            Animated.timing(dot1Opacity, {
              toValue: 0.3,
              duration: 600,
              useNativeDriver: true,
            }),

            Animated.timing(dot1Opacity, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(dot2Opacity, {
              toValue: 0.3,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(dot2Opacity, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(dot3Opacity, {
              toValue: 0.3,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(dot3Opacity, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
          ]),
        ];
        Animated.stagger(200, animations).start(() => {
          if (isPairing) {
            blinkAnimation(); // Continue blinking while pairing
          }
        });
      };
      blinkAnimation();
    } else {
      dot1Opacity.setValue(1);
      dot2Opacity.setValue(1);
      dot3Opacity.setValue(1);
    }
  }, [isPairing, dot1Opacity, dot2Opacity, dot3Opacity]);

  // Function to handle device unpairing
  const unpairDevice = async () => {
    try {
      await AsyncStorage.removeItem('pairedDevice');
      await AsyncStorage.setItem('isPaired', 'false');
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('cachedCompanies');
      await AsyncStorage.removeItem('hasFetchedCompanies');
      // Note: We do NOT remove 'deviceInfo' as it contains device-specific information
      // (manufacturer, model, appVersion) that is needed for future pairing and should persist
      // Clear companies from context to show "no company found" immediately
      if (setCompanies) {
        setCompanies([]);
      }
      setIsPaired(false);
      setCode(['', '', '', '']);
      Logger.info('Device unpaired successfully (deviceInfo preserved)');
    } catch (error) {
      Logger.error('Failed to unpair device', error);
    }
  };

  // Continuously check pairing status when screen is focused
  // Poll every 1 second to detect unpairing from desktop app immediately
  useFocusEffect(
    React.useCallback(() => {
      let intervalId = null;
      let isChecking = false;

      // Clear any stale alert flags when screen is focused to ensure alerts can show
      AsyncStorage.removeItem('deviceUnpairedAlertShown').catch(err => {
        Logger.error('Failed to clear deviceUnpairedAlertShown flag', err);
      });

      const checkPairedDeviceStatus = async () => {
        // Prevent multiple simultaneous checks
        if (isChecking) {
          Logger.debug('Pairing check already in progress, skipping');
          return;
        }

        try {
          isChecking = true;
          const isPaired = await AsyncStorage.getItem('isPaired');
          if (isPaired !== 'true') {
            isChecking = false;
            // Stop polling if not paired
            if (intervalId) {
              clearInterval(intervalId);
              intervalId = null;
            }
            return;
          }

          // Check if we just paired (skip check for a few seconds after pairing)
          const lastPairTime = await AsyncStorage.getItem('lastPairTime');
          if (lastPairTime) {
            const timeSincePair = Date.now() - parseInt(lastPairTime, 10);
            if (timeSincePair < 10000) {
              // Skip check if paired less than 10 seconds ago
              Logger.debug('Skipping pairing check - just paired recently');
              isChecking = false;
              return;
            }
          }

          Logger.info('Checking pairing status from TallyPrimeSync (polling) - calling GET /pairing-device');
          // Use GET API to check if device is still paired (NOT DELETE!)
          // DELETE would actually unpair the device - we just want to CHECK status
          // This will return 401 if device was unpaired from desktop
          const response = await apiService.fetchPairingDetails();

          // Log what we get
          console.log('✅ Pairing check successful - device is still paired');
          Logger.info('Pairing status check response (GET /pairing-device)', {response});
          isChecking = false;
        } catch (error) {
          isChecking = false;
          // Log what we get
          console.log('❌ Pairing status check error:', JSON.stringify(error, null, 2));
          console.log('❌ Error details - statusCode:', error.statusCode, 'isUnauthorized:', error.isUnauthorized);
          Logger.error('Pairing status check error', error);

          // Handle 401 response - device was unpaired on server
          if (error.isUnauthorized || error.statusCode === 401 || error.message?.includes('Session expired')) {
            console.log('🚨 401 DETECTED - Device was unpaired from desktop!');
            Logger.warn('Received 401 - Device was unpaired on server');

            // Stop polling once we detect unpair
            if (intervalId) {
              clearInterval(intervalId);
              intervalId = null;
            }

            // Always show alert on TallyPrimeSync screen - this is where users expect to see it
            // Clear any existing flag first to ensure alert shows
            await AsyncStorage.removeItem('deviceUnpairedAlertShown');
            
            // Show alert immediately
            console.log('🚨 Showing "Device Unpaired" alert now...');
            Alert.alert(
              'Device Unpaired',
              'Your device has been unpaired from the desktop. You will need to pair again to continue.',
              [
                {
                  text: 'OK',
                  onPress: async () => {
                    console.log('✅ User acknowledged unpair alert');
                    // Unpair the device
                    await unpairDevice();
                    // Clear companies to show "no company found"
                    if (fetchCompaniesData) {
                      // Force clear companies
                      await AsyncStorage.removeItem('cachedCompanies');
                      await AsyncStorage.removeItem('hasFetchedCompanies');
                    }
                    Logger.info('Device unpaired after user acknowledged alert');
                  },
                },
              ],
              {cancelable: false},
            );
          } else {
            // Log other types of errors
            console.log('⚠️ Non-401 error during pairing check:', error.message);
            Logger.debug('Non-401 error during pairing check', {
              message: error.message,
              isNetworkError: error.isNetworkError,
            });
          }
        }
      };

      // Check immediately when screen is focused
      console.log('🔄 TallyPrimeSync screen focused - starting pairing status polling');
      checkPairedDeviceStatus();

      // Then poll every 1 second to catch unpairing quickly
      intervalId = setInterval(() => {
        checkPairedDeviceStatus();
      }, 1000);

      // Cleanup interval when screen loses focus
      return () => {
        console.log('🛑 TallyPrimeSync screen unfocused - stopping pairing status polling');
        if (intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }
      };
    }, [fetchCompaniesData, unpairDevice]),
  );

  useEffect(() => {
    const initializePairState = async () => {
      try {
        const paired = await AsyncStorage.getItem('isPaired');

        if (paired === 'true') {
          setIsPaired(true);

          const stored = await AsyncStorage.getItem('pairedDevice');
          if (stored) {
            const parsed = JSON.parse(stored);
            // ✅ Safely handle code (might be string or undefined)
            if (parsed.code) {
              const codeArray = typeof parsed.code === 'string' 
                ? parsed.code.split('') 
                : parsed.code;
              setCode(codeArray);
            }
            if (parsed.lastSync) {
              setLastSync(parsed.lastSync);
            }
          }

          // ✅ Fetch latest sync time from server
          await fetchPairing();

          if (companies.length === 0) {
            fetchCompaniesData();
          }
        } else {
          setIsPaired(false);
        }
      } catch (err) {
        Logger.error('Init Pair State Error', err);
      }
    };

    initializePairState();
  }, []);

  const fetchPairing = async () => {
    try {
      Logger.info('Fetching pairing details for TallyPrimeSync');
      const res = await apiService.fetchPairingDetails();
      
      const syncTime = res?.data?.device?.lastSync ?? null;
      Logger.debug('Pairing details received', {syncTime});

      // ✅ Set the real sync time directly to UI
      setLastSync(syncTime);

      // ✅ Update stored sync time so next launch shows correct value immediately
      const stored = await AsyncStorage.getItem('pairedDevice');
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.lastSync = syncTime;
        await AsyncStorage.setItem('pairedDevice', JSON.stringify(parsed));
        Logger.info('Last sync time updated', {syncTime});
      }
    } catch (error) {
      Logger.error('Fetch Pairing Error', error);
      
      // Handle 401 - Session expired, unpair device and clear companies
      if (error.isUnauthorized || error.statusCode === 401 || error.message?.includes('Session expired')) {
        Logger.warn('Received 401 - Session expired, unpairing device and clearing companies');
        
        // Check if alert was already shown (stored in AsyncStorage to prevent duplicates across components)
        const alertShown = await AsyncStorage.getItem('sessionExpiredAlertShown');
        
        if (alertShown !== 'true') {
          // Mark alert as shown
          await AsyncStorage.setItem('sessionExpiredAlertShown', 'true');
          
          // Show alert
          Alert.alert(
            'Session Expired',
            'Your session has expired. Please pair your device again.',
            [
              {
                text: 'OK',
                onPress: async () => {
                  // Unpair device
                  await AsyncStorage.removeItem('pairedDevice');
                  await AsyncStorage.setItem('isPaired', 'false');
                  await AsyncStorage.removeItem('authToken');
                  await AsyncStorage.removeItem('cachedCompanies');
                  await AsyncStorage.removeItem('hasFetchedCompanies');
                  
                  // Clear companies from context
                  if (setCompanies) {
                    setCompanies([]);
                  }
                  
                  // Update UI state
                  setIsPaired(false);
                  setCode(['', '', '', '']);
                  
                  // Reset alert flag after delay
                  setTimeout(async () => {
                    await AsyncStorage.removeItem('sessionExpiredAlertShown');
                  }, 5000);
                  
                  Logger.info('Device unpaired and companies cleared due to 401 in fetchPairing');
                },
              },
            ],
            {cancelable: false},
          );
        } else {
          // Alert already shown, just unpair silently
          await AsyncStorage.removeItem('pairedDevice');
          await AsyncStorage.setItem('isPaired', 'false');
          await AsyncStorage.removeItem('authToken');
          await AsyncStorage.removeItem('cachedCompanies');
          await AsyncStorage.removeItem('hasFetchedCompanies');
          
          // Clear companies from context
          if (setCompanies) {
            setCompanies([]);
          }
          
          // Update UI state
          setIsPaired(false);
          setCode(['', '', '', '']);
          
          Logger.info('Device unpaired and companies cleared due to 401 in fetchPairing (silent)');
        }
      }
      // Don't show error to user, just log it
      // The last sync time will show "Not synced yet" if null
    }
  };

  const formatDate = isoString => {
    try {
      if (!isoString) return 'Not synced yet';
      return new Date(isoString).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Not synced yet';
    }
  };

  const handleCodeChange = (text, index) => {
    // Only allow single digit
    if (text.length > 1) {
      // If user pastes multiple digits, take only the first one
      text = text.charAt(0);
    }
    
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
    
    // Move to next input if text is entered
    if (text && index < 3) {
      setTimeout(() => {
        inputRefs.current[index + 1]?.focus();
      }, 0);
    }
  };

  const handleKeyPress = (e, index) => {
    // Handle backspace - move to previous input if current is empty
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      setTimeout(() => {
        inputRefs.current[index - 1]?.focus();
      }, 0);
    }
  };

  const handlePairNow = async () => {
    // Log immediately when function is called
    console.log('🚀🚀🚀 handlePairNow FUNCTION CALLED! 🚀🚀🚀');
    console.log('🚀 Code array:', JSON.stringify(code));
    console.log('🚀 Code array length:', code.length);
    
    const fullCode = code.join('');
    console.log('🚀 Full code:', fullCode);
    console.log('🚀 Full code length:', fullCode.length);
    
    // Also log to Logger
    Logger.info('handlePairNow called', {code, fullCode, length: fullCode.length});
    
    if (fullCode.length !== 4) {
      console.log('❌ Invalid code length:', fullCode.length);
      Alert.alert('Error', `Code must be 4 digits. Current length: ${fullCode.length}`);
      Logger.warn('Invalid code length', {length: fullCode.length});
      return;
    }

    try {
      console.log('🚀 Starting pairing process...');
      setIsPairing(true);

      // Get device info for pairing request
      const storedInfo = await AsyncStorage.getItem('deviceInfo');
      console.log('🚀 Device info from storage:', storedInfo ? 'Found' : 'Not found');
      
      let requestBody = {pairingCode: fullCode};
      
      if (storedInfo) {
        const deviceData = JSON.parse(storedInfo);
        requestBody = {
          pairingCode: fullCode,
          manufacturer: deviceData.manufacturer,
          model: deviceData.model,
          isAndroid: deviceData.isAndroid,
          appVersion: deviceData.appVersion,
        };
      }

      // Log the request being sent
      console.log('🔵 ========== PAIR REQUEST ==========');
      console.log('🔵 Sending request body:');
      console.log(JSON.stringify(requestBody, null, 2));
      console.log('🔵 ====================================');
      Logger.info('Pair Request', requestBody);

      console.log('⏳ Calling apiService.pairDevice...');
      const response = await apiService.pairDevice(requestBody);
      
      // Log the full response
      console.log('🟢 ========== PAIR RESPONSE ==========');
      console.log('🟢 Received response:');
      console.log(JSON.stringify(response, null, 2));
      console.log('🟢 Response status:', response?.status);
      console.log('🟢 Response data:', response?.data);
      console.log('🟢 ====================================');
      Logger.info('Pair API Response', {status: response?.status, response});

      if (response?.status === true && response?.data?.token) {
        console.log('✅ Pairing successful! Token received:', response.data.token.substring(0, 20) + '...');
        console.log('📱 Device info from response:', JSON.stringify(response?.data?.device, null, 2));
        
        // Save Token
        await AsyncStorage.setItem('authToken', response.data.token);

        //  Prefer backend sync time if available
        const syncTime = response?.data?.device?.lastSync ?? null;

        // Save device pairing details
        await AsyncStorage.setItem(
          'pairedDevice',
          JSON.stringify({
            code: fullCode,
            lastSync: syncTime,
          }),
        );

        await AsyncStorage.setItem('isPaired', 'true');
        
        // Set lastPairTime to prevent polling from immediately checking and triggering false unpair alert
        await AsyncStorage.setItem('lastPairTime', Date.now().toString());

        console.log('💾 Saved pairing details - Code:', fullCode, 'LastSync:', syncTime);

        // Update UI state
        setLastSync(syncTime); // temporarily show backend value until fetchPairing confirms
        setIsPaired(true);
        setIsPairing(false);

        // ✅ Fetch fresh updated pairing details
        await fetchPairing();

        // ✅ Fetch companies immediately after pairing to display in synced companies
        Logger.info('Fetching companies after successful pairing');
        if (fetchCompaniesData) {
          try {
            await fetchCompaniesData({force: true});
            Logger.info('Companies fetched successfully after pairing');
          } catch (err) {
            Logger.error('Failed to fetch companies after pairing', err);
            // Don't block the success flow if companies fetch fails
          }
        }

        Alert.alert('Success', 'Paired Successfully!');
        Logger.info('Device paired successfully');
      } else {
        console.log('❌ Pairing failed - Invalid response:', JSON.stringify(response, null, 2));
        Alert.alert('Error', 'Invalid Code. Please try again.');
        Logger.warn('Invalid pairing code');
      }
    } catch (error) {
      console.log('❌ PAIR ERROR - Exception caught:', JSON.stringify(error, null, 2));
      console.log('❌ PAIR ERROR - Error message:', error?.message);
      console.log('❌ PAIR ERROR - Error response:', error?.response?.data);
      Logger.error('Pairing failed', error);
      Alert.alert('Error', 'Pairing failed. Please try again.');
    } finally {
      setIsPairing(false);
    }
  };

  const handleUnpair = async () => {
    console.log('Unpair pressed');
    
    // Show confirmation alert before unpairing
    Alert.alert(
      'Unpair Device',
      'Are you sure you want to unpair this device? You will need to pair again to continue using the app.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: () => {
            console.log('Unpair cancelled by user');
            Logger.info('Unpair cancelled by user');
          },
        },
        {
          text: 'Unpair',
          style: 'destructive',
          onPress: async () => {
            console.log('User confirmed unpair');
            Logger.info('User confirmed unpair, proceeding with unpair process');
            
            try {
              // Call DELETE API when unpair button is clicked
              Logger.info('Calling deletePairedDevice API from unpair button');
              const response = await apiDelete(
                API_ENDPOINTS.PAIRED_DEVICE,
                null,
                {
                  deduplicate: false,
                  retryAttempts: 0,
                },
              );

              // Log what we get
              console.log('deletePairedDevice API Response (from unpair button):', JSON.stringify(response, null, 2));
              Logger.info('deletePairedDevice API Response (from unpair button)', {response});
              
              // Unpair the device after successful API call
              await unpairDevice();
              
              // Show success message
              Alert.alert('Success', 'Device unpaired successfully.');
            } catch (error) {
              // Log what we get
              console.log('deletePairedDevice API Error (from unpair button):', JSON.stringify(error, null, 2));
              Logger.error('deletePairedDevice API Error (from unpair button)', error);

              // Even if API call fails, still unpair locally
              // Handle 401 response - device is already unpaired on server
              if (error.isUnauthorized || error.statusCode === 401) {
                Logger.warn('Received 401 - Device already unpaired on server');
                await unpairDevice();
                Alert.alert(
                  'Device Unpaired',
                  'Your device has been unpaired successfully.',
                  [{text: 'OK'}],
                  {cancelable: false},
                );
              } else {
                // For other errors, still unpair locally but show a message
                await unpairDevice();
                Alert.alert(
                  'Unpair Device',
                  'There was an issue connecting to the server, but the device has been unpaired locally.',
                  [{text: 'OK'}],
                  {cancelable: false},
                );
              }
            }
          },
        },
      ],
      {cancelable: true},
    );
  };

  const handleCancelPairing = () => {
    setIsPairing(false);
    setCode(['', '', '', '']);
  };

  const openTallyDekhoWebsite = () => {
    navigation.navigate('TallyDekhoWebView', {
      url: 'https://www.tallydekho.com',
    });
  };

  const isCodeComplete = code.every(digit => digit !== '');

  const LoadingDots = () => (
    <View style={styles.loadingContainer}>
      <Animated.View style={[styles.loadingDot, {opacity: dot1Opacity}]} />
      <Animated.View style={[styles.loadingDot, {opacity: dot2Opacity}]} />
      <Animated.View style={[styles.loadingDot, {opacity: dot3Opacity}]} />
    </View>
  );

  return (
    <>
      <Header
        title="Tally Prime Sync"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      <View style={styles.container}>
        {!isPaired ? (
          <View style={styles.contentCard}>
            <Text style={styles.pairLabel}>Pair Device</Text>

            {!isPairing ? (
              <>
                <View style={styles.codeInputContainer}>
                  {code.map((digit, index) => (
                    <TextInput
                      key={index}
                      ref={ref => (inputRefs.current[index] = ref)}
                      style={styles.codeInput}
                      value={digit}
                      onChangeText={text => handleCodeChange(text, index)}
                      onKeyPress={e => handleKeyPress(e, index)}
                      placeholder="-"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      maxLength={1}
                      textAlign="center"
                      selectTextOnFocus
                    />
                  ))}
                </View>

                <Text style={styles.instructionText}>Enter 4-digit code</Text>

                <TouchableOpacity
                  style={[
                    styles.pairButton,

                    !isCodeComplete && styles.pairButtonDisabled,
                  ]}
                  onPress={handlePairNow}
                  disabled={!isCodeComplete}>
                  <Text style={styles.pairButtonText}>Pair Now</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.helpLink}
                  onPress={() => setShowModal(true)}>
                  <Text style={styles.helpLinkText}>
                    {' '}
                    Where do I find the code?{' '}
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <LoadingDots />

                <Text style={styles.statusText}>Awaiting Approval</Text>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelPairing}>
                  <Text style={styles.cancelButtonText}>Cancel Pairing</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.helpLink}
                  onPress={() => setShowModal(true)}>
                  <Text style={styles.helpLinkText}>
                    {' '}
                    Where do I find the code?{' '}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        ) : (
          <PairedDeviceCard
            lastSync={formatDate(lastSync)}
            companies={companies.map(c => c.name)}
            onUnpair={handleUnpair}
          />
        )}

        <Modal
          visible={showModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowModal(false)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowModal(false)}>
            <TouchableOpacity
              style={styles.modalContainer}
              activeOpacity={1}
              onPress={() => {}}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Where Do I Find The Code?</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowModal(false)}>
                  <Ionicons name="close" size={24} color="#6B7280" />
                </TouchableOpacity>
              </View>

              <ScrollView
                style={styles.modalContent}
                showsVerticalScrollIndicator={false}>
                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>1.</Text>
                  <Text style={styles.modalInstructionText}>
                    On the desktop where Tally is installed, open your web
                    browser and visit{' '}
                    <Text
                      style={styles.highlightedText}
                      onPress={openTallyDekhoWebsite}>
                      www.tallydekho.com
                    </Text>
                  </Text>
                </View>

                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>2.</Text>
                  <Text style={styles.modalInstructionText}>
                    Download the{' '}
                    <Text style={styles.boldText}>
                      TallyDekho Desktop Application.
                    </Text>
                  </Text>
                </View>

                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>3.</Text>
                  <Text style={styles.modalInstructionText}>
                    Run the setup file and complete the installation process.
                  </Text>
                </View>

                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>4.</Text>
                  <Text style={styles.modalInstructionText}>
                    Open the application and{' '}
                    <Text style={styles.boldText}>sync the company.</Text>
                  </Text>
                </View>

                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>5.</Text>
                  <Text style={styles.modalInstructionText}>
                    Once the company is successfully synced, a{' '}
                    <Text style={styles.boldText}>4-digit code</Text> will be
                    displayed in the TallyDekho desktop application.
                  </Text>
                </View>
              </ScrollView>

              <CustomBottomButton buttonText="Download" />
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FA',
    padding: 12,
  },
  contentCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pairLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#111827',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  codeInputContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  codeInput: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
  },
  instructionText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
  pairButton: {
    backgroundColor: '#07624C',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  pairButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  pairButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  helpLink: {
    paddingVertical: 8,
  },
  helpLinkText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  statusText: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 16,
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: '#F7F9FC',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '500',
  },
  // Loading animation styles
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  loadingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    marginHorizontal: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2736',
  },
  closeButton: {
    padding: 4,
  },
  modalContent: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  instructionNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
    marginRight: 12,
    marginTop: 2,
  },
  modalInstructionText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  highlightedText: {
    color: '#10B981',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  boldText: {
    fontWeight: '600',
  },
});

export default TallyERPSync;
