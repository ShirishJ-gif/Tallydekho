import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Card} from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Colors from '../../utils/Colors';
import {useNavigation} from '@react-navigation/native';

const StockCards = () => {
  const navigation = useNavigation();
  return (
    <>
      {/* Stats Row */}
      <View style={styles.statsRow}>
        <StatCard
          icon="cash-multiple"
          title="Total Stock Value"
          value="₹1300.00"
        />
        <StatCard icon="barcode" title="Number of SKUs" value="12" />
      </View>

      <View style={styles.statsRow2}>
        <StatCard
          icon="warehouse"
          title="Total Warehouses"
          value="13"
          onPress={() => navigation.navigate('warehouse')}
        />
        <StatCard
          icon="alert-circle-outline"
          title="Low Stock Items"
          value="130"
          onPress={(console.log('open'))}
        />
      </View>
    </>
  );
};

const StatCard = ({icon, title, value, onPress}) => {
  const navigation = useNavigation();
  const formattedValue = value.toString();
  const [integerPart, decimalPart] = formattedValue.split('.');

  return (
    <Card style={styles.statCard} mode="contained" onPress={onPress}>
      <View style={styles.cardContent}>
        {/* Icon inside circular container */}
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name={icon} size={20} color="#494D58" />
        </View>
        <View>
          <Text style={styles.statTitle}>{title}</Text>
          <Text style={styles.statValue}>
            {integerPart}
            {decimalPart && (
              <Text style={styles.decimalValue}>.{decimalPart}</Text>
            )}
          </Text>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statsRow2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  statCard: {
    flex: 1,
    paddingLeft: 8,
    paddingTop: 10,
    paddingBottom: 8,
    margin: 2,
    backgroundColor: Colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ECEFF7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  statTitle: {
    fontSize: 12,
    color: Colors.secondaryText,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
  },
  decimalValue: {
    fontSize: 14,
    color: Colors.secondaryText,
  },
});

export default StockCards;





// import React from 'react';
// import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
// import {Card} from 'react-native-paper';
// import Feather from 'react-native-vector-icons/Feather';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import Colors from '../../utils/Colors';
// import {useNavigation} from '@react-navigation/native';

// const StockCards = () => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.container}>
//       {/* Action Buttons */}
//       <View style={styles.actionRow}>
//         <ActionButton icon="file-text" label="Report" />
//         <ActionButton icon="sliders" label="Stock Settings" />
//         <ActionButton icon="barcode" label="Barcode" />
//       </View>

//       {/* Total Stock Card */}
//       <Card style={styles.totalCard} mode="contained">
//         <View style={styles.totalCardContent}>
//           <View style={styles.iconCircle}>
//             <Feather name="box" size={22} color="#6B7280" />
//           </View>
//           <View>
//             <Text style={styles.cardTitle}>Total Stock</Text>
//             <View style={{flexDirection: 'row', alignItems: 'center'}}>
//               <Text style={styles.cardText}>
//                 <Text style={styles.cardLabel}>QTY : </Text>
//                 324.666
//               </Text>
//               <Text style={[styles.cardText, {marginLeft: 20}]}>
//                 <Text style={styles.cardLabel}>Value : </Text>
//                 ₹1300.00
//               </Text>
//             </View>
//           </View>
//         </View>
//       </Card>

//       {/* Stat Cards */}
//       <View style={styles.statsRow}>
//         <StatCard
//           icon="cash-multiple"
//           title="Total Stock Value"
//           value="₹1300.00"
//         />
//         <StatCard icon="barcode" title="Number of SKUs" value="12" />
//       </View>
//       <View style={styles.statsRow}>
//         <StatCard
//           icon="warehouse"
//           title="Total Warehouses"
//           value="13"
//           onPress={() => navigation.navigate('warehouse')}
//         />
//         <StatCard
//           icon="alert-circle-outline"
//           title="Low Stock Items"
//           value="130"
//           onPress={() => console.log('open')}
//         />
//       </View>
//     </View>
//   );
// };

// const ActionButton = ({icon, label}) => (
//   <TouchableOpacity style={styles.actionButton}>
//     <View style={styles.iconCircleSmall}>
//       <Feather name={icon} size={20} color="#065F46" />
//     </View>
//     <Text style={styles.actionText}>{label}</Text>
//   </TouchableOpacity>
// );

// const StatCard = ({icon, title, value, onPress}) => {
//   const formattedValue = value.toString();
//   const [integerPart, decimalPart] = formattedValue.split('.');

//   return (
//     <Card style={styles.statCard} mode="contained" onPress={onPress}>
//       <View style={styles.cardContent}>
//         <View style={styles.iconContainer}>
//           <MaterialCommunityIcons name={icon} size={20} color="#494D58" />
//         </View>
//         <View>
//           <Text style={styles.statTitle}>{title}</Text>
//           <Text style={styles.statValue}>
//             {integerPart}
//             {decimalPart && (
//               <Text style={styles.decimalValue}>.{decimalPart}</Text>
//             )}
//           </Text>
//         </View>
//       </View>
//     </Card>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     paddingHorizontal: 10,
//     backgroundColor: Colors.backgroundColorPrimary,
//   },
//   actionRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 12,
//     marginTop: 10,
//   },
//   actionButton: {
//     alignItems: 'center',
//   },
//   actionText: {
//     marginTop: 6,
//     color: '#111827',
//     fontSize: 13,
//     fontWeight: '500',
//   },
//   iconCircleSmall: {
//     backgroundColor: '#fff',
//     padding: 12,
//     borderRadius: 999,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   totalCard: {
//     marginBottom: 14,
//     borderRadius: 12,
//     padding: 8,
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   totalCardContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   iconCircle: {
//     backgroundColor: '#F3F4F6',
//     padding: 12,
//     borderRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   cardTitle: {
//     color: '#6B7280',
//     fontSize: 13,
//     marginBottom: 4,
//   },
//   cardText: {
//     fontSize: 14,
//     color: '#111827',
//     fontWeight: '600',
//     marginBottom: 2,
//   },
//   cardLabel: {
//     fontWeight: '400',
//     color: '#6B7280',
//   },
//   statsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   },
//   statCard: {
//     flex: 1,
//     paddingLeft: 8,
//     paddingTop: 10,
//     paddingBottom: 8,
//     margin: 2,
//     backgroundColor: Colors.white,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   cardContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   iconContainer: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#ECEFF7',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 10,
//   },
//   statTitle: {
//     fontSize: 12,
//     color: Colors.secondaryText,
//   },
//   statValue: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: Colors.primaryTitle,
//   },
//   decimalValue: {
//     fontSize: 14,
//     color: Colors.secondaryText,
//   },
// });

// export default StockCards;
