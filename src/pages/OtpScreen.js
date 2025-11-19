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
} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {globalStyles} from '../utils/Constants';
import Logo from '../components/common/Logo';
import {TextRegular, TextSemibold} from '../utils/CustomText';
import Colors from '../utils/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {navigateNext} from '../navigation/FlowController';

const OtpScreen = ({navigation}) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [errorMessage, setErrorMessage] = useState('');
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const route = useRoute();
  const phoneNumber = route.params?.phoneNumber || '';
  const countryCode = route.params?.countryCode || '+91-';
  const inputRefs = useRef([...Array(4)].map(() => React.createRef()));

  const CORRECT_OTP = '1234'; // Hardcoded OTP for now

  /** OTP Resend Timer */
  const handleResendOTP = () => {
    if (isResendDisabled) return;

    setTimer(30);
    setIsResendDisabled(true);

    const interval = setInterval(() => {
      setTimer(prevTimer => {
        if (prevTimer <= 1) {
          clearInterval(interval);
          setIsResendDisabled(false);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);
  };

  const handleContinueOTP = async () => {
    Keyboard.dismiss(); // Close the keyboard
    const enteredOtp = otp.join('');
    if (enteredOtp === CORRECT_OTP) {
      setErrorMessage(''); // Clear error message
      // Determine paired status (backward-compatible):
      // 1) explicit flag 'isPaired'
      // 2) presence of cached companies or a saved GUID implies paired
      let isPairedFromAPI = false;
      const pairedFlag = await AsyncStorage.getItem('isPaired');
      if (pairedFlag === 'true') {
        isPairedFromAPI = true;
      } else {
        const cachedCompanies = await AsyncStorage.getItem('cachedCompanies');
        const savedGuid = await AsyncStorage.getItem('SELECTED_GUID');
        if ((cachedCompanies && cachedCompanies !== '[]') || savedGuid) {
          isPairedFromAPI = true;
          await AsyncStorage.setItem('isPaired', 'true');
        }
      }
      // Clear loggedOut flag and ensure companies are available
      await AsyncStorage.removeItem('loggedOut');
      try {
        // Lazy import to avoid circular deps
        const {AuthContext} = require('../context/AuthContext');
        const ReactCtx = require('react');
        // We cannot use hooks here dynamically; instead rely on cached companies path
      } catch (e) {}
      await navigateNext(navigation, 'AFTER_OTP', {isPairedFromAPI});
    } else {
      setErrorMessage('OTP does not match');
    }
  };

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

          <TouchableOpacity style={styles.button} onPress={handleContinueOTP}>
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
            disabled={isResendDisabled}>
            <TextRegular
              fontSize={18}
              color={'#76777b'}
              style={styles.resendButtonText}>
              {isResendDisabled ? `Resend in (${timer}s)` : 'Resend OTP'}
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
