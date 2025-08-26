import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomSwitch from '../../../common/CustomSwitch';

const ItemsSettings = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [batchTracking, setBatchTracking] = useState(true);
  const [expiryTracking, setExpiryTracking] = useState(false);
  const [allowNegativeStock, setAllowNegativeStock] = useState(false);
  const [defaultReorderPoint, setDefaultReorderPoint] = useState('24');

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpanded}>
        <View style={styles.headerLeft}>
          <View style={styles.iconContainer}>
            <Feather name="package" size={20} color="#6F7C97" />
          </View>
          <Text style={styles.headerTitle}>Items</Text>
        </View>
        <Feather
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#8F939E"
        />
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Batch / Lot Tracking</Text>
            </View>
            <CustomSwitch
              value={batchTracking}
              onValueChange={setBatchTracking}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Expiry-Date Tracking</Text>
            </View>
            <CustomSwitch
              value={expiryTracking}
              onValueChange={setExpiryTracking}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Allow Negative Stock</Text>
            </View>
            <CustomSwitch
              value={allowNegativeStock}
              onValueChange={setAllowNegativeStock}
            />
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.label}>Default Reorder Point</Text>
            <View style={styles.combinedInput}>
              <TextInput
                style={styles.numberInput}
                value={defaultReorderPoint}
                onChangeText={setDefaultReorderPoint}
                keyboardType="numeric"
                placeholder="24"
              />
              <View style={styles.separator} />
              <Text style={styles.unitText}>Unit of Measure</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  content: {
    padding: 16,
    gap: 20,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
    color: '#8F939E',
    lineHeight: 16,
  },
  inputSection: {
    marginTop: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  combinedInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },
  numberInput: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
    padding: 0,
  },
  unitText: {
    fontSize: 14,
    color: '#8F939E',
    marginLeft: 8,
  },
  separator: {
    width: 1,
    height: 20,
    backgroundColor: Colors.border,
    marginHorizontal: 8,
  },
});

export default ItemsSettings;
