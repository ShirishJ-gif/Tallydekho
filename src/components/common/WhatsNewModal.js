import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';

const {width} = Dimensions.get('window');

const WhatsNewModal = ({visible, onClose}) => {
  const newFeatures = [
    {
      title: 'Data Entry (All Types)',
      description: 'Record and manage every kind of transaction with ease.',
    },
    {
      title: 'AI Insights & Reports',
      description: 'Get automated business intelligence and trend analysis.',
    },
    {
      title: 'Data Backup',
      description: 'Secure cloud backup for worry-free data protection.',
    },
    {
      title: 'E-Way Bill Integration',
      description: 'Generate and manage e-way bills directly from the app.',
    },
    {
      title: 'E-Invoicing Integration',
      description: 'Create and validate e-invoices seamlessly.',
    },
    {
      title: 'Multi-Warehouse Management',
      description: 'Track and manage stock across multiple warehouses.',
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>What's New?</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* App Info */}
          <View style={styles.appInfo}>
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <View style={styles.logoCheckmark1} />
                <View style={styles.logoCheckmark2} />
              </View>
            </View>
            <Text style={styles.appName}>Tally Dekho</Text>
            <Text style={styles.version}>Version : 3.7.2 (build 257)</Text>
            <Text style={styles.releaseDate}>05 Jul 25</Text>
          </View>

          {/* Features List */}
          <View style={styles.featuresContainer}>
            {newFeatures.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <View style={styles.checkmarkContainer}>
                  <Ionicons name="checkmark" size={16} color="#10B981" />
                </View>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>
                    {feature.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Close Button */}
          <TouchableOpacity style={styles.closeModalButton} onPress={onClose}>
            <Text style={styles.closeModalText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    width: width * 0.9,
    maxWidth: 400,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  closeButton: {
    padding: 4,
  },
  appInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    marginBottom: 12,
  },
  logo: {
    width: 48,
    height: 48,
    position: 'relative',
  },
  logoCheckmark1: {
    position: 'absolute',
    width: 24,
    height: 24,
    backgroundColor: '#10B981',
    borderRadius: 12,
    top: 0,
    left: 0,
  },
  logoCheckmark2: {
    position: 'absolute',
    width: 24,
    height: 24,
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    bottom: 0,
    right: 0,
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  version: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  releaseDate: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  featuresContainer: {
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  checkmarkContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '400',
    lineHeight: 20,
  },
  closeModalButton: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeModalText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
});

export default WhatsNewModal;
