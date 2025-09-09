import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

// Stock Metric Card Component
const StockMetricCard = ({icon, title, data, onPress, isClickable = false}) => {
  // Handle multi-line data by rendering each line
  const renderData = () => {
    if (Array.isArray(data)) {
      return (
        <View style={styles.dataRow}>
          {data.map((line, index) => (
            <Text key={index} style={styles.metricData}>
              {line}
            </Text>
          ))}
        </View>
      );
    }
    return <Text style={styles.metricData}>{data}</Text>;
  };

  const CardContent = () => (
    <>
      <View style={styles.iconContainer}>
        <Feather name={icon} size={24} color="#16C47F" />
      </View>
      <View style={styles.metricContent}>
        <Text style={styles.metricTitle}>{title}</Text>
        {renderData()}
      </View>
    </>
  );

  if (isClickable && onPress) {
    return (
      <TouchableOpacity
        style={styles.metricCard}
        onPress={onPress}
        activeOpacity={0.7}>
        <CardContent />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.metricCard}>
      <CardContent />
    </View>
  );
};

const StockOverview = () => {
  const navigation = useNavigation();

  const handleTotalStockPress = () => {
    navigation.navigate('totalStock');
  };

  const handleAgedInventoryPress = () => {
    navigation.navigate('agingItems');
  };

  const handleLowStockItemsPress = () => {
    navigation.navigate('reorderQueue');
  };

  const handleFastMovingItemsPress = () => {
    navigation.navigate('movementAnalytics');
  };

  const handleWarehousesPress = () => {
    navigation.navigate('warehousesList');
  };

  return (
    <View style={styles.container}>
      <View style={styles.metricsGrid}>
        {/* Total Stock Card */}
        <StockMetricCard
          icon="box"
          title="Total Stock"
          data={['QTY: 324.666', 'Value: ₹1300.00']}
          onPress={handleTotalStockPress}
          isClickable={true}
        />

        {/* Warehouses Card */}
        <StockMetricCard
          icon="home"
          title="Warehouses"
          data={['Total: 5', 'Utilization: 76%']}
          onPress={handleWarehousesPress}
          isClickable={true}
        />

        {/* Low Stock Items Card */}
        <StockMetricCard
          icon="trending-down"
          title="Low-Stock Items"
          data="12"
          onPress={handleLowStockItemsPress}
          isClickable={true}
        />

        {/* Aged Inventory Card */}
        <StockMetricCard
          icon="clock"
          title="Aged Inventory"
          data={['₹12500', '90 days']}
          onPress={handleAgedInventoryPress}
          isClickable={true}
        />

        {/* Fast Moving Items Card */}
        <StockMetricCard
          icon="repeat"
          title="Fast-Moving Items"
          data="130"
          onPress={handleFastMovingItemsPress}
          isClickable={true}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  metricsGrid: {
    gap: 8,
  },
  metricCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  metricContent: {
    flex: 1,
  },
  metricTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  metricData: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    marginBottom: 2,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default StockOverview;

// import React from 'react';
// import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
// import Feather from 'react-native-vector-icons/Feather';
// import {useNavigation} from '@react-navigation/native';
// import Colors from '../../utils/Colors';
// import {Icons} from '../../utils/Icons';

// // Stock Metric Card Component
// const StockMetricCard = ({icon, title, data, onPress, isClickable = false}) => {
//   // Handle multi-line data by rendering each line
//   const renderData = () => {
//     if (Array.isArray(data)) {
//       return (
//         <View style={styles.dataRow}>
//           {data.map((line, index) => (
//             <Text key={index} style={styles.metricData}>
//               {line}
//             </Text>
//           ))}
//         </View>
//       );
//     }
//     return <Text style={styles.metricData}>{data}</Text>;
//   };

//   // render icon (string = Feather, component = SVG)
//   const renderIcon = () => {
//     if (typeof icon === 'string') {
//       return <Feather name={icon} size={22} color="#6f7c97" />;
//     }
//     const SvgIcon = icon;
//     return <SvgIcon width={26} height={26} />;
//   };

//   const CardContent = () => (
//     <>
//       <View style={styles.iconContainer}>{renderIcon()}</View>
//       <View style={styles.metricContent}>
//         <Text style={styles.metricTitle}>{title}</Text>
//         {renderData()}
//       </View>
//     </>
//   );

//   if (isClickable && onPress) {
//     return (
//       <TouchableOpacity
//         style={styles.metricCard}
//         onPress={onPress}
//         activeOpacity={0.7}>
//         <CardContent />
//       </TouchableOpacity>
//     );
//   }

//   return (
//     <View style={styles.metricCard}>
//       <CardContent />
//     </View>
//   );
// };

// const StockOverview = () => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.container}>
//       <View style={styles.metricsGrid}>
//         <StockMetricCard
//           icon="box"
//           title="Total Stock"
//           data={['QTY: 324.666', 'Value: ₹1300.00']}
//           onPress={() => navigation.navigate('totalStock')}
//           isClickable
//         />

//         <StockMetricCard
//           icon="home"
//           title="Warehouses"
//           data={['Total: 5', 'Utilization: 76%']}
//           onPress={() => navigation.navigate('warehousesList')}
//           isClickable
//         />

//         <StockMetricCard
//           icon={Icons.LowStockItemsIcon}
//           title="Low-Stock Items"
//           data="12"
//           onPress={() => navigation.navigate('reorderQueue')}
//           isClickable
//         />

//         <StockMetricCard
//           icon={Icons.AgedInventoryIcon}
//           title="Aged Inventory"
//           data={['₹12500', '90 days']}
//           onPress={() => navigation.navigate('agingItems')}
//           isClickable
//         />

//         <StockMetricCard
//           icon={Icons.FastMovingItemsIcon}
//           title="Fast-Moving Items"
//           data="130"
//           onPress={() => navigation.navigate('movementAnalytics')}
//           isClickable
//         />
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: Colors.white,
//     borderRadius: 10,
//     padding: 10,
//     marginTop: 10,
//   },
//   metricsGrid: {
//     gap: 8,
//   },
//   metricCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: 12,
//     backgroundColor: Colors.white,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     marginBottom: 8,
//   },
//   iconContainer: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//     backgroundColor:'#Eceff7',
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   metricContent: {
//     flex: 1,
//   },
//   metricTitle: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 2,
//   },
//   metricData: {
//     fontSize: 12,
//     color: '#666',
//     lineHeight: 16,
//     marginBottom: 2,
//   },
//   dataRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
// });

// export default StockOverview;
