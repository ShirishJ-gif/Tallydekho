import React, {useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import {Calendar} from 'react-native-calendars';
import DropDownPicker from 'react-native-dropdown-picker';
import {months, monthsShort} from '../utils/Constants';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../utils/Colors';

const CustomCalendar = ({
  label = 'Filter by date range',
  style,
  width = '',
}) => {
  const years = Array.from(
    {length: 100},
    (_, i) => new Date().getFullYear() - 25 + i,
  );
  const [selectedDate, setSelectedDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const [openMonth, setOpenMonth] = useState(false);
  const [openYear, setOpenYear] = useState(false);

  const [monthItems, setMonthItems] = useState(
    months.map((month, index) => ({label: month, value: index})),
  );
  const [yearItems, setYearItems] = useState(
    years.map(year => ({label: year.toString(), value: year})),
  );

  const [calendarKey, setCalendarKey] = useState(0); // Add this key to force calendar refresh
  const [calendarDate, setCalendarDate] = useState(
    `${new Date().getFullYear()}-${(new Date().getMonth() + 1)
      .toString()
      .padStart(2, '0')}-01`,
  );

  const formatDate = dateString => {
    if (!dateString) return '';

    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = monthsShort[date.getMonth()];
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  useEffect(() => {
    // This will update both the calendar date and force a refresh
    const newDate = `${currentYear}-${(currentMonth + 1)
      .toString()
      .padStart(2, '0')}-01`;
    setCalendarDate(newDate);
    setCalendarKey(prevKey => prevKey + 1); // Force calendar to re-render
  }, [currentMonth, currentYear]);

  const handleMonthChange = callback => {
    const newMonth =
      typeof callback === 'function' ? callback(currentMonth) : callback;
    setCurrentMonth(newMonth);
  };

  const handleYearChange = callback => {
    const newYear =
      typeof callback === 'function' ? callback(currentYear) : callback;
    setCurrentYear(newYear);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowCalendar(true)}>
        <View style={[{...styles.infoContainer, width}, style]}>
          <View style={[{flexDirection: 'row'}]}>
            <Icon name="calendar" size={20} color="#898E9A" />
            <Text style={styles.buttonText}>
              {selectedDate ? formatDate(selectedDate) : label}
            </Text>
          </View>
          <Icon name="chevron-down" size={20} color="#898E9A" />
        </View>
      </TouchableOpacity>

      <Modal transparent={true} visible={showCalendar} animationType="fade">
        <TouchableWithoutFeedback
          onPress={() => {
            setShowCalendar(false); // Close modal
            setOpenMonth(false); // Close month dropdown
            setOpenYear(false); // Close year dropdown
          }}>
          <View style={styles.modalContainer}>
            <View style={styles.calendarWrapper}>
              <View style={styles.pickerContainer}>
                <View style={{flex: 1, marginRight: 10}}>
                  <DropDownPicker
                    open={openMonth}
                    value={currentMonth}
                    items={monthItems}
                    setOpen={setOpenMonth}
                    setValue={handleMonthChange}
                    setItems={setMonthItems}
                    showTickIcon={false}
                    style={styles.dropdown}
                    textStyle={styles.dropdownText}
                    dropDownContainerStyle={styles.dropdownContainer}
                  />
                </View>

                <View style={{flex: 1}}>
                  <DropDownPicker
                    open={openYear}
                    value={currentYear}
                    items={yearItems}
                    setOpen={setOpenYear}
                    setValue={handleYearChange}
                    setItems={setYearItems}
                    showTickIcon={false}
                    style={styles.dropdown}
                    textStyle={styles.dropdownText}
                    dropDownContainerStyle={[
                      styles.dropdownContainer,
                      {maxHeight: 300},
                    ]}
                  />
                </View>
              </View>

              <Calendar
                key={calendarKey}
                current={calendarDate}
                onDayPress={day => {
                  setSelectedDate(day.dateString);
                  setShowCalendar(false);
                }}
                enableSwipeMonths={true}
                renderHeader={() => null}
                renderArrow={() => null}
                theme={{
                  backgroundColor: Colors.white,
                  calendarBackground: Colors.white,
                  textSectionTitleColor: '#9291A5',
                  todayTextColor: '#16C47F',
                }}
                dayComponent={({date, state}) => {
                  const today = new Date().toISOString().split('T')[0];
                  const isToday = date.dateString === today;
                  const isSelected = selectedDate === date.dateString;

                  return (
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedDate(date.dateString);
                        setShowCalendar(false);
                        setOpenMonth(false); // Close month dropdown
                        setOpenYear(false); // Close year dropdown
                      }}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 16,
                        backgroundColor: isSelected
                          ? '#C416C4' //purple
                          : isToday
                          ? '#16C47F' // green
                          : 'transparent',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          color:
                            isSelected || isToday
                              ? Colors.white
                              : state === 'disabled'
                              ? '#d9e1e8'
                              : Colors.black,
                          fontWeight: isSelected || isToday ? 'bold' : 'normal',
                        }}>
                        {date.day}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 4,
  },
  buttonText: {
    marginHorizontal: 8,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.secondaryText,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  calendarWrapper: {
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    elevation: 5,
    width: 320,
  },
  pickerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 5,
    justifyContent: 'space-between',
  },
  dropdown: {
    width: 140,
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dropdownText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.secondaryText,
  },
  dropdownContainer: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  closeButton: {
    marginTop: 10,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#16C47F',
    paddingVertical: 6,
    paddingHorizontal: 20,
  },
  closeButtonText: {
    color: '#16C47F',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CustomCalendar;
