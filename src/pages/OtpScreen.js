// import React, { useState, useEffect, useRef } from "react";
// import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ImageBackground, SafeAreaView } from "react-native";
// import Logo from "../../common/Logo";
// import { globalStyles } from "../../Utils/Constants";
// import { useRoute } from "@react-navigation/native";

// const OtpScreen = ({ navigation }) => {
//     const [otp, setOtp] = useState(["", "", "", ""]);
//     const [timer, setTimer] = useState(30);
//     const [isResendDisabled, setIsResendDisabled] = useState(false);
//     const route = useRoute();
//     const phoneNumber = route.params?.phoneNumber || "";
//     const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

//     const handleContinueOTP = () => {
//         navigation.navigate("Getstarted");
//     };

//     const handleResendOTP = () => {
//         if (isResendDisabled) return;

//         setTimer(30);
//         setIsResendDisabled(true);

//         const interval = setInterval(() => {
//             setTimer((prevTimer) => {
//                 if (prevTimer <= 1) {
//                     clearInterval(interval);
//                     setIsResendDisabled(false);
//                     return 0;
//                 }
//                 return prevTimer - 1;
//             });
//         }, 1000);
//     };

//     useEffect(() => {
//         let interval;
//         if (isResendDisabled && timer > 0) {
//             interval = setInterval(() => {
//                 setTimer((prev) => prev - 1);
//             }, 1000);
//         } else {
//             setIsResendDisabled(false);
//         }
//         return () => clearInterval(interval);
//     }, [timer, isResendDisabled]);

//     const handleOtpChange = (value, index) => {
//         const newOtp = [...otp];
//         newOtp[index] = value;
//         setOtp(newOtp);

//         if (value && index < otp.length - 1) {
//             inputRefs[index + 1].current.focus();
//         } else if (!value && index > 0) {
//             inputRefs[index - 1].current.focus();
//         }
//     };
//     return (
//         <SafeAreaView style={styles.safeArea}>
//             <View style={styles.backgroundContainer}>
//                 {/* Background Image */}
//                 <ImageBackground
//                     source={require("../../../assets/Group37.png")}
//                     style={styles.backgroundImage}
//                     resizeMode="cover"
//                 >
//                     <View style={styles.overlay} /> {/* Add an overlay color */}
//                 </ImageBackground>

//                 {/* Content */}
//                 <View style={styles.container}>
//                     <Logo></Logo>

//                     <Text style={[styles.title, globalStyles.textSemibold(36)]}>We’ve sent code to your WhatsApp number</Text>
//                     <Text style={[styles.subtitle, globalStyles.textRegular(14)]}>Code has been sent to {phoneNumber}</Text>

//                     <View style={styles.otpContainer}>
//                         {otp.map((digit, index) => (
//                             <TextInput
//                                 key={index}
//                                 ref={inputRefs[index]}
//                                 style={styles.otpInput}
//                                 value={digit}
//                                 onChangeText={(value) => handleOtpChange(value, index)}
//                                 keyboardType="numeric"
//                                 maxLength={1}
//                                 autoFocus={index === 0}
//                             />
//                         ))}
//                     </View>

//                     <TouchableOpacity style={styles.button} onPress={handleContinueOTP}>
//                         <Text style={[globalStyles.textRegular(14), styles.buttonText]}>Continue</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.resendbutton} onPress={handleResendOTP} disabled={isResendDisabled}>
//                         <Text style={[globalStyles.textRegular(14), styles.resendbuttonText]}>
//                             {isResendDisabled ? `Resend in (${timer}s)` : "Resend OTP"}
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </SafeAreaView>
//     );
// };

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: "#fff",
//     },
//     backgroundContainer: {
//         flex: 1,
//         position: "relative",
//     },
//     backgroundImage: {
//         position: "absolute",
//         top: 0,
//         left: 0,
//         right: 0,
//         height: "50%",
//     },
//     container: {
//         flex: 1,
//         paddingHorizontal: 20,
//     },
//     title: {
//         fontSize: 36,
//         fontWeight: "500",
//         color: "#494d58",
//         marginBottom: 10,
//     },
//     subtitle: {
//         fontSize: 16,
//         color: "#8f939e",
//         marginBottom: 16,
//     },
//     otpContainer: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         width: "100%",
//         marginBottom: 16,
//     },
//     otpInput: {
//         width: 75.5,
//         height: 72,
//         borderWidth: 2,
//         borderRadius: 8,
//         borderColor: "#f0eff4",
//         textAlign: "center",
//         fontSize: 24,
//         marginHorizontal: 4,
//     },
//     button: {
//         backgroundColor: "#07624c",
//         paddingVertical: 12,
//         borderRadius: 32,
//         marginTop: 12,
//     },
//     buttonText: {
//         color: "#fff",
//         fontSize: 18,
//         textAlign: "center",
//     },
//     resendbutton: {
//         backgroundColor: "#eceff7",
//         paddingVertical: 12,
//         borderRadius: 32,
//         marginTop: 12,
//     },
//     resendbuttonText: {
//         color: "#76777b",
//         fontSize: 16,
//         textAlign: "center",
//     },
// });

