// import React from 'react';
// import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
// import Feather from 'react-native-vector-icons/Feather';
// import {useNavigation} from '@react-navigation/native';
// import Colors from '../../utils/Colors';

// // Stock Metric Card Component
// const StockMetricCard = ({icon, title, data, onPress}) => {
//   const renderData = () =>
//     Array.isArray(data) ? (
//       <View style={styles.dataRow}>
//         {data.map((line, idx) => (
//           <Text key={idx} style={styles.metricData}>
//             {line}
//           </Text>
//         ))}
//       </View>
//     ) : (
//       <Text style={styles.metricData}>{data}</Text>
//     );

//   const content = (
//     <>
//       <View style={styles.iconContainer}>
//         <Feather name={icon} size={24} color="#16C47F" />
//       </View>
//       <View style={styles.metricContent}>
//         <Text style={styles.metricTitle}>{title}</Text>
//         {renderData()}
//       </View>
//     </>
//   );

//   return onPress ? (
//     <TouchableOpacity
//       style={styles.metricCard}
//       onPress={onPress}
//       activeOpacity={0.7}>
//       {content}
//     </TouchableOpacity>
//   ) : (
//     <View style={styles.metricCard}>{content}</View>
//   );
// };

// const StockOverview = () => {
//   const navigation = useNavigation();

//   const metrics = [
//     {
//       icon: 'box',
//       title: 'Total Stock',
//       data: ['QTY: 324.666', 'Value: ₹1300.00'],
//       route: 'totalStock',
//     },
//     {
//       icon: 'home',
//       title: 'Warehouses',
//       data: ['Total: 5', 'Utilization: 76%'],
//       route: 'warehousesList',
//     },
//     {
//       icon: 'trending-down',
//       title: 'Low-Stock Items',
//       data: '12',
//       route: 'reorderQueue',
//     },
//     {
//       icon: 'clock',
//       title: 'Aged Inventory',
//       data: ['₹12500', '90 days'],
//       route: 'agingItems',
//     },
//     {
//       icon: 'repeat',
//       title: 'Fast-Moving Items',
//       data: '130',
//       route: 'movementAnalytics',
//     },
//   ];

//   return (
//     <View style={styles.container}>
//       <View style={styles.metricsGrid}>
//         {metrics.map((m, idx) => (
//           <StockMetricCard
//             key={idx}
//             icon={m.icon}
//             title={m.title}
//             data={m.data}
//             onPress={m.route ? () => navigation.navigate(m.route) : null}
//           />
//         ))}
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
//     backgroundColor: Colors.white,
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

import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import {Icons} from '../../utils/Icons';

// Stock Metric Card Component
const StockMetricCard = ({
  IconComponent,
  featherIcon,
  title,
  data,
  onPress,
  iconWidth = 28,
  iconHeight = 28,
}) => {
  const renderData = () =>
    Array.isArray(data) ? (
      <View style={styles.dataRow}>
        {data.map((line, idx) => (
          <Text key={idx} style={styles.metricData}>
            {line}
          </Text>
        ))}
      </View>
    ) : (
      <Text style={styles.metricData}>{data}</Text>
    );

  const renderIcon = () => {
    if (IconComponent) {
      return <IconComponent width={iconWidth} height={iconHeight} />;
    } else if (featherIcon) {
      return <Feather name={featherIcon} size={iconWidth} color="#07624C" />;
    }
    return null;
  };

  const content = (
    <>
      <View style={styles.iconContainer}>{renderIcon()}</View>
      <View style={styles.metricContent}>
        <Text style={styles.metricTitle}>{title}</Text>
        {renderData()}
      </View>
    </>
  );

  return onPress ? (
    <TouchableOpacity
      style={styles.metricCard}
      onPress={onPress}
      activeOpacity={0.7}>
      {content}
    </TouchableOpacity>
  ) : (
    <View style={styles.metricCard}>{content}</View>
  );
};

const StockOverview = () => {
  const navigation = useNavigation();

  const metrics = [
    {
      Icon: Icons.Box,
      title: 'Total Stock',
      data: ['QTY: 324.666', 'Value: ₹1300.00'],
      route: 'totalStock',
    },
    {
      // featherIcon: 'home', // Feather icon
      Icon: Icons.Home2,
      title: 'Warehouses',
      data: ['Total: 5', 'Utilization: 76%'],
      route: 'warehousesList',
      iconWidth: 26,
      iconHeight: 26,
    },
    {
      Icon: Icons.LowStock,
      title: 'Low-Stock Items',
      data: '12',
      route: 'reorderQueue',
    },
    {
      Icon: Icons.Inventory,
      title: 'Aged Inventory',
      data: ['₹12500', '90 days'],
      route: 'agingItems',
    },
    {
      Icon: Icons.FastMoving,
      title: 'Fast-Moving Items',
      data: '130',
      route: 'movementAnalytics',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.metricsGrid}>
        {metrics.map((m, idx) => (
          <StockMetricCard
            key={idx}
            IconComponent={m.Icon}
            featherIcon={m.featherIcon}
            title={m.title}
            data={m.data}
            iconWidth={m.iconWidth}
            iconHeight={m.iconHeight}
            onPress={m.route ? () => navigation.navigate(m.route) : null}
          />
        ))}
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
    marginRight: 10,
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
