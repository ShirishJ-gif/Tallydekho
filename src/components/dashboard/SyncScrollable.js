// import React from 'react';
// import {View, Text, Image, ScrollView} from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// const SyncScrollable = () => {
//   return (
//     <ScrollView
//       style={styles.scrollContainer}
//       showsVerticalScrollIndicator={false}>
//       {/* Sync Notification with Horizontal Scrolling */}
//       <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//         {[1, 2, 3, 4].map((item, index) => (
//           <View key={index} style={styles.syncBanner}>
//             <Image
//               source={require('../../assets/logo.png')}
//               style={styles.syncLogo}
//             />
//             <View style={styles.syncTextContainer}>
//               <Text style={styles.syncText}>Sync your account with Tally!</Text>
//               <Text style={styles.syncSubText}>
//                 Sync for seamless management
//               </Text>
//             </View>
//             <Icon name="chevron-right" size={24} color="#fff" />
//           </View>
//         ))}
//       </ScrollView>
//     </ScrollView>
//   );
// };

// const styles = {
//   scrollContainer: {flex: 1, marginTop: 10},
//   syncBanner: {
//     backgroundColor: '#009688',
//     padding: 12,
//     borderRadius: 8,
//     marginVertical: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginHorizontal: 10, // Added margin for spacing in horizontal scroll
//     width: 350, // Ensures proper horizontal scrolling
//   },
//   syncLogo: {width: 24, height: 24, marginRight: 10},
//   syncTextContainer: {flex: 1},
//   syncText: {color: Colors.white, fontWeight: 'bold'},
//   syncSubText: {color: Colors.white},
// };

// export default SyncScrollable;

// import React, {useRef, useEffect} from 'react';
// import {View, Text, Image, ScrollView, Animated} from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// const SyncScrollable = () => {
//   const scrollViewRef = useRef(null);
//   const scrollX = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     let scrollValue = 0;
//     const interval = setInterval(() => {
//       scrollValue += 350; // Scroll by one banner width
//       if (scrollValue > 350 * 3) {
//         scrollValue = 0; // Reset to the start
//       }
//       scrollViewRef.current?.scrollTo({x: scrollValue, animated: true});
//     }, 2000); // Adjust scrolling speed

//     return () => clearInterval(interval); // Cleanup on unmount
//   }, []);

//   return (
//     <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
//       {/* Sync Notification with Auto-Scrolling */}
//       <ScrollView
//         ref={scrollViewRef}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         scrollEventThrottle={16}
//         pagingEnabled>
//         {[1, 2, 3, 4].map((item, index) => (
//           <View key={index} style={styles.syncBanner}>
//             <Image source={require('../../assets/logo.png')} style={styles.syncLogo} />
//             <View style={styles.syncTextContainer}>
//               <Text style={styles.syncText}>Sync your account with Tally!</Text>
//               <Text style={styles.syncSubText}>Sync for seamless management</Text>
//             </View>
//             <Icon name="chevron-right" size={24} color="#fff" />
//           </View>
//         ))}
//       </ScrollView>
//     </ScrollView>
//   );
// };

// const styles = {
//   scrollContainer: {flex: 1, marginTop: 10},
//   syncBanner: {
//     backgroundColor: '#009688',
//     padding: 12,
//     borderRadius: 8,
//     marginVertical: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginHorizontal: 10, // Spacing in horizontal scroll
//     width: 350, // Ensures proper horizontal scrolling
//   },
//   syncLogo: {width: 24, height: 24, marginRight: 10},
//   syncTextContainer: {flex: 1},
//   syncText: {color: Colors.white, fontWeight: 'bold'},
//   syncSubText: {color: Colors.white},
// };

// export default SyncScrollable;

import React, {useRef, useEffect, useState} from 'react';
import {View, Text, Image, FlatList, Dimensions, Animated} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Colors from '../../utils/Colors';

const SyncScrollable = () => {
  const {width} = Dimensions.get('window'); // Get full screen width
  const banners = [1, 2, 3, 4]; // Banner items

  const flatListRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = activeIndex + 1;

      // if (nextIndex >= banners.length) {
      //   // Smooth looping to first item
      //   flatListRef.current?.scrollToIndex({index: 0, animated: false});
      //   nextIndex = 0;
      // } else {
      // }
      flatListRef.current?.scrollToOffset({
        offset: (nextIndex % banners.length) * width,
        animated: nextIndex < banners.length,
      });
      if (nextIndex >= banners.length) {
        nextIndex = 0;
      }

      setActiveIndex(nextIndex);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <View style={styles.container}>
      <FlatList
        removeClippedSubviews={false}
        ref={flatListRef}
        data={banners}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {x: scrollX}}}],
          {useNativeDriver: false},
        )}
        onMomentumScrollEnd={event => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setActiveIndex(index);
        }}
        renderItem={({index}) => (
          <View style={[styles.syncBanner, {width}]}>
            <Image
              source={require('../../assets/logo.png')}
              style={styles.syncLogo}
            />
            <View style={styles.syncTextContainer}>
              <Text style={styles.syncText}>Sync your account with Tally!</Text>
              <Text style={styles.syncSubText}>
                Sync for seamless management
              </Text>
            </View>
            {/* <Icon name="chevron-right" size={24} color="#fff" /> */}
          </View>
        )}
      />

      {/* Spacer to push dots down */}
      <View style={{height: 20}} />

      {/* Indicator Dots BELOW the banner */}
      {/* <View style={styles.indicatorContainer}>
        {banners.map((_, index) => {
          const opacity = scrollX.interpolate({
            inputRange: banners.map((_, i) => i * width),
            outputRange: banners.map((_, i) => (i === index ? 1 : 0.4)),
            extrapolate: 'clamp',
          });

          return (
            <Animated.View key={index} style={[styles.indicator, {opacity}]} />
          );
        })}
      </View> */}
    </View>
  );
};


const styles = {
  container: {alignItems: 'center'},
  syncBanner: {
    backgroundColor: '#009688',
    padding: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginHorizontal: 0.1,
  },
  syncLogo: {width: 24, height: 24, marginRight: 10},
  syncTextContainer: {flex: 1},
  syncText: {color: Colors.white, fontWeight: 'bold'},
  syncSubText: {color: Colors.white},

  // Indicator styles
  indicatorContainer: {
    flexDirection: 'row',
  },
  indicator: {
    width: 88,
    height: 3,
    backgroundColor: '#009688',
    marginHorizontal: 4,
  },
};

export default SyncScrollable;
