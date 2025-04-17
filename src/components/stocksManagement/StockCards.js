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
          title="Total Low Stock Item"
          value="130"
          onPress={() => navigation.navigate('parties')}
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
    paddingTop: 12,
    paddingBottom: 12,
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