// export default OtpScreen;

// Hard Coded Otp

import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  Keyboard,
  StyleSheet,
  Alert,
} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {globalStyles} from '../utils/Constants';
import Logo from '../components/common/Logo';
import {TextRegular, TextSemibold} from '../utils/CustomText';
import Colors from '../utils/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiService from '../services/api/apiService';
import {Logger} from '../services/utils/logger';
import wsService from '../services/websocket/websocketService';
import {verifySessionToken} from '../utils/sessionManager';
import {getDeviceDetails} from '../utils/devicedetails';
import {useAuth} from '../hooks/useAuth';

const OtpScreen = ({navigation}) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [errorMessage, setErrorMessage] = useState('');
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const route = useRoute();
  const phoneNumber = route.params?.phoneNumber || '';
  const countryCode = route.params?.countryCode || '+91-';
  const inputRefs = useRef([...Array(4)].map(() => React.createRef()));
  const {fetchCompaniesData} = useAuth();

  /** OTP Resend Timer */
  const handleResendOTP = async () => {
    if (isResendDisabled || resending) return;

    try {
      setResending(true);
      Logger.info('OTP: resend requested', {mobileNumber: phoneNumber});
      const response = await apiService.sendOtp({mobileNumber: phoneNumber});

      if (response?.status) {
        setTimer(30);
        setIsResendDisabled(true);
        Logger.info('OTP: resend success', {message: response?.message});
        Alert.alert('Success', response?.message || 'OTP resent successfully');
      } else {
        Logger.warn('OTP: resend failed', {message: response?.message});
        Alert.alert('Error', response?.message || 'Failed to resend OTP');
      }
    } catch (error) {
      Logger.error('OTP: resend error', error);
      Alert.alert('Error', error.message || 'Failed to resend OTP');
    } finally {
      setResending(false);
    }
  };

  const handleContinueOTP = async () => {
    Keyboard.dismiss(); // Close the keyboard
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== otp.length) {
      setErrorMessage('Please enter the 4-digit OTP');
      return;
    }
    if (verifying) {
      return;
    }

    setVerifying(true);
    Logger.info('OTP: verifying', {mobileNumber: phoneNumber, otp: enteredOtp});
    try {
      const response = await apiService.verifyOtp({
        mobileNumber: phoneNumber,
        otp: enteredOtp,
      });
      if (response?.status) {
        const token = response?.data?.token;
        if (!token) {
          throw new Error('Token missing in verification response');
        }

        // Step 1: Save token
        await AsyncStorage.setItem('authToken', token);
        const preview = token.length > 6 ? `${token.slice(0, 6)}...` : token;
        Logger.info('OTP: auth token saved', {
          tokenPreview: preview,
        });
        await AsyncStorage.removeItem('loggedOut');
        setErrorMessage('');

        // Step 2: Verify token with verify API
        console.log('🔍 [OTP] Step 2: Verifying token with verify API...');
        Logger.info('OTP: Verifying token with verify API');
        const verifyResponse = await apiService.verifyToken(token);
        console.log('📋 [OTP] Verify API response:', verifyResponse);
        Logger.info('OTP: Verify API response', verifyResponse);

        if (!verifyResponse?.status) {
          throw new Error('Token verification failed');
        }

        // Step 3: Sync verification data (sets onboardingDone based on name)
        const verifyData = verifyResponse?.data || {};
        const nameValue = verifyData?.name;
        const isPairedFromAPI = verifyData?.isPaired === true;

        // Check if name exists and is not null/empty
        const hasProfileName =
          nameValue !== null &&
          nameValue !== undefined &&
          typeof nameValue === 'string' &&
          nameValue.trim().length > 0;

        console.log('🔍 [OTP] Profile name check from verify API:', {
          nameValue,
          nameType: typeof nameValue,
          isNull: nameValue === null,
          isUndefined: nameValue === undefined,
          trimmedLength:
            typeof nameValue === 'string' ? nameValue.trim().length : 'N/A',
          hasProfileName,
        });

        // Clear onboardingDone first, then set only if name exists
        await AsyncStorage.removeItem('onboardingDone');
        if (hasProfileName) {
          await AsyncStorage.setItem('onboardingDone', 'true');
          await AsyncStorage.setItem('userName', nameValue.trim());
          console.log('✅ [OTP] Onboarding marked as done (name exists)');
        } else {
          await AsyncStorage.removeItem('userName');
          console.log('❌ [OTP] Onboarding NOT done (no name)');
        }

        // Set pairing status
        await AsyncStorage.setItem(
          'isPaired',
          isPairedFromAPI ? 'true' : 'false',
        );

        // Step 4: Update pairing details (PUT /pairing) with device info
        try {
          let devicePayload = null;
          const storedDeviceInfo = await AsyncStorage.getItem('deviceInfo');
          if (storedDeviceInfo) {
            devicePayload = JSON.parse(storedDeviceInfo);
          } else {
            devicePayload = await getDeviceDetails();
            await AsyncStorage.setItem(
              'deviceInfo',
              JSON.stringify(devicePayload),
            );
          }
          if (devicePayload) {
            Logger.info(
              'OTP: Updating pairing details after login',
              devicePayload,
            );
            await apiService.updatePairing({
              manufacturer: devicePayload.manufacturer,
              model: devicePayload.model,
              isAndroid: devicePayload.isAndroid,
              appVersion: devicePayload.appVersion,
            });
          } else {
            Logger.warn('OTP: No device info available for updatePairing');
          }
        } catch (pairingUpdateError) {
          console.log('❌ [OTP] updatePairing error:', pairingUpdateError);
          Logger.error(
            'OTP: Failed to update pairing details',
            pairingUpdateError,
          );
        }

        // Step 5: Connect WebSocket (don't block navigation)
        console.log('🔌 [OTP] Step 5: Connecting WebSocket...');
        Logger.info('OTP: Connecting WebSocket after token verification');
        wsService.connect().catch(wsError => {
          console.log('❌ [OTP] WebSocket connection error:', wsError);
          Logger.error('OTP: WebSocket connection failed', wsError);
          // Don't block navigation if WebSocket fails
        });

        // Step 6: Fetch companies so Dashboard shows the latest list (without manual refresh)
        if (typeof fetchCompaniesData === 'function') {
          try {
            Logger.info('OTP: Fetching companies immediately after login');
            await fetchCompaniesData({force: true});
          } catch (companiesError) {
            Logger.error(
              'OTP: Failed to fetch companies after login',
              companiesError,
            );
          }
        }

        // Step 7: Navigate based on profile name
        const nextScreen = hasProfileName ? 'MainTabs' : 'getStarted';

        Logger.info('OTP: verification success - navigating', {
          isPairedFromAPI,
          message: response?.message,
          nameValue,
          hasProfileName,
          nextScreen,
        });

        console.log('🚀 [OTP] Step 5: Navigating to:', nextScreen);

        navigation.replace(nextScreen);
      } else {
        setErrorMessage(response?.message || 'OTP does not match');
      }
    } catch (error) {
      setErrorMessage(error.message || 'Failed to verify OTP');
    } finally {
      setVerifying(false);
    }
  };

  // const determinePairedStatus = async serverFlag => {
  //   if (serverFlag === true) {
  //     await AsyncStorage.setItem('isPaired', 'true');
  //     Logger.info('OTP: server indicates paired');
  //     return true;
  //   }

  //   let isPairedFromAPI = false;
  //   const pairedFlag = await AsyncStorage.getItem('isPaired');
  //   if (pairedFlag === 'true') {
  //     isPairedFromAPI = true;
  //   } else {
  //     const cachedCompanies = await AsyncStorage.getItem('cachedCompanies');
  //     const savedGuid = await AsyncStorage.getItem('SELECTED_GUID');
  //     if ((cachedCompanies && cachedCompanies !== '[]') || savedGuid) {
  //       isPairedFromAPI = true;
  //       await AsyncStorage.setItem('isPaired', 'true');
  //     }
  //   }

  //   Logger.info('OTP: derived pairing status', {isPairedFromAPI});
  //   return isPairedFromAPI;
  // };

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Clear error message when user edits OTP
    if (errorMessage) {
      setErrorMessage('');
    }

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1].current.focus(); // Move to next field
    }
  };

  /** Handle Backspace */
  const handleOtpKeyPress = (event, index) => {
    if (event.nativeEvent.key === 'Backspace') {
      const newOtp = [...otp];
      if (otp[index]) {
        // Clear current input
        newOtp[index] = '';
      } else if (index > 0) {
        // Move to the previous field and clear it
        newOtp[index - 1] = '';
        inputRefs.current[index - 1].current.focus();
      }
      setOtp(newOtp);
    }
  };

  /** Timer Effect */
  useEffect(() => {
    let interval;
    if (isResendDisabled && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else {
      setIsResendDisabled(false);
    }
    return () => clearInterval(interval);
  }, [timer, isResendDisabled]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundContainer}>
        <ImageBackground
          source={require('../assets/Group37.png')}
          style={styles.backgroundImage}
          resizeMode="cover">
          <View style={styles.overlay} />
        </ImageBackground>

        <View style={styles.container}>
          <Logo />
          <TextSemibold
            fontSize={36}
            color={Colors.primaryTitle}
            fontWeight={500}
            style={styles.title}>
            We’ve sent code to your WhatsApp number
          </TextSemibold>

          <TextRegular
            fontSize={14}
            color={Colors.secondaryText}
            style={styles.subtitle}>
            Code has been sent to {countryCode}
            {phoneNumber}
          </TextRegular>

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={inputRefs.current[index]}
                style={styles.otpInput}
                value={digit}
                onChangeText={value => handleOtpChange(value, index)}
                keyboardType="numeric"
                maxLength={1}
                autoFocus={index === 0}
                onKeyPress={event => handleOtpKeyPress(event, index)}
              />
            ))}
          </View>
          {errorMessage ? (
            <Text style={styles.errorText}>{errorMessage}</Text>
          ) : null}

          <TouchableOpacity
            style={[styles.button, verifying && styles.buttonDisabled]}
            onPress={handleContinueOTP}
            disabled={verifying}>
            <TextRegular
              fontSize={18}
              color={Colors.white}
              style={styles.buttonText}>
              Continue
            </TextRegular>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resendButton}
            onPress={handleResendOTP}
            disabled={isResendDisabled || resending}>
            <TextRegular
              fontSize={18}
              color={'#76777b'}
              style={styles.resendButtonText}>
              Resend
            </TextRegular>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  backgroundContainer: {
    flex: 1,
    position: 'relative',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    marginBottom: 10,
  },
  subtitle: {
    marginBottom: 16,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  otpInput: {
    width: 75.5,
    height: 72,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: Colors.border,
    textAlign: 'center',
    fontSize: 24,
    marginHorizontal: 4,
  },
  button: {
    backgroundColor: '#07624c',
    paddingVertical: 12,
    borderRadius: 32,
    marginTop: 12,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    textAlign: 'center',
  },
  resendButton: {
    backgroundColor: '#eceff7',
    paddingVertical: 12,
    borderRadius: 32,
    marginTop: 12,
  },
  resendButtonText: {
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    textAlign: 'start',
    marginBottom: 4,
    marginLeft: 4,
  },
});

export default OtpScreen;
