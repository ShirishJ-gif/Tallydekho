import React, {useState} from 'react';
import {View, Text, Modal, TouchableOpacity, StyleSheet} from 'react-native';
import {Calendar} from 'react-native-calendars';

const CustomCalendarnew = ({visible, initialDate, onSelectDate, onClose}) => {
  const [selectedDate, setSelectedDate] = useState(initialDate || new Date());

  const handleDayPress = day => {
    const newDate = new Date(day.dateString);
    setSelectedDate(newDate);
    onSelectDate(newDate);
    onClose(); // auto-close after selection, optional
  };

  return (
    <Modal
      transparent
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Calendar
            current={selectedDate.toISOString().split('T')[0]}
            onDayPress={handleDayPress}
            markedDates={{
              [selectedDate.toISOString().split('T')[0]]: {
                selected: true,
                selectedColor: '#16C47F',
              },
            }}
            theme={{
              todayTextColor: '#00adf5',
              selectedDayBackgroundColor: '#16C47F',
              arrowColor: '#2196F3',
            }}
          />

          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // semi-transparent background
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  closeButton: {
    marginTop: 10,
    alignSelf: 'flex-end',
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#16C47F',
    borderRadius: 5,
  },
  closeText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default CustomCalendarnew;
