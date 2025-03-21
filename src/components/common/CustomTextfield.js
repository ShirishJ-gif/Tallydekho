
// import React from 'react';
// import { TextInput } from 'react-native-paper';

// const CustomTextInput = ({ placeholder, value, onChangeText, isDropdown, leftIcon }) => {
//   return (

//     <TextInput
//       value={value}
//       onChangeText={onChangeText}
//       mode="flat"
//       left={leftIcon ? <TextInput.Icon icon={() => leftIcon(24, '#000')} /> : null}
//       right={isDropdown ? <TextInput.Icon icon="chevron-down" /> : null}
//       placeholder={placeholder}
//       placeholderTextColor="#8F9393"
//       underlineColor="transparent"
//       activeUnderlineColor="transparent"
//       style={{
//         width: '100%',
//         marginBottom: 15,
//         backgroundColor: '#fff',
//         borderWidth: 1,
//         borderColor: '#ccc',
//         borderRadius: 8,
//         fontSize: 16,
//         height: 50,
//         paddingHorizontal: 12,
//         justifyContent: 'center',
//       }}
//       theme={{
//         colors: {
//           primary: 'transparent',
//           text: '#000',
//           background: '#fff',
//         },
//       }}
//     />
//   );
// };

// export default CustomTextInput;


import React from 'react';
import { View } from 'react-native';
import { TextInput } from 'react-native-paper';

const CustomTextInput = ({ placeholder, value, onChangeText, isDropdown, leftIcon }) => {
  return (
    <View
      style={{
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ccc',
        overflow: 'hidden',
        backgroundColor: '#fff',
        marginBottom: 10,
      }}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        mode="flat"
        left={leftIcon ? <TextInput.Icon icon={() => leftIcon(24, '#000')} /> : null}
        right={isDropdown ? <TextInput.Icon icon="chevron-down" /> : null}
        placeholder={placeholder}
        placeholderTextColor="#8F9393"
        underlineColor="transparent"
        activeUnderlineColor="transparent"
        style={{
          fontSize: 16,
          height: 50,
          backgroundColor: 'transparent',
        }}
        theme={{
          colors: {
            primary: 'transparent',
            text: '#000',
            background: 'transparent',
          },
        }}
      />
    </View>
  );
};

export default CustomTextInput;
