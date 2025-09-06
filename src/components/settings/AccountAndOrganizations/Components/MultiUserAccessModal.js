import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {TextSemibold} from '../../../../utils/CustomText';
import Colors from '../../../../utils/Colors';

const {width} = Dimensions.get('window');

const MultiUserAccessModal = ({visible, onClose, onNotify}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}>
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}>
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={() => {}}>
          {/* Cross Icon */}
          <TouchableOpacity style={styles.crossIcon} onPress={onClose}>
            <Ionicons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>

          {/* Icon */}
          <View style={styles.iconContainer}>
            <Ionicons name="people" size={32} color="#10B981" />
          </View>

          {/* Title */}
          <TextSemibold style={styles.title}>Multi-User Access</TextSemibold>

          {/* Description */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionText}>
              This feature is on the way. You'll soon
            </Text>
            <Text style={styles.descriptionText}>
              be able to add multiple users and
            </Text>
            <Text style={styles.descriptionText}>manage permissions.</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.notifyButton} onPress={onNotify}>
              <Text style={styles.notifyButtonText}>Notify me</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    color: '#111827',
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  descriptionContainer: {
    marginBottom: 12,
    alignItems: 'center',
  },
  descriptionText: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '400',
    lineHeight: 24,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  notifyButton: {
    flex: 1,
    backgroundColor: '#10B981',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  notifyButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  crossIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MultiUserAccessModal;
