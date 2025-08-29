import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const Alert = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 5;

  return (
    <View style={styles.alertContainer}>
      <View style={styles.alertHeader}>
        <Text style={styles.alertTitle}>Alert</Text>
        <TouchableOpacity style={styles.moreOptions}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </TouchableOpacity>
      </View>

      <View style={styles.alertBanner}>
        <View style={styles.warningIconContainer}>
          <Feather name="alert-triangle" size={24} color="#fff" />
        </View>
        <Text style={styles.alertText}>14 invoices due for IRN generation</Text>
        <TouchableOpacity style={styles.generateButton}>
          <Text style={styles.generateButtonText}>Generate now</Text>
          <Feather name="chevron-right" size={16} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <View style={styles.paginationContainer}>
        {Array.from({length: totalPages}, (_, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.paginationDot,
              index === currentPage && styles.activePaginationDot,
            ]}
            onPress={() => setCurrentPage(index)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  alertContainer: {
    marginTop:10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  moreOptions: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#6B7280',
  },
  alertBanner: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  warningIconContainer: {
    marginBottom: 12,
  },
  alertText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 22,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 8,
  },
  generateButtonText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
  },
  activePaginationDot: {
    backgroundColor: '#10B981',
  },
});

export default Alert;

