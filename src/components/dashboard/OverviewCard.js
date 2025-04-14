

import React, {useState, useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Animated, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const OverviewCard = ({
  noRadius,
  noMargin,
  title,
  amount,
  color,
  categories = [],
  icon,
  onPress,
  categoryColors = {},
}) => {
  const [categoryPercentages, setCategoryPercentages] = useState([]);
  const animatedValues = useRef(
    categories.map(() => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    const updateProgress = () => {
      // Generate random percentages that add up to 100%
      let remaining = 100;
      const newPercentages = categories.map((_, index) => {
        if (index === categories.length - 1) return remaining;
        const value = Math.floor(Math.random() * (remaining / 2)) + 10;
        remaining -= value;
        return value;
      });

      setCategoryPercentages(newPercentages);
    };

    const interval = setInterval(updateProgress, 5000);
    updateProgress(); // Run immediately on mount

    return () => clearInterval(interval);
  }, [categories]);

  useEffect(() => {
    // Ensure animations are smooth and don't trigger too often
    categoryPercentages.forEach((percent, index) => {
      Animated.timing(animatedValues[index], {
        toValue: percent,
        duration: 800, // Adjust the duration for smoother transitions
        useNativeDriver: false,
      }).start();
    });
  }, [categoryPercentages]);

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={[
          styles.card,
          !noMargin && {marginBottom: 10},
          !noRadius && {borderRadius: 10},
        ]}>
        <View style={styles.titleRow}>
          <View style={styles.titleContainer}>
            <Icon name={icon} size={18} color={color} style={styles.itemIcon} />
            <Text style={styles.title}>{title}</Text>
          </View>
          <Text style={styles.amount}>{amount}</Text>
        </View>

        {/* Multi-color progress bar */}
        <View style={styles.progressBar}>
          {categories.map((cat, index) => (
            <Animated.View
              key={index}
              style={[
                styles.progressSegment,
                {
                  width: animatedValues[index].interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                  backgroundColor: categoryColors[cat] || '#666',
                },
              ]}
            />
          ))}
        </View>

        {/* Categories with dots */}
        <View style={styles.categoryContainer}>
          {Array.from(
            {length: Math.ceil(categories.length / 2)},
            (_, rowIndex) => (
              <View key={rowIndex} style={styles.categoryRow}>
                {categories
                  .slice(rowIndex * 2, rowIndex * 2 + 2)
                  .map((cat, index) => (
                    <View key={index} style={styles.categoryWrapper}>
                      <View
                        style={[
                          styles.dot,
                          {backgroundColor: categoryColors[cat] || '#666'},
                        ]}
                      />
                      <Text style={styles.category}>{cat}</Text>
                    </View>
                  ))}
              </View>
            ),
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: Colors.white,
    borderColor: Colors.border,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  titleContainer: {flexDirection: 'row', alignItems: 'center'},
  itemIcon: {marginRight: 8},
  title: {fontSize: 16, fontWeight: 'bold'},
  amount: {fontSize: 16, fontWeight: 'bold', color: Colors.black},
  progressBar: {
    flexDirection: 'row',
    height: 5,
    backgroundColor: '#ddd',
    borderRadius: 5,
    marginTop: 5,
    overflow: 'hidden',
  },
  progressSegment: {height: 5},
  categoryContainer: {marginTop: 5},
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 5,
  },
  categoryWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  dot: {width: 6, height: 6, borderRadius: 3, marginRight: 6},
  category: {fontSize: 12, color: '#666'},
});

export default OverviewCard;




// import React, {useState, useEffect, useRef} from 'react';
// import {View, Text, StyleSheet, Animated, TouchableOpacity} from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import Colors from '../../utils/Colors';

// const OverviewCard = ({
//   noRadius,
//   noMargin,
//   title,
//   amount,
//   color,
//   categories = [],
//   icon,
//   onPress,
//   categoryColors = {},
// }) => {
//   const [categoryPercentages, setCategoryPercentages] = useState([]);
//   const animatedValues = useRef(
//     categories.map(() => new Animated.Value(0)),
//   ).current;

//   useEffect(() => {
//     const updateProgress = () => {
//       // Generate random percentages that add up to 100%
//       let remaining = 100;
//       const newPercentages = categories.map((_, index) => {
//         if (index === categories.length - 1) return remaining;
//         const value = Math.floor(Math.random() * (remaining / 2)) + 10;
//         remaining -= value;
//         return value;
//       });

//       setCategoryPercentages(newPercentages);
//     };

//     const interval = setInterval(updateProgress, 5000);
//     updateProgress(); // Run immediately on mount

//     return () => clearInterval(interval);
//   }, [categories]);

//   useEffect(() => {
//     categoryPercentages.forEach((percent, index) => {
//       Animated.timing(animatedValues[index], {
//         toValue: percent,
//         duration: 1000,
//         useNativeDriver: false,
//       }).start();
//     });
//   }, [categoryPercentages]);

//   return (
//     <TouchableOpacity onPress={onPress}>
//       <View
//         style={[
//           styles.card,
//           !noMargin && {marginBottom: 10},
//           !noRadius && {borderRadius: 10},
//         ]}>
//         <View style={styles.titleRow}>
//           <View style={styles.titleContainer}>
//             <Icon name={icon} size={18} color={color} style={styles.itemIcon} />
//             <Text style={styles.title}>{title}</Text>
//           </View>
//           <Text style={styles.amount}>{amount}</Text>
//         </View>

//         {/* Multi-color progress bar */}
//         <View style={styles.progressBar}>
//           {categories.map((cat, index) => (
//             <Animated.View
//               key={index}
//               style={[
//                 styles.progressSegment,
//                 {
//                   width: animatedValues[index].interpolate({
//                     inputRange: [0, 100],
//                     outputRange: ['0%', '100%'],
//                   }),
//                   backgroundColor: categoryColors[cat] || '#666',
//                 },
//               ]}
//             />
//           ))}
//         </View>

//         {/* Categories with dots */}
//         <View style={styles.categoryContainer}>
//           {Array.from(
//             {length: Math.ceil(categories.length / 2)},
//             (_, rowIndex) => (
//               <View key={rowIndex} style={styles.categoryRow}>
//                 {categories
//                   .slice(rowIndex * 2, rowIndex * 2 + 2)
//                   .map((cat, index) => (
//                     <View key={index} style={styles.categoryWrapper}>
//                       <View
//                         style={[
//                           styles.dot,
//                           {backgroundColor: categoryColors[cat] || '#666'},
//                         ]}
//                       />
//                       <Text style={styles.category}>{cat}</Text>
//                     </View>
//                   ))}
//               </View>
//             ),
//           )}
//         </View>
//       </View>
//     </TouchableOpacity>
//   );
// };

// const styles = StyleSheet.create({
//   card: {
//     padding: 16,
//     backgroundColor: Colors.white,
//     borderColor: Colors.border,
//   },
//   titleRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 5,
//   },
//   titleContainer: {flexDirection: 'row', alignItems: 'center'},
//   itemIcon: {marginRight: 8},
//   title: {fontSize: 16, fontWeight: 'bold'},
//   amount: {fontSize: 16, fontWeight: 'bold', color: Colors.black},
//   progressBar: {
//     flexDirection: 'row',
//     height: 5,
//     backgroundColor: '#ddd',
//     borderRadius: 5,
//     marginTop: 5,
//     overflow: 'hidden',
//   },
//   progressSegment: {height: 5},
//   categoryContainer: {marginTop: 5},
//   categoryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 5,
//   },
//   categoryWrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//     marginHorizontal: 5,
//   },
//   dot: {width: 6, height: 6, borderRadius: 3, marginRight: 6},
//   category: {fontSize: 12, color: '#666'},
// });

// export default OverviewCard;





// const OverviewCard = ({
//   title,
//   amount,
//   color,
//   categories = [],
//   icon,
//   onPress,
//   categoryColors = {},
// }) => {
//   const [categoryPercentages, setCategoryPercentages] = useState([]);
//   const animatedValues = useRef(
//     categories.map(() => new Animated.Value(0)),
//   ).current;

//   const intervalRef = useRef(null);

//   useEffect(() => {
//     const updateProgress = () => {
//       let remaining = 100;
//       const minPercentage = 10; // Ensure each category gets at least 10%
//       const newPercentages = categories.map((_, index) => {
//         if (index === categories.length - 1) return remaining; // Assign the last category the remaining value
//         const maxAllocatable =
//           remaining - minPercentage * (categories.length - index - 1);
//         const value = Math.max(
//           Math.floor(Math.random() * maxAllocatable),
//           minPercentage,
//         );
//         remaining -= value;
//         return value;
//       });

//       setCategoryPercentages(newPercentages);
//     };

//     if (!intervalRef.current) {
//       intervalRef.current = setInterval(updateProgress, 5000);
//     }

//     updateProgress();

//     return () => clearInterval(intervalRef.current);
//   }, []);

//   useEffect(() => {
//     categoryPercentages.forEach((percent, index) => {
//       Animated.timing(animatedValues[index], {
//         toValue: percent,
//         duration: 1000,
//         useNativeDriver: false,
//       }).start();
//     });
//   }, [categoryPercentages]);

//   return (
//     <TouchableOpacity onPress={onPress}>
//       <View style={styles.card}>
//         <View style={styles.titleRow}>
//           <View style={styles.titleContainer}>
//             <Icon name={icon} size={18} color={color} style={styles.itemIcon} />
//             <Text style={styles.title}>{title}</Text>
//           </View>
//           <Text style={styles.amount}>{amount}</Text>
//         </View>

//         {/* Multi-color progress bar */}
//         <View style={styles.progressBar}>
//           {categories.map((cat, index) => (
//             <Animated.View
//               key={index}
//               style={[
//                 styles.progressSegment,
//                 {
//                   width: animatedValues[index].interpolate({
//                     inputRange: [0, 100],
//                     outputRange: ['0%', '100%'],
//                   }),
//                   backgroundColor: categoryColors[cat] || '#666',
//                 },
//               ]}
//             />
//           ))}
//         </View>

//         {/* Categories with dots */}
//         <View style={styles.categoryContainer}>
//           {Array.from(
//             {length: Math.ceil(categories.length / 2)},
//             (_, rowIndex) => (
//               <View key={rowIndex} style={styles.categoryRow}>
//                 {categories
//                   .slice(rowIndex * 2, rowIndex * 2 + 2)
//                   .map((cat, index) => (
//                     <View key={index} style={styles.categoryWrapper}>
//                       <View
//                         style={[
//                           styles.dot,
//                           {backgroundColor: categoryColors[cat] || '#666'},
//                         ]}
//                       />
//                       <Text style={styles.category}>{cat}</Text>
//                     </View>
//                   ))}
//               </View>
//             ),
//           )}
//         </View>
//       </View>
//     </TouchableOpacity>
//   );
// };






//Socket 

// import React, { useState, useEffect, useRef } from 'react';
// import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import Colors from '../../utils/Colors';
// import io from 'socket.io-client';  // Import the socket.io-client

// const OverviewCard = ({
//   noRadius,
//   noMargin,
//   title,
//   amount,
//   color,
//   categories = [],
//   icon,
//   onPress,
//   categoryColors = {},
//   socketUrl,  // Pass socket URL from props or hardcode the URL
// }) => {
//   const [categoryPercentages, setCategoryPercentages] = useState([]);
//   const animatedValues = useRef(categories.map(() => new Animated.Value(0))).current;

//   useEffect(() => {
//     // Create a socket connection
//     const socket = io(socketUrl); // Replace with your server URL

//     // Listen for data updates from the server
//     socket.on('categoryUpdate', (data) => {
//       // Assuming 'data' is an array of percentages for each category
//       setCategoryPercentages(data);
//     });

//     // Clean up socket connection on component unmount
//     return () => {
//       socket.disconnect();
//     };
//   }, [socketUrl]);

//   useEffect(() => {
//     // Update the animations when categoryPercentages change
//     categoryPercentages.forEach((percent, index) => {
//       Animated.timing(animatedValues[index], {
//         toValue: percent,
//         duration: 1000,
//         useNativeDriver: false,
//       }).start();
//     });
//   }, [categoryPercentages]);

//   return (
//     <TouchableOpacity onPress={onPress}>
//       <View
//         style={[
//           styles.card,
//           !noMargin && { marginBottom: 10 },
//           !noRadius && { borderRadius: 10 },
//         ]}
//       >
//         <View style={styles.titleRow}>
//           <View style={styles.titleContainer}>
//             <Icon name={icon} size={18} color={color} style={styles.itemIcon} />
//             <Text style={styles.title}>{title}</Text>
//           </View>
//           <Text style={styles.amount}>{amount}</Text>
//         </View>

//         {/* Multi-color progress bar */}
//         <View style={styles.progressBar}>
//           {categories.map((cat, index) => (
//             <Animated.View
//               key={index}
//               style={[
//                 styles.progressSegment,
//                 {
//                   width: animatedValues[index].interpolate({
//                     inputRange: [0, 100],
//                     outputRange: ['0%', '100%'],
//                   }),
//                   backgroundColor: categoryColors[cat] || '#666',
//                 },
//               ]}
//             />
//           ))}
//         </View>

//         {/* Categories with dots */}
//         <View style={styles.categoryContainer}>
//           {Array.from(
//             { length: Math.ceil(categories.length / 2) },
//             (_, rowIndex) => (
//               <View key={rowIndex} style={styles.categoryRow}>
//                 {categories
//                   .slice(rowIndex * 2, rowIndex * 2 + 2)
//                   .map((cat, index) => (
//                     <View key={index} style={styles.categoryWrapper}>
//                       <View
//                         style={[
//                           styles.dot,
//                           { backgroundColor: categoryColors[cat] || '#666' },
//                         ]}
//                       />
//                       <Text style={styles.category}>{cat}</Text>
//                     </View>
//                   ))}
//               </View>
//             ),
//           )}
//         </View>
//       </View>
//     </TouchableOpacity>
//   );
// };

// const styles = StyleSheet.create({
//   card: {
//     padding: 16,
//     backgroundColor: Colors.white,
//     borderColor: Colors.border,
//   },
//   titleRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 5,
//   },
//   titleContainer: { flexDirection: 'row', alignItems: 'center' },
//   itemIcon: { marginRight: 8 },
//   title: { fontSize: 16, fontWeight: 'bold' },
//   amount: { fontSize: 16, fontWeight: 'bold', color: Colors.black },
//   progressBar: {
//     flexDirection: 'row',
//     height: 5,
//     backgroundColor: '#ddd',
//     borderRadius: 5,
//     marginTop: 5,
//     overflow: 'visible', // Allow overflowing segments to show
//   },
//   progressSegment: {
//     height: 5,
//     flex: 1, // Distribute available space evenly among the segments
//   },
//   categoryContainer: { marginTop: 5 },
//   categoryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 5,
//   },
//   categoryWrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//     marginHorizontal: 5,
//   },
//   dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
//   category: { fontSize: 12, color: '#666' },
// });

// export default OverviewCard;


//backend

// Backend using Node.js and Socket.IO
// const io = require('socket.io')(server);

// io.on('connection', (socket) => {
//   console.log('A user connected');
  
//   // Send data to the client every 5 seconds
//   setInterval(() => {
//     const data = [20, 30, 25, 25]; // Example percentages for categories
//     socket.emit('categoryUpdate', data);
//   }, 5000);

//   socket.on('disconnect', () => {
//     console.log('User disconnected');
//   });
// });
