// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Modal,
//   FlatList,
// } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const currencies = ['INR', 'USD', 'EUR', 'GBP', 'JPY'];
// const currencySymbols = {
//   INR: '₹',
//   USD: '$',
//   EUR: '€',
//   GBP: '£',
//   JPY: '¥',
// };

// const AmountInputWithCurrency = () => {
//   const [selectedCurrency, setSelectedCurrency] = useState('INR');
//   const [showCurrencyModal, setShowCurrencyModal] = useState(false);
//   const [amount, setAmount] = useState('');

//   const handleCurrencySelect = currency => {
//     setSelectedCurrency(currency);
//     setShowCurrencyModal(false);
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>Amount</Text>

//       <View style={styles.inputWrapper}>
//         {/* Currency Selector */}
//         <TouchableOpacity
//           onPress={() => setShowCurrencyModal(true)}
//           style={styles.currencyBox}>
//           <Text style={styles.currencyText}>{selectedCurrency}</Text>
//           <Ionicons name="chevron-down" size={16} color="#6e7191" />
//         </TouchableOpacity>

//         {/* Divider */}
//         <View style={styles.divider} />

//         {/* Amount Input */}
//         <Text style={styles.currency}>
//           {currencySymbols[selectedCurrency] || selectedCurrency}
//         </Text>

//         <TextInput
//           placeholder="5000000"
//           placeholderTextColor={Colors.secondaryText}
//           value={amount}
//           onChangeText={setAmount}
//           keyboardType="numeric"
//           style={styles.amountInput}
//         />
//       </View>

//       {/* Currency Modal */}
//       <Modal visible={showCurrencyModal} transparent animationType="slide">
//         <View style={styles.modalBackground}>
//           <View style={styles.modalContainer}>
//             <FlatList
//               data={currencies}
//               keyExtractor={item => item}
//               renderItem={({item}) => (
//                 <TouchableOpacity
//                   onPress={() => handleCurrencySelect(item)}
//                   style={styles.currencyOption}>
//                   <Text style={{fontSize: 16}}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {},
//   label: {
//     marginTop: 8,
//     color: Colors.secondaryText,
//     marginBottom: 6,
//     fontSize: 12,
//   },
//   inputWrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     backgroundColor: Colors.white,
//   },
//   currencyBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingRight: 8,
//   },
//   currencyText: {
//     color: '#00A36C',
//     fontWeight: '600',
//     marginRight: 4,
//   },
//   divider: {
//     height: '70%',
//     width: 1,
//     backgroundColor: '#e4e4e4',
//     marginRight: 8,
//   },
//   currency: {
//     color: '#6e7191',
//     fontSize: 16,
//     marginRight: 4,
//   },
//   amountInput: {
//     flex: 1,
//     fontSize: 16,
//     paddingVertical: 12,
//     color: '#333',
//   },
//   modalBackground: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     backgroundColor: 'rgba(0,0,0,0.3)',
//   },
//   modalContainer: {
//     backgroundColor: Colors.white,
//     padding: 20,
//     borderTopLeftRadius: 16,
//     borderTopRightRadius: 16,
//   },
//   currencyOption: {
//     paddingVertical: 12,
//   },
// });

// export default AmountInputWithCurrency;

import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';

const currencySymbol = '₹';

const AmountInputWithCurrency = ({label = 'Amount'}) => {
  const [amount, setAmount] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputWrapper}>
        {/* Static Currency Display */}
        <View style={styles.currencyBox}>
          <Text style={styles.currencyText}>INR</Text>
          {/* <Ionicons name="chevron-down" size={16} color="#6e7191" /> */}
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Amount Input */}
        <Text style={styles.currency}>{currencySymbol}</Text>

        <TextInput
          placeholder="5000000"
          placeholderTextColor={Colors.secondaryText}
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={styles.amountInput}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  label: {
    marginTop: 8,
    color: Colors.secondaryText,
    marginBottom: 6,
    fontSize: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: Colors.white,
  },
  currencyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  },
  currencyText: {
    color: '#00A36C',
    fontWeight: '600',
    marginRight: 4,
  },
  divider: {
    height: '70%',
    width: 1,
    backgroundColor: '#e4e4e4',
    marginRight: 8,
  },
  currency: {
    color: '#6e7191',
    fontSize: 16,
    marginRight: 4,
  },
  amountInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: '#333',
  },
});

export default AmountInputWithCurrency;
