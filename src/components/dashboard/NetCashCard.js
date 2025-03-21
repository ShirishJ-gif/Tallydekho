// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Feather from 'react-native-vector-icons/Feather';
// import BalanceIndicator from './CircularProgress';

// const Icons = {
//   Back: (size = 24, color = '#fff') => <Feather name="arrow-left" size={size} color={color} />,
//   Forward: (size = 24, color = '#fff') => <Feather name="arrow-right" size={size} color={color} />,
//   ArrowUp: (size = 24, color = '#fff') => <Feather name="arrow-up" size={size} color={color} />
// };

// const CardItem = ({ icon, label, amount }) => {
//   return (
//     <View style={styles.card}>
//       {icon}
//       <View>
//         <Text style={styles.label}>{label}</Text>
//         <Text style={styles.amount}>{amount}</Text>
//       </View>
//     </View>
//   );
// };

// const NetCashCard = () => {
//   return (
//     <View style={styles.container}>
//       <View style={styles.cashContainer}>
//         <CardItem icon={Icons.Back(24, '#6c757d')} label="Net Cash" amount="₹606.21" />
//         <CardItem icon={Icons.Forward(24, '#6c757d')} label="Gross Cash" amount="₹606.21" />
//       </View>
//       <View style={styles.balanceContainer}>
//       <BalanceIndicator progress={77} amount="20,830" updatedTime="5 minutes" />
//       </View>

//       {/* Financial Metrics List */}
//       <View style={styles.metricsContainer}>
//         {financialMetrics.map((item, index) => (
//           <View key={index} style={styles.metricRow}>
//             {item.icon}
//             <Text style={styles.metricLabel}>{item.label}</Text>
//             <Text style={styles.metricAmount}>{item.amount}</Text>
//             <Text style={[styles.metricChange, { color: item.changeColor }]}>
//               {item.change}
//             </Text>
//           </View>
//         ))}
//       </View>
//     </View>
//   );
// };

// const financialMetrics = [
//   { /*icon: Icons.ArrowUp(16, 'green')*/ label: 'Receivables', amount: '₹3,50,000', change: '▲ +2% vs last month', changeColor: 'green' },
//   { /*icon: Icons.ArrowUp(16, 'green')*/label: 'Payments/Receipts', amount: '₹3,50,000', change: '▲ +2% vs last month', changeColor: 'green' },
//   { /*icon: Icons.Back(16, 'red')*/ label: 'Payables', amount: '₹5,61,500', change: '▼ -0.3% vs last month', changeColor: 'red' },
//   { /*icon: Icons.ArrowUp(16, 'green')*/ label: 'Bank Balances', amount: '₹4,70,000', change: '▲ +1% vs last month', changeColor: 'green' }
// ];

// const styles = StyleSheet.create({
//   container: {
//     padding: 12,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//   },
//   cashContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   card: {
//     flex: 1,
//     flexDirection: 'row',
//     backgroundColor: '#F8F9FA',
//     padding: 10,
//     borderRadius: 8,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   icon: {
//     marginRight: 8,
//   },
//   label: {
//     marginLeft: 8,
//     fontSize: 12,
//     color: '#6c757d',
//   },
//   amount: {
//     marginLeft: 8,
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#343a40',
//   },
//   balanceContainer: {
//     alignItems: 'center',
//     justifyContent: "center",
//     marginTop: 12,
//   },
//   balanceLabel: {
//     fontSize: 14,
//     color: '#6c757d',
//   },
//   balanceAmount: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#28a745',
//     marginVertical: 4,
//   },
//   updatedText: {
//     fontSize: 10,
//     color: '#adb5bd',
//   },
//   metricsContainer: {
//     marginTop: 12,
//   },
//   metricRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 6,
//     borderBottomWidth: 0.5,
//     borderBottomColor: '#E0E0E0',
//   },
//   metricIcon: {
//     marginRight: 8,
//   },
//   metricLabel: {
//     fontSize: 12,
//     color: '#6c757d',
//     flex: 2,
//   },
//   metricAmount: {
//     fontSize: 14,
//     fontWeight: '400',
//     color: '#343a40',
//     flex: 1,
//     textAlign: 'center',
//   },
//   metricChange: {
//     fontSize: 12,
//     flex: 1,
//     textAlign: 'right',
//   },
// });

// export default NetCashCard;

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {Dimensions} from 'react-native';
import BalanceIndicator from './CircularProgress';
import CashflowCard from './CashFlowCard';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const screenWidth = Dimensions.get('window').width;

const Icons = {
  Back: (size = 24, color = '#fff') => (
    <Feather name="arrow-left" size={size} color={color} />
  ),
  Forward: (size = 24, color = '#fff') => (
    <Feather name="arrow-right" size={size} color={color} />
  ),
  ArrowUp: (size = 24, color = '#fff') => (
    <Feather name="arrow-up" size={size} color={color} />
  ),
};

