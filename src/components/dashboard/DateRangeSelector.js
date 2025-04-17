// import React, {useState} from 'react';
// import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
// import Colors from '../../utils/Colors';

// const DateRangeSelector = ({onRangeChange}) => {
//   const [selectedRange, setSelectedRange] = useState('7D');

//   const ranges = ['7D', '1M', '3M', '6M'];

//   const handleSelect = range => {
//     setSelectedRange(range);
//     onRangeChange(range);
//   };

//   return (
//     <View style={styles.container}>
//       {ranges.map(range => (
//         <TouchableOpacity
//           key={range}
//           onPress={() => handleSelect(range)}
//           style={[
//             styles.button,
//             selectedRange === range
//               ? styles.selectedButton
//               : styles.unselectedButton,
//           ]}>
//           <Text
//             style={[
//               styles.text,
//               selectedRange === range
//                 ? styles.selectedText
//                 : styles.unselectedText,
//             ]}>
//             {range}
//           </Text>
//         </TouchableOpacity>
//       ))}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginVertical: 10,
//     backgroundColor: Colors.backgroundColorPrimary, // Assume container background
//     padding: 6,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   button: {
//     paddingVertical: 8,
//     paddingHorizontal: 30,
//     borderRadius: 6,
//   },
//   selectedButton: {
//     backgroundColor: Colors.white, // Only highlight selected button
//     borderColor: Colors.black, // Subtle black outline for selection
//   },
//   unselectedButton: {
//     backgroundColor: 'transparent',
//   },
//   text: {
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
//   selectedText: {
//     color: Colors.black, // Black text for selected button
//   },
//   unselectedText: {
//     color: '#838F9A', // Black text for unselected buttons
//   },
// });

// export default DateRangeSelector;


import React, {useState} from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';

const DateRangeSelector = ({onRangeChange}) => {
  const [selectedRange, setSelectedRange] = useState('7D');
  const ranges = ['7D', '1M', '3M', '6M'];

  const handleSelect = range => {
    setSelectedRange(range);
    onRangeChange?.(range);
  };

  return (
    <View style={styles.container}>
      {ranges.map(range => {
        const isSelected = range === selectedRange;
        return (
          <Pressable
            key={range}
            onPress={() => handleSelect(range)}
            style={({pressed}) => [
              styles.button,
              isSelected ? styles.selectedButton : styles.unselectedButton,
              pressed && styles.pressedButton,
            ]}
            accessibilityRole="button"
            accessibilityState={{selected: isSelected}}
            testID={`range-button-${range}`}>
            <Text
              style={[
                styles.text,
                isSelected ? styles.selectedText : styles.unselectedText,
              ]}>
              {range}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
    backgroundColor: Colors.backgroundColorPrimary,
    padding: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 30,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  unselectedButton: {
    backgroundColor: 'transparent',
  },
  pressedButton: {
    opacity: 0.7,
  },
  text: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  selectedText: {
    color: Colors.black,
  },
  unselectedText: {
    color: '#838F9A',
  },
});

export default DateRangeSelector;
