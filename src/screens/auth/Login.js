import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Alert,
  SafeAreaView,
} from 'react-native';
// import {globalStyles, Icons} from '../utils/Constants';

import {Logo} from '../../components/common';
import Colors from '../../utils/Colors';
import apiService from '../../services';
import CountryPickernew from '../../components/common/CountryPicker';
import { Logger } from '../../services';
import { navigateNext } from '../../navigation/FlowController';
import {TextMedium, TextSemibold } from '../../utils/CustomText';

const LoginScreen = ({navigation}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showButton, setShowButton] = useState(true);
  const [countryCode, setCountryCode] = useState('+91');
  const [sendingOtp, setSendingOtp] = useState(false);

 const handleSendOTP = async () => {
   if (!phoneNumber || phoneNumber.length < 10) {
     return; // or you can show a toast if needed
   }

   if (sendingOtp) return;

   setSendingOtp(true);

   try {
     Logger.info('Login: sending OTP', {mobileNumber: phoneNumber});
     const response = await apiService.sendOtp({mobileNumber: phoneNumber});

     if (response?.status) {
       Logger.info('Login: OTP sent', {status: response.status});

       // ⭐ DIRECT NAVIGATION — NO ALERT ⭐
       navigateNext(navigation, 'AFTER_LOGIN', {
         phoneNumber,
         countryCode,
       });
     } else {
       Logger.warn('Login: OTP failed', {message: response?.message});
     }
   } catch (error) {
     Logger.error('Login: OTP request error', error);
   } finally {
     setSendingOtp(false);
   }
 };


  const handleCountrySelect = country => {
    console.log('Selected Country:', country);
    setCountryCode(country.callingCode); // Assuming country.callingCode gives the country code
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundContainer}></View>

      <ImageBackground
        source={require('../../assets/Group37.png')}
        style={styles.backgroundImage}
        resizeMode="cover">
        <View style={styles.overlay} />
      </ImageBackground>
      <View style={styles.container}>
        {/* Logo and Text in same row */}
        <Logo />

        <TextSemibold fontSize={36} color={Colors.primaryTitle}>
          Enter your WhatsApp Number
        </TextSemibold>

        {/* Inputs in one row */}

        <CountryPickernew
          onSelect={handleCountrySelect}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          Icons={Icons}
          setShowButton={setShowButton}
          setCountryCode={setCountryCode}
        />
        {/* OTP Button */}
        {showButton && (
          <TouchableOpacity
            style={styles.button}
            onPress={handleSendOTP}
            disabled={sendingOtp}>
            <TextMedium fontSize={18} color={Colors.white}>
              Send OTP
            </TextMedium>
          </TouchableOpacity>
        )}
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
  button: {
    backgroundColor: '#07624c',
    paddingVertical: 10,
    borderRadius: 32,
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    textAlign: 'center',
  },
});

export default LoginScreen;

// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ImageBackground, Alert, SafeAreaView, StyleSheet, Dimensions } from "react-native";
// import { globalStyles, Icons } from "../../Utils/Constants";
// import CountryPickernew from "../../common/Countrypicker";
// import Logo from "../../common/Logo";

// const { width, height } = Dimensions.get("window");

// const LoginScreen = ({ navigation }) => {
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [showButton, setShowButton] = useState(true);

//   const handleSendOTP = () => {
//     if (!phoneNumber || phoneNumber.length < 10) {
//       Alert.alert("Invalid Phone Number", "Please enter a valid 10-digit phone number.");
//       return;
//     }
//     navigation.navigate("otp1", { phoneNumber });
//   };

//   const handleCountrySelect = (country) => {
//     console.log("Selected Country:", country);
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <ImageBackground
//         source={require("../../../assets/Group37.png")}
//         style={styles.backgroundImage}
//         resizeMode="cover"
//       >
//         <View style={styles.overlay} />
//       </ImageBackground>
//       <View style={styles.container}>
//         <Logo />
//         <Text style={[globalStyles.textSemibold(0.09 * width), styles.title]}>Enter your WhatsApp Number</Text>
//         <CountryPickernew
//           onSelect={handleCountrySelect}
//           phoneNumber={phoneNumber}
//           setPhoneNumber={setPhoneNumber}
//           Icons={Icons}
//           setShowButton={setShowButton}
//         />
//         {showButton && (
//           <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
//             <Text style={[globalStyles.textMedium(0.04 * width), styles.buttonText]}>Send OTP</Text>
//           </TouchableOpacity>
//         )}
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   backgroundImage: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     height: height * 0.4,
//     width: width,
//   },
//   container: {
//     flex: 1,
//     paddingHorizontal: width * 0.05,
//     justifyContent: "start",
//     alignItems: "start",
//   },
//   title: {
//     color: "#494d58",
//     textAlign: "start",
//     marginBottom: height * 0.02,
//   },
//   button: {
//     backgroundColor: "#07624c",
//     paddingVertical: height * 0.015,
//     paddingHorizontal: width * 0.25,
//     borderRadius: width * 0.08,
//     marginTop: height * 0.02,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "#fff",
//     textAlign: "center",
//   },
// });

// export default LoginScreen;
