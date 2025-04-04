// import React from 'react';
// import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
// import Feather from 'react-native-vector-icons/Feather';
// import {useNavigation} from '@react-navigation/native';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const Header = ({
//   title,
//   leftIcon,
//   rightIcon, // optional
//   onLeftPress,
//   onRightPress,
//   style
// }) => {
//   const navigation = useNavigation();

//   return (
//     <View style={[styles.header , style]}>
//       <TouchableOpacity onPress={onLeftPress || navigation.goBack}>
//         <Feather name={leftIcon} size={24} color="#8F939E" />
//       </TouchableOpacity>

//       <Text style={styles.headerTitle}>{title}</Text>

//       {/* Conditionally render right icon only if it's provided */}
//       {rightIcon && (
//         <TouchableOpacity onPress={onRightPress}>
//           <Feather name={rightIcon} size={24} color="#8F939E" />
//         </TouchableOpacity>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: 'white',
//     paddingVertical: 20,
//     paddingHorizontal: 15,
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     textAlign: 'center',
//     flex: 1,
//     color: '#494D58',
//   },
// });

// export default Header;

import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import {TextRegular, TextSemibold} from '../../utils/CustomText';

const Header = ({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  style,
}) => {
  const navigation = useNavigation();

  return (
    <View style={[styles.header, style]}>
      <TouchableOpacity
        onPress={onLeftPress ? onLeftPress : () => navigation.goBack()}>
        <Feather name={leftIcon} size={24} color="#8F939E" />
      </TouchableOpacity>

      {/* <Text style={styles.headerTitle}>{title}</Text> */}
      <TextSemibold
        style={styles.headerTitle}
        fontSize={18}
        color={'494D58'}
        fontWeight="600">
        {title}
      </TextSemibold>

      <View style={styles.rightIconContainer}>
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress}>
            <Feather name={rightIcon} size={24} color="#8F939E" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  headerTitle: {
    // fontSize: 18,
    // fontWeight: '600',
    textAlign: 'center',
    // color: '#494D58',
    flex: 1, // Keeps the title centered
  },
  rightIconContainer: {
    width: 30, // Reserves space to prevent shifting
    alignItems: 'flex-end',
  },
});

export default Header;
