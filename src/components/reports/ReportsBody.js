import React from 'react';
import {View, Text, TouchableOpacity, FlatList, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Colors from '../../utils/Colors';
import {useNavigation} from '@react-navigation/native';

const reports = [
  {
    id: '1',
    label: 'Stock Ledger',
    icon: <Feather name="book" size={22} color="#6b7280" />,
    screen: 'stockLedgerScreen',
  },
  {
    id: '2',
    label: 'Valuation Summary',
    icon: (
      <MaterialCommunityIcons name="file-chart" size={22} color="#6b7280" />
    ),
    screen: 'valuationSummary',
  },
  {
    id: '3',
    label: 'Expiry Schedule',
    icon: <Feather name="calendar" size={22} color="#6b7280" />,
    screen: 'expirySchedule',
  },
  {
    id: '4',
    label: 'Fast- vs Slow-Moving Analysis',
    icon: (
      <MaterialCommunityIcons name="speedometer" size={22} color="#6b7280" />
    ),
    screen: 'fastandSlowMoving',
  },
  {
    id: '5',
    label: 'Transfer History',
    icon: <Feather name="repeat" size={22} color="#6b7280" />,
    screen: 'ValuationSummaryScreen',
  },
  {
    id: '6',
    label: 'Stock Snapshot (as-of date)',
    icon: <MaterialCommunityIcons name="camera" size={22} color="#6b7280" />,
    screen: 'ValuationSummaryScreen',
  },
  {
    id: '7',
    label: 'Negative Stock Exceptions',
    icon: (
      <MaterialCommunityIcons
        name="alert-circle-outline"
        size={22}
        color="#6b7280"
      />
    ),
    screen: 'ValuationSummaryScreen',
  },
];

const ReportCard = ({label, icon, onPress}) => (
  <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
    <View style={styles.iconBox}>{icon}</View>
    <Text style={styles.label}>{label}</Text>
    <Feather name="chevron-right" size={22} color="#9ca3af" />
  </TouchableOpacity>
);

const ReportBody = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Report manager</Text>
      <FlatList
        data={reports}
        removeClippedSubviews={false}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <ReportCard
            label={item.label}
            icon={item.icon}
            onPress={() => navigation.navigate(item.screen)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: Colors.backgroundColorPrimary,
    borderRadius: 12,
  },
  header: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  iconBox: {
    width: 28,
    alignItems: 'center',
    marginRight: 12,
  },
  label: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
  },
  separator: {
    height: 12,
  },
});

export default ReportBody;
