// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { Checkbox } from 'react-native-paper';
// import { useNavigation } from '@react-navigation/native';

// const TermsCheckbox = ({ checked, setChecked }) => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.containernew}>
//       <Checkbox
//         status={checked ? 'checked' : 'unchecked'}
//         onPress={() => setChecked(!checked)}
//         color="#008000"
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   containernew: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     // marginBottom: 20,
//   },
//   link: {
//     color: '#007AFF',
//     textDecorationLine: 'underline',
//   },
// });

// export default TermsCheckbox;

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import {Checkbox} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const TermsCheckbox = ({checked, setChecked}) => {
  const navigation = useNavigation();

  return (
    <TouchableWithoutFeedback onPress={() => setChecked(!checked)}>
      <View style={styles.containernew}>
        <Checkbox
          status={checked ? 'checked' : 'unchecked'}
          color={checked ? '#2E7D32' : Colors.black}
          uncheckedColor="#000"
        />
      </View>
    </TouchableWithoutFeedback>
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
