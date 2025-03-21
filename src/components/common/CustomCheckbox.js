// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { Checkbox } from 'react-native-paper';
// import { useNavigation } from '@react-navigation/native';

// const TermsCheckbox = ({ checked, setChecked }) => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.container}>
//       <Checkbox
//         status={checked ? 'checked' : 'unchecked'}
//         onPress={() => setChecked(!checked)}
//         color="#008000"
//       />
//       <Text style={styles.text}>
//         Accept{' '}
//         <TouchableOpacity onPress={() => navigation.navigate('Terms')}>
//           <Text style={styles.link}>Terms and Conditions</Text>
//         </TouchableOpacity>{' '}
//         &{' '}
//         <TouchableOpacity onPress={() => navigation.navigate('PrivacyPolicy')}>
//           <Text style={styles.link}>Privacy Policy</Text>
//         </TouchableOpacity>
//       </Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//     flexWrap: 'wrap', // Ensures text doesn't break unexpectedly
//   },
//   text: {
//     fontSize: 14,
//     color: '#555',
//     flexShrink: 1, // Allows text to take available space
//   },
//   link: {
//     color: '#007AFF',
//     textDecorationLine: 'underline',
//   },
// });

// export default TermsCheckbox;


// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { Checkbox } from 'react-native-paper';
// import { useNavigation } from '@react-navigation/native';

// const TermsCheckbox = ({ checked, setChecked }) => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.container}>
//       <Checkbox
//         status={checked ? 'checked' : 'unchecked'}
//         onPress={() => setChecked(!checked)}
//         color="#008000"
//       />
//       <Text style={styles.text}>
//         Accept{' '}
//         <Text style={styles.link} onPress={() => navigation.navigate('Terms')}>
//           Terms and Conditions
//         </Text>{' '}
//         &{' '}
//         <Text style={styles.link} onPress={() => navigation.navigate('PrivacyPolicy')}>
//           Privacy Policy
//         </Text>
//       </Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   text: {
//     fontSize: 14,
//     color: '#555',
//     flexShrink: 1,
//     flexWrap: 'wrap', 
//   },
//   link: {
//     color: '#007AFF',
//     textDecorationLine: 'underline',
//   },
// });

// export default TermsCheckbox;



import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Checkbox } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const TermsCheckbox = ({ checked, setChecked }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.containernew}>
      <Checkbox
        status={checked ? 'checked' : 'unchecked'}
        onPress={() => setChecked(!checked)}
        color="#008000"
      />
    </View>
  );
};


const styles = StyleSheet.create({
  containernew: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginBottom: 20,
  },
  link: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
});

export default TermsCheckbox;