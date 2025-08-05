import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import {Checkbox} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const InvoiceCard = ({invoiceNumber, companyName, date, amount, isPaid}) => {
  const [checked, setChecked] = React.useState(false);
  const navigation = useNavigation();
  
  const handlePress = () => {
    console.log('Checkbox clicked, checked:', !checked);
    setChecked(!checked);
  };
  return (
    <View style={styles.cardContainer}>
      {/* Top Section */}
      <View style={styles.topContainer}>
        <TouchableWithoutFeedback onPress={() => setChecked(!checked)}>
          <View>
            <Checkbox
              status={checked ? 'checked' : 'unchecked'}
              color={checked ? '#2E7D32' : Colors.black}
              uncheckedColor="#000"
            />
          </View>
        </TouchableWithoutFeedback>

        <Text style={styles.invoiceText}>INV-{invoiceNumber}</Text>

        <View style={styles.paidBadge}>
          <View style={styles.dot} />
          <Text style={styles.paidText}>{isPaid ? 'Paid' : 'Unpaid'}</Text>
        </View>
      </View>

      {/* Bottom Section */}
      <TouchableOpacity onPress={() => navigation.navigate('invoice2')}>
        <View style={styles.bottomContainer}>
          <Text style={styles.companyName}>{companyName}</Text>

          <View style={styles.footer}>
            <Text style={styles.date}>{date}</Text>
            <Text style={styles.amount}>₹{amount}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginVertical: 8,
  },
  topContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  invoiceText: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    color: '#2C3E50',
  },
  paidBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6FCF3',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#16C47F',
  },
  paidText: {
    color: '#16C47F',
    fontWeight: '600',
    marginLeft: 6,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#16C47F',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#00A661',
  },
  bottomContainer: {
    backgroundColor: Colors.white,
    padding: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderTopWidth: 0,
  },
  companyName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2C3E50',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  date: {
    color: '#7D7D7D',
    fontSize: 12,
  },
  amount: {
    color: '#16C47F',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default InvoiceCard;
