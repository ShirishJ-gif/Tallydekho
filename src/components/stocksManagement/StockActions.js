import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

// Action Button Component
const ActionButton = ({icon, title, onPress}) => (
  <TouchableOpacity
    style={styles.actionButton}
    onPress={onPress}
    activeOpacity={0.7}>
    <View style={styles.iconContainer}>
      <Feather name={icon} size={24} color="#16C47F" />
    </View>
    <Text style={styles.actionTitle}>{title}</Text>
  </TouchableOpacity>
);

const StockActions = () => {
  const navigation = useNavigation();

  const handleReport = () => {
    // Navigate to Stock Reports screen
    navigation.navigate('stockReports');
  };

  const handleStockSettings = () => {
    // Navigate to Stock Settings screen
    navigation.navigate('stockSettings');
  };

  const handleBarcode = () => {
    // Handle barcode scanning action
    navigation.navigate('stockBarcode');
  };

  return (
    <View style={styles.container}>
      <View style={styles.actionsGrid}>
        {/* Report Button */}
        <ActionButton
          icon="bar-chart-2"
          title="Report"
          onPress={handleReport}
        />

        {/* Stock Settings Button */}
        <ActionButton
          icon="sliders"
          title="Stock Settings"
          onPress={handleStockSettings}
        />

        {/* Barcode Button */}
        <ActionButton
          icon="maximize-2"
          title="Barcode"
          onPress={handleBarcode}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
    textAlign: 'center',
  },
});

export default StockActions;
