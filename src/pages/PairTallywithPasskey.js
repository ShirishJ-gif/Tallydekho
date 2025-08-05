// import React, { useRef, useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput } from 'react-native';

// import { globalStyles, Icons } from '../../Utils/Constants';
// import BackgroundWrapper from '../../common/Backgroundwrapper';

// const PairTallywithPasskey = ({ navigation }) => {
//     const [pairKey, setPairKey] = useState(['', '', '', '']);
//     const inputRefs = [useRef(), useRef(), useRef(), useRef()];

//     const handleChange = (text, index) => {
//         if (text.length > 1) return;
//         const newPairKey = [...pairKey];
//         newPairKey[index] = text;
//         setPairKey(newPairKey);

//         if (text && index < 3) {
//             inputRefs[index + 1].current.focus();
//         }
//     };

//     const handleKeyPress = (e, index) => {
//         if (e.nativeEvent.key === 'Backspace' && !pairKey[index] && index > 0) {
//             inputRefs[index - 1].current.focus();
//         }
//     };

//     const next = () => {
//         navigation.navigate("pairnew");
//     };

//     return (
//         <BackgroundWrapper>
//             <TouchableOpacity
//                 style={styles.iconContainer}
//                 onPress={() => navigation.goBack()}
//             >
//                 <View style={styles.iconBackground}>
//                     {Icons.Left(24, '#07624c')}
//                 </View>
//             </TouchableOpacity>
//             <View style={styles.logoRow}>
//                 <Image source={require("../../../assets/Compnaylogo.png")} style={styles.logo} />
//                 <Text style={styles.tallyDekhoText}>Tallydekho</Text>
//             </View>
//             <Text style={[globalStyles.textSemibold(36), styles.heading]}>Input Your Tally Pair Key</Text>
//             <Text style={[globalStyles.textRegular(14), styles.subText]}>Please check your Tally application to see the pair key.</Text>
//             <View style={styles.inputContainer}>
//                 {pairKey.map((value, index) => (
//                     <TextInput
//                         key={index}
//                         ref={inputRefs[index]}
//                         style={styles.inputBox}
//                         value={value}
//                         maxLength={1}
//                         keyboardType="numeric"
//                         onChangeText={(text) => handleChange(text, index)}
//                         onKeyPress={(e) => handleKeyPress(e, index)}
//                     />
//                 ))}
//             </View>
//             <View style={styles.buttonContainer}>
//                 <TouchableOpacity style={styles.submitButton} onPress={next}>
//                     <Text style={[globalStyles.textMedium(14), styles.submitButtonText]}>Submit</Text>
//                 </TouchableOpacity>
//             </View>
//         </BackgroundWrapper>
//     );
// };

// const styles = StyleSheet.create({
//     iconContainer: {
//         marginTop: 15,
//     },
//     iconBackground: {
//         backgroundColor: Colors.white,
//         width: 50,
//         height: 50,
//         borderRadius: 25,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     logoRow: {
//         marginTop: 17,
//         paddingTop: 20,
//         flexDirection: "row",
//         marginBottom: 20,
//     },
//     logo: {
//         width: 32,
//         height: 32,
//         resizeMode: "contain",
//     },
//     tallyDekhoText: {
//         marginLeft: 15,
//         fontSize: 24,
//         fontWeight: "500",
//         color: "#fff",
//     },
//     heading: {
//         color: Colors.white,
//         marginTop: 10,
//     },
//     subText: {
//         color: '#93b1a3',
//         marginTop: 10,
//         paddingRight: 20,
//     },
//     inputContainer: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginTop: 20,
//     },
//     inputBox: {
//         width: 75,
//         height: 72,
//         borderWidth: 1,
//         borderColor: '#3d8574',
//         textAlign: 'center',
//         fontSize: 24,
//         color: Colors.white,
//         borderRadius: 10,
//         backgroundColor: '#00513b'
//     },
//     buttonContainer: {
//         alignItems: 'center',
//         marginTop: 30,
//     },
//     submitButton: {
//         backgroundColor: Colors.white,
//         paddingVertical: 15,
//         width: '100%',
//         borderRadius: 30,
//         alignSelf: 'center',
//     },
//     submitButtonText: {
//         fontSize: 16,
//         fontWeight: '500',
//         color: '#00513B',
//         textAlign: 'center',
//     },
// });