// const CardItem = ({icon, label, amount}) => {
//   return (
//     <View style={styles.card}>
//       {icon}
//       <View>
//         <Text style={styles.label}>{label}</Text>
//         <Text style={styles.amount}>{amount}</Text>
//       </View>
//     </View>
//   );
// };

const NetCashCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Circular Icon Container */}
        <View style={styles.iconContainer}>
          <MaterialIcons name="trending-up" size={24} color="#5A6B8C" />
        </View>

        <Text style={styles.headerText}>Cashflow</Text>
      </View>
      <View style={styles.rowContainer}>
        <CashflowCard iconName="trending-up" title="Net Cash" amount={606.21} />
        <CashflowCard
          iconName="bar-chart"
          title="Gross Cash"
          amount="1200.50"
        />
      </View>

      {/* <Text>CashFlow</Text>
      <View style={styles.cashContainer}>
        <CardItem
          icon={Icons.Back(24, '#6c757d')}
          label="Net Cash"
          amount="₹606.21"
        />
        <CardItem
          icon={Icons.Forward(24, '#6c757d')}
          label="Gross Cash"
          amount="₹606.21"
        />
      </View> */}

      <View style={styles.balanceContainer}>
        <BalanceIndicator
          progress={77}
          amount="20,830"
          updatedTime="5 minutes"
        />
      </View>

      {/* Financial Metrics List */}
      <View style={styles.metricsContainer}>
        {financialMetrics.map((item, index) => (
          <View key={index} style={styles.metricRow}>
            <View style={styles.metricLabelContainer}>
              <Text style={styles.metricLabel}>{item.label}</Text>
            </View>
            <View style={styles.metricAmountContainer}>
              <Text style={styles.metricAmount}>{item.amount}</Text>
            </View>
            <View style={styles.metricChangeContainer}>
              <Text style={[styles.metricChange, {color: item.changeColor}]}>
                {item.change}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const financialMetrics = [
  {
    label: 'Receivables',
    amount: '₹3,50,000',
    change: '▲ +2% vs last month',
    changeColor: 'green',
  },
  {
    label: 'Payments/Receipts',
    amount: '₹3,50,000',
    change: '▲ +2% vs last month',
    changeColor: 'green',
  },
  {
    label: 'Payables',
    amount: '₹5,61,500',
    change: '▼ -0.3% vs last month',
    changeColor: 'red',
  },
  {
    label: 'Bank Balances',
    amount: '₹4,70,000',
    change: '▲ +1% vs last month',
    changeColor: 'green',
  },
  {
    label: 'Cash in Hand',
    amount: '₹130.00',
    change: '▲ +3% vs last month',
    changeColor: 'green',
  },
  {
    label: 'Loans/ODs',
    amount: '₹1,62,500',
    change: '▼ -0.9% vs last month',
    changeColor: 'red',
  },
];

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#2C3E50',
  },
  // cashContainer: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  // },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  // card: {
  //   flex: 1,
  //   flexDirection: 'row',
  //   backgroundColor: '#F8F9FA',
  //   padding: 10,
  //   borderRadius: 8,
  //   marginHorizontal: 4,
  //   alignItems: 'center',
  // },
  icon: {
    marginRight: 8,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  // label: {
  //   marginLeft: 8,
  //   fontSize: 12,
  //   color: '#6c757d',
  // },
  // amount: {
  //   marginLeft: 8,
  //   fontSize: 16,
  //   fontWeight: 'bold',
  //   color: '#343a40',
  // },
  balanceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#6c757d',
  },
  balanceAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#28a745',
    marginVertical: 4,
  },
  updatedText: {
    fontSize: 10,
    color: '#adb5bd',
  },
  metricsContainer: {
    marginTop: 12,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },

  metricLabelContainer: {
    flex: 2, // More space for label
    justifyContent: 'center',
  },

  metricAmountContainer: {
    width: 100, // Fixed width to keep amounts centered
    alignItems: 'center', // Centers the text
    justifyContent: 'center',
  },

  metricChangeContainer: {
    width: 120, // Fixed width to maintain alignment
    alignItems: 'flex-end', // Align text to the right
    justifyContent: 'center',
  },

  metricLabel: {
    fontSize: 12,
    color: '#6c757d',
    textAlign: 'left',
  },

  metricAmount: {
    fontSize: 14,
    fontWeight: '400',
    color: '#343a40',
    textAlign: 'center',
  },

  metricChange: {
    fontSize: 12,
    textAlign: 'right',
  },
});

export default NetCashCard;
