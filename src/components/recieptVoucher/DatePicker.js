import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Modal} from 'react-native';
import {Calendar} from 'react-native-calendars';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../../utils/Colors';

const formatDate = dateString => {
  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`; // Convert to DD/MM/YYYY
};

const DatePicker = () => {
  const [selectedDate, setSelectedDate] = useState(
    formatDate(new Date().toISOString().split('T')[0]),
  ); // DD/MM/YYYY
  const [calendarVisible, setCalendarVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Touchable to Open Calendar */}
      <TouchableOpacity
        onPress={() => setCalendarVisible(true)}
        style={styles.inputContainer}>
        <FontAwesome name="calendar" size={20} color="#8A8A8E" />
        <Text style={styles.dateText}>{selectedDate}</Text>
        <View style={{marginRight: 10}}>
          <Feather name="chevron-down" size={24} color="#8F939E" />
        </View>
      </TouchableOpacity>

      {/* Calendar Modal */}
      <Modal visible={calendarVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.calendarContainer}>
            <Calendar
              onDayPress={day => {
                setSelectedDate(formatDate(day.dateString));
                setCalendarVisible(false);
              }}
              markedDates={{
                [selectedDate]: {selected: true, selectedColor: '#009688'},
              }}
            />
            <TouchableOpacity
              onPress={() => setCalendarVisible(false)}
              style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 10,
    justifyContent: 'space-between',
  },
  dateText: {
    color: '#8A8A8E',
    fontSize: 16,
    marginLeft: 10,
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarContainer: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 10,
    width: '90%',
  },
  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#009688',
    borderRadius: 5,
    alignItems: 'center',
  },
  closeButtonText: {
    color: Colors.white,
    fontSize: 16,
  },
});

export default DatePicker;