// export default PairTallywithPasskey;

import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Keyboard,
} from 'react-native';
import BackgroundWrapper from '../components/common/Backgroundwrapper';
import {globalStyles, Icons} from '../utils/Constants';
import {TextMedium, TextRegular, TextSemibold} from '../utils/CustomText';
import Colors from '../utils/Colors';

const PairTallywithPasskey = ({navigation}) => {
  const [pairKey, setPairKey] = useState(['', '', '', '']);
  const [error, setError] = useState(false);
  const inputRefs = [useRef(), useRef(), useRef(), useRef()];

  const handleChange = (text, index) => {
    if (text.length > 1) return;
    const newPairKey = [...pairKey];
    newPairKey[index] = text;
    setPairKey(newPairKey);
    setError(false); // Reset error when user types

    if (text && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !pairKey[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const checkKeyAndProceed = () => {
    Keyboard.dismiss(); // Close the keyboard

    const enteredKey = pairKey.join('');
    const correctKey = '1234';

    if (enteredKey === correctKey) {
      setError(false); // Remove error
      navigation.navigate('pairNew');
    } else {
      setError(true);
    }
  };

  return (
    <BackgroundWrapper>
      {/* <TouchableOpacity
        style={styles.iconContainer}
        onPress={() => navigation.goBack()}>
        <View style={styles.iconBackground}>{Icons.Left(24, '#07624c')}</View>
      </TouchableOpacity> */}
      <View style={styles.logoRow}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <Text style={styles.tallyDekhoText}>Tallydekho</Text>
      </View>
      <TextSemibold fontSize={36} color={Colors.white} style={styles.heading}>
        Input Your Tally Pair Key
      </TextSemibold>
      <TextRegular fontSize={14} color={'#93b1a3'} style={styles.subText}>
        Please check your Tally application to see the pair key.
      </TextRegular>
      <View style={styles.inputContainer}>
        {pairKey.map((value, index) => (
          <TextInput
            key={index}
            ref={inputRefs[index]}
            style={[styles.inputBox, error && styles.inputError]} // Change color on error
            value={value}
            maxLength={1}
            keyboardType="numeric"
            onChangeText={text => handleChange(text, index)}
            onKeyPress={e => handleKeyPress(e, index)}
          />
        ))}
      </View>
      {error && <Text style={styles.errorText}>Key does not match</Text>}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={checkKeyAndProceed}>
          <TextMedium
            fontSize={16}
            fontWeight={500}
            color={'#00513B'}
            style={styles.submitButtonText}>
            Submit
          </TextMedium>
        </TouchableOpacity>
      </View>
    </BackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    marginTop: 15,
  },
  iconBackground: {
    backgroundColor: Colors.white,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoRow: {
    marginTop: 50,
    paddingTop: 20,
    flexDirection: 'row',
    marginBottom: 20,
  },
  logo: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  tallyDekhoText: {
    marginLeft: 15,
    fontSize: 24,
    fontWeight: '500',
    color: Colors.white,
  },
  heading: {
    marginTop: 10,
  },
  subText: {
    marginTop: 10,
    paddingRight: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  inputBox: {
    width: 75,
    height: 72,
    borderWidth: 1,
    borderColor: '#3d8574',
    textAlign: 'center',
    fontSize: 24,
    color: Colors.white,
    borderRadius: 10,
    backgroundColor: '#00513b',
  },
  errorText: {
    color: Colors.white,
    textAlign: 'start',
    marginTop: 15,
    marginLeft: 5,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  submitButton: {
    backgroundColor: Colors.white,
    paddingVertical: 15,
    width: '100%',
    borderRadius: 30,
    alignSelf: 'center',
  },
  submitButtonText: {
    textAlign: 'center',
  },
});

export default PairTallywithPasskey;
