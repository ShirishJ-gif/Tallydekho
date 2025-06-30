import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';

const BankStatementCard = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require('../../assets/hdfc.png')} style={styles.logo} />
        <Text style={styles.title}>Statement of Account</Text>
      </View>

      {/* Account Info Box */}
      <View style={styles.box}>
        {/* Top: Account Number */}
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.label}>Account Number</Text>
            <Text style={styles.value}>9221 9239 1111 0001</Text>
          </View>
        </View>

        {/* Horizontal Divider */}
        <View style={styles.horizontalDivider} />

        {/* Bottom row with vertical divider */}
        <View style={styles.rowWithDivider}>
          {/* Statement Date */}
          <View style={styles.column}>
            <Text style={styles.label}>Statement date</Text>
            <Text style={styles.value}>11/1/2025</Text>
          </View>

          {/* Vertical Divider */}
          <View style={styles.verticalDivider} />

          {/* Exp Period */}
          <View style={styles.column}>
            <Text style={styles.label}>Exp. Period</Text>
            <Text style={styles.value}>11/1 to 12/1/2025</Text>
          </View>
        </View>
      </View>

      {/* Divider between the two boxes */}
      <View style={styles.sectionDivider} />

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Company Details */}
        <View>
          <Text style={styles.company}>Samsung Electronics</Text>
          <Text style={styles.company}>Company Limited</Text>
          <Text style={styles.address}>1234 Elm Street</Text>
          <Text style={styles.address}>Apt. 567</Text>
          <Text style={styles.address}>Springfield, IL 62704</Text>
          <Text style={styles.address}>United States</Text>
        </View>

        {/* Statement Info */}
        <View style={styles.statementBox}>
          <Text style={styles.statementText}>
            Opening balance <Text style={styles.amount}>₹12,000</Text>
          </Text>
          <Text style={styles.statementText}>
            Total credit amount <Text style={styles.amount}>₹12,000</Text>
          </Text>
          <Text style={styles.statementText}>
            Total debit amount <Text style={styles.amount}>₹12,000</Text>
          </Text>
          <Text style={styles.statementText}>
            Closing balance <Text style={styles.amount}>₹12,000</Text>
          </Text>
          <Text style={styles.statementText}>
            Total Transactions <Text style={styles.amount}>512</Text>
          </Text>
        </View>
      </View>
    </View>
  );
};


// const BankStatementCard = ({
//   logo,
//   accountNumber,
//   statementDate,
//   expPeriod,
//   companyDetails,
//   openingBalance,
//   totalCredit,
//   totalDebit,
//   closingBalance,
//   totalTransactions,
// }) => {
//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Image source={logo} style={styles.logo} />
//         <Text style={styles.title}>Statement of Account</Text>
//       </View>

//       {/* Account Info Box */}
//       <View style={styles.box}>
//         <View style={styles.row}>
//           <View style={styles.column}>
//             <Text style={styles.label}>Account Number</Text>
//             <Text style={styles.value}>{accountNumber}</Text>
//           </View>
//         </View>

//         <View style={styles.horizontalDivider} />

//         <View style={styles.rowWithDivider}>
//           <View style={styles.column}>
//             <Text style={styles.label}>Statement date</Text>
//             <Text style={styles.value}>{statementDate}</Text>
//           </View>

//           <View style={styles.verticalDivider} />

//           <View style={styles.column}>
//             <Text style={styles.label}>Exp. Period</Text>
//             <Text style={styles.value}>{expPeriod}</Text>
//           </View>
//         </View>
//       </View>

//       <View style={styles.sectionDivider} />

//       {/* Bottom Section */}
//       <View style={styles.bottomSection}>
//         <View>
//           {companyDetails?.map((line, index) => (
//             <Text
//               key={index}
//               style={index < 2 ? styles.company : styles.address}>
//               {line}
//             </Text>
//           ))}
//         </View>

//         <View style={styles.statementBox}>
//           <Text style={styles.statementText}>
//             Opening balance <Text style={styles.amount}>₹{openingBalance}</Text>
//           </Text>
//           <Text style={styles.statementText}>
//             Total credit amount{' '}
//             <Text style={styles.amount}>₹{totalCredit}</Text>
//           </Text>
//           <Text style={styles.statementText}>
//             Total debit amount <Text style={styles.amount}>₹{totalDebit}</Text>
//           </Text>
//           <Text style={styles.statementText}>
//             Closing balance <Text style={styles.amount}>₹{closingBalance}</Text>
//           </Text>
//           <Text style={styles.statementText}>
//             Total Transactions{' '}
//             <Text style={styles.amount}>{totalTransactions}</Text>
//           </Text>
//         </View>
//       </View>
//     </View>
//   );
// };



const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    justifyContent: 'space-between',
  },
  logo: {
    width: 120,
    height: 24,
    resizeMode: 'contain',
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
    color: '#494D58',
  },
  label: {
    fontSize: 12,
    color: '#888',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
    marginTop: 2,
  },
  box: {
    backgroundColor: '#f7f8fa',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  column: {
    flex: 1,
  },

  horizontalDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 8,
  },

  rowWithDivider: {
    flexDirection: 'row',
    alignItems: 'stretch', // important for full height
    justifyContent: 'space-between',
  },

  verticalDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 8,
  },

  sectionDivider: {
    marginVertical: 10,
  },
  company: {
    fontSize: 14,
    fontWeight: '500',
    color: '#494D58',
  },
  address: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statementBox: {
    justifyContent: 'flex-start',
    marginLeft: 20,
  },
  statementText: {
    fontSize: 12,
    color: '#8F939E',
    marginVertical: 2,
    fontWeight: '400',
  },
  amount: {
    color: '#494D58',
    fontWeight: '600',
    fontSize: 12,
  },
});

export default BankStatementCard;
