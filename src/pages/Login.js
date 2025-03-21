import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Modal,
  ImageBackground,
  Alert,
  SafeAreaView,
} from 'react-native';
import {globalStyles, Icons} from '../utils/Constants';

import CountryPickernew from '../components/common/Countrypicker';
import Logo from '../components/common/Logo';

const LoginScreen = ({navigation}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showButton, setShowButton] = useState(true);
  const [countryCode, setCountryCode] = useState('+91');

  const handleSendOTP = () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert(
        'Invalid Phone Number',
        'Please enter a valid 10-digit phone number.',
      );
      return;
    }
    // Add your OTP sending logic here
    // Alert.alert("OTP Sent", `OTP sent to +${callingCode} ${phoneNumber}`);
    navigation.navigate('otp', {phoneNumber, countryCode});
  };

  const handleCountrySelect = country => {
    console.log('Selected Country:', country);
    setCountryCode(country.callingCode); // Assuming country.callingCode gives the country code
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundContainer}></View>

      <ImageBackground
        source={require('../assets/Group37.png')}
        style={styles.backgroundImage}
        resizeMode="cover">
        <View style={styles.overlay} />
      </ImageBackground>
      <View style={styles.container}>
        {/* Logo and Text in same row */}
        <Logo />

        {/* <Text style={styles.title}>Enter your WhatsApp Number</Text> */}
        <Text style={[globalStyles.textSemibold(36), {color: '#494d58'}]}>
          Enter your WhatsApp Number
        </Text>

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
          <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
            <Text style={[globalStyles.textMedium(14), styles.buttonText]}>
              Send OTP
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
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
    paddingVertical: 12,
    paddingHorizontal: 120,
    borderRadius: 32,
    marginTop: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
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
