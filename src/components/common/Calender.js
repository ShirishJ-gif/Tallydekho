// import React, {useState, useEffect} from 'react';
// import {
//   View,
//   TouchableOpacity,
//   Text,
//   Modal,
//   StyleSheet,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import {Calendar} from 'react-native-calendars';
// import DropDownPicker from 'react-native-dropdown-picker';
// import {months, monthsShort} from '../utils/Constants';
// import Icon from 'react-native-vector-icons/Feather';
// import Colors from '../utils/Colors';

// const CustomCalendar = ({
//   label = 'Filter by date range',
//   style,
//   width = '',
// }) => {
//   const years = Array.from(
//     {length: 100},
//     (_, i) => new Date().getFullYear() - 25 + i,
//   );
//   const [selectedDate, setSelectedDate] = useState(null);
//   const [showCalendar, setShowCalendar] = useState(false);
//   const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
//   const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

//   const [openMonth, setOpenMonth] = useState(false);
//   const [openYear, setOpenYear] = useState(false);

//   const [monthItems, setMonthItems] = useState(
//     months.map((month, index) => ({label: month, value: index})),
//   );
//   const [yearItems, setYearItems] = useState(
//     years.map(year => ({label: year.toString(), value: year})),
//   );

//   const [calendarKey, setCalendarKey] = useState(0); // Add this key to force calendar refresh
//   const [calendarDate, setCalendarDate] = useState(
//     `${new Date().getFullYear()}-${(new Date().getMonth() + 1)
//       .toString()
//       .padStart(2, '0')}-01`,
//   );

//   const formatDate = dateString => {
//     if (!dateString) return '';

//     const date = new Date(dateString);
//     const day = date.getDate().toString().padStart(2, '0');
//     const month = monthsShort[date.getMonth()];
//     const year = date.getFullYear();

//     return `${day}-${month}-${year}`;
//   };

//   useEffect(() => {
//     // This will update both the calendar date and force a refresh
//     const newDate = `${currentYear}-${(currentMonth + 1)
//       .toString()
//       .padStart(2, '0')}-01`;
//     setCalendarDate(newDate);
//     setCalendarKey(prevKey => prevKey + 1); // Force calendar to re-render
//   }, [currentMonth, currentYear]);

//   const handleMonthChange = callback => {
//     const newMonth =
//       typeof callback === 'function' ? callback(currentMonth) : callback;
//     setCurrentMonth(newMonth);
//   };

//   const handleYearChange = callback => {
//     const newYear =
//       typeof callback === 'function' ? callback(currentYear) : callback;
//     setCurrentYear(newYear);
//   };

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity
//         style={styles.button}
//         onPress={() => setShowCalendar(true)}>
//         <View style={[{...styles.infoContainer, width}, style]}>
//           <View style={[{flexDirection: 'row'}]}>
//             <Icon name="calendar" size={20} color="#898E9A" />
//             <Text style={styles.buttonText}>
//               {selectedDate ? formatDate(selectedDate) : label}
//             </Text>
//           </View>
//           <Icon name="chevron-down" size={20} color="#898E9A" />
//         </View>
//       </TouchableOpacity>

//       <Modal transparent={true} visible={showCalendar} animationType="fade">
//         <TouchableWithoutFeedback
//           onPress={() => {
//             setShowCalendar(false); // Close modal
//             setOpenMonth(false); // Close month dropdown
//             setOpenYear(false); // Close year dropdown
//           }}>
//           <View style={styles.modalContainer}>
//             <View style={styles.calendarWrapper}>
//               <View style={styles.pickerContainer}>
//                 <View style={{flex: 1, marginRight: 10}}>
//                   <DropDownPicker
//                     open={openMonth}
//                     value={currentMonth}
//                     items={monthItems}
//                     setOpen={setOpenMonth}
//                     setValue={handleMonthChange}
//                     setItems={setMonthItems}
//                     showTickIcon={false}
//                     style={styles.dropdown}
//                     textStyle={styles.dropdownText}
//                     dropDownContainerStyle={styles.dropdownContainer}
//                   />
//                 </View>

//                 <View style={{flex: 1}}>
//                   <DropDownPicker
//                     open={openYear}
//                     value={currentYear}
//                     items={yearItems}
//                     setOpen={setOpenYear}
//                     setValue={handleYearChange}
//                     setItems={setYearItems}
//                     showTickIcon={false}
//                     style={styles.dropdown}
//                     textStyle={styles.dropdownText}
//                     dropDownContainerStyle={[
//                       styles.dropdownContainer,
//                       {maxHeight: 300},
//                     ]}
//                   />
//                 </View>
//               </View>

//               <Calendar
//                 key={calendarKey}
//                 current={calendarDate}
//                 onDayPress={day => {
//                   setSelectedDate(day.dateString);
//                   setShowCalendar(false);
//                 }}
//                 enableSwipeMonths={true}
//                 renderHeader={() => null}
//                 renderArrow={() => null}
//                 theme={{
//                   backgroundColor: Colors.white,
//                   calendarBackground: Colors.white,
//                   textSectionTitleColor: '#9291A5',
//                   todayTextColor: '#16C47F',
//                 }}
//                 dayComponent={({date, state}) => {
//                   const today = new Date().toISOString().split('T')[0];
//                   const isToday = date.dateString === today;
//                   const isSelected = selectedDate === date.dateString;

//                   return (
//                     <TouchableOpacity
//                       onPress={() => {
//                         setSelectedDate(date.dateString);
//                         setShowCalendar(false);
//                         setOpenMonth(false); // Close month dropdown
//                         setOpenYear(false); // Close year dropdown
//                       }}
//                       style={{
//                         width: 32,
//                         height: 32,
//                         borderRadius: 16,
//                         backgroundColor: isSelected
//                           ? '#C416C4' //purple
//                           : isToday
//                           ? '#16C47F' // green
//                           : 'transparent',
//                         justifyContent: 'center',
//                         alignItems: 'center',
//                       }}>
//                       <Text
//                         style={{
//                           color:
//                             isSelected || isToday
//                               ? Colors.white
//                               : state === 'disabled'
//                               ? '#d9e1e8'
//                               : Colors.black,
//                           fontWeight: isSelected || isToday ? 'bold' : 'normal',
//                         }}>
//                         {date.day}
//                       </Text>
//                     </TouchableOpacity>
//                   );
//                 }}
//               />
//             </View>
//           </View>
//         </TouchableWithoutFeedback>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: Colors.white,
//   },
//   button: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 4,
//   },
//   buttonText: {
//     marginHorizontal: 8,
//     fontSize: 14,
//     fontWeight: '500',
//     color: Colors.secondaryText,
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   calendarWrapper: {
//     backgroundColor: Colors.white,
//     padding: 15,
//     borderRadius: 10,
//     elevation: 5,
//     width: 320,
//   },
//   pickerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   },
//   infoContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 5,
//     paddingVertical: 5,
//     justifyContent: 'space-between',
//   },
//   dropdown: {
//     width: 140,
//     backgroundColor: Colors.white,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   dropdownText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: Colors.secondaryText,
//   },
//   dropdownContainer: {
//     backgroundColor: Colors.white,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   closeButton: {
//     marginTop: 10,
//     alignSelf: 'center',
//     borderWidth: 1,
//     borderColor: '#16C47F',
//     paddingVertical: 6,
//     paddingHorizontal: 20,
//   },
//   closeButtonText: {
//     color: '#16C47F',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default CustomCalendar;

// if we want to select dates between 2 days

// import React, {useState, useEffect} from 'react';
// import {
//   View,
//   TouchableOpacity,
//   Text,
//   Modal,
//   StyleSheet,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import {Calendar} from 'react-native-calendars';
// import DropDownPicker from 'react-native-dropdown-picker';
// import {months, monthsShort} from '../utils/Constants';
// import Icon from 'react-native-vector-icons/Feather';
// import Colors from '../utils/Colors';

// const CustomCalendar = ({
//   label = 'Filter by date range',
//   style,
//   width = '',
// }) => {
//   const years = Array.from(
//     {length: 100},
//     (_, i) => new Date().getFullYear() - 25 + i,
//   );
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [markedDates, setMarkedDates] = useState({});

//   const [showCalendar, setShowCalendar] = useState(false);
//   const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
//   const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

//   const [openMonth, setOpenMonth] = useState(false);
//   const [openYear, setOpenYear] = useState(false);

//   const [monthItems, setMonthItems] = useState(
//     months.map((month, index) => ({label: month, value: index})),
//   );
//   const [yearItems, setYearItems] = useState(
//     years.map(year => ({label: year.toString(), value: year})),
//   );

//   const [calendarKey, setCalendarKey] = useState(0); // Add this key to force calendar refresh
//   const [calendarDate, setCalendarDate] = useState(
//     `${new Date().getFullYear()}-${(new Date().getMonth() + 1)
//       .toString()
//       .padStart(2, '0')}-01`,
//   );

//   useEffect(() => {
//     // This will update both the calendar date and force a refresh
//     const newDate = `${currentYear}-${(currentMonth + 1)
//       .toString()
//       .padStart(2, '0')}-01`;
//     setCalendarDate(newDate);
//     setCalendarKey(prevKey => prevKey + 1); // Force calendar to re-render
//   }, [currentMonth, currentYear]);

//   const handleMonthChange = callback => {
//     const newMonth =
//       typeof callback === 'function' ? callback(currentMonth) : callback;
//     setCurrentMonth(newMonth);
//   };

//   const handleYearChange = callback => {
//     const newYear =
//       typeof callback === 'function' ? callback(currentYear) : callback;
//     setCurrentYear(newYear);
//   };

//   const getDateRange = (start, end) => {
//     let range = [];
//     let current = new Date(start);
//     const endDate = new Date(end);

//     while (current <= endDate) {
//       const dateStr = current.toISOString().split('T')[0];
//       range.push(dateStr);
//       current.setDate(current.getDate() + 1);
//     }

//     return range;
//   };

//   const clearData = {};

//   const onDayPress = day => {
//     const selected = day.dateString;

//     if (!startDate || (startDate && endDate)) {
//       // Starting a new range
//       setStartDate(selected);
//       setEndDate(null);
//       setMarkedDates({
//         [selected]: {
//           startingDay: true,
//           endingDay: true,
//           color: '#16C47F',
//           textColor: 'white',
//         },
//       });
//     } else {
//       // Selecting end date
//       if (new Date(selected) < new Date(startDate)) {
//         setStartDate(selected);
//         setEndDate(null);
//         setMarkedDates({
//           [selected]: {
//             startingDay: true,
//             endingDay: true,
//             color: '#16C47F',
//             textColor: 'white',
//           },
//         });
//       } else {
//         setEndDate(selected);
//         const range = getDateRange(startDate, selected);
//         const marks = {};
//         range.forEach((date, index) => {
//           marks[date] = {
//             color: '#16C47F',
//             textColor: 'white',
//             ...(index === 0 && {startingDay: true}),
//             ...(index === range.length - 1 && {endingDay: true}),
//           };
//         });
//         setMarkedDates(marks);
//         setShowCalendar(true); // Close calendar after second selection
//       }
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity
//         style={styles.button}
//         onPress={() => setShowCalendar(true)}>
//         <View style={[{...styles.infoContainer, width}, style]}>
//           <View style={[{flexDirection: 'row'}]}>
//             <Icon name="calendar" size={20} color="#898E9A" />
//             <Text style={styles.buttonText}>{label}</Text>
//           </View>
//           <Icon name="chevron-down" size={20} color="#898E9A" />
//         </View>
//       </TouchableOpacity>

//       <Modal transparent={true} visible={showCalendar} animationType="fade">
//         <TouchableWithoutFeedback
//           onPress={() => {
//             // setShowCalendar(false); // Close modal
//             setOpenMonth(false); // Close month dropdown
//             setOpenYear(false); // Close year dropdown
//           }}>
//           <View style={styles.modalContainer}>
//             <View style={styles.calendarWrapper}>
//               <View style={styles.pickerContainer}>
//                 <View style={{flex: 1, marginRight: 10}}>
//                   <DropDownPicker
//                     open={openMonth}
//                     value={currentMonth}
//                     items={monthItems}
//                     setOpen={setOpenMonth}
//                     setValue={handleMonthChange}
//                     setItems={setMonthItems}
//                     showTickIcon={false}
//                     style={styles.dropdown}
//                     textStyle={styles.dropdownText}
//                     dropDownContainerStyle={[
//                       styles.dropdownContainer,
//                       {maxHeight: 220},
//                     ]}
//                   />
//                 </View>

//                 <View style={{flex: 1}}>
//                   <DropDownPicker
//                     open={openYear}
//                     value={currentYear}
//                     items={yearItems}
//                     setOpen={setOpenYear}
//                     setValue={handleYearChange}
//                     setItems={setYearItems}
//                     showTickIcon={false}
//                     style={styles.dropdown}
//                     textStyle={styles.dropdownText}
//                     dropDownContainerStyle={[
//                       styles.dropdownContainer,
//                       {maxHeight: 300},
//                     ]}
//                   />
//                 </View>
//               </View>

//               <Calendar
//                 key={calendarKey}
//                 current={calendarDate}
//                 onDayPress={onDayPress}
//                 markedDates={markedDates}
//                 markingType={'period'}
//                 enableSwipeMonths={true}
//                 renderHeader={() => null}
//                 renderArrow={() => null}
//                 theme={{
//                   backgroundColor: Colors.white,
//                   calendarBackground: Colors.white,
//                   textSectionTitleColor: '#9291A5',
//                   todayTextColor: '#16C47F',
//                 }}
//               />

//               {/* Buttons below calendar */}
//               <View style={styles.calendarButtons}>
//                 <TouchableOpacity
//                   style={styles.cancelButton}
//                   onPress={() => {
//                     setMarkedDates(clearData);
//                     setShowCalendar(false);
//                   }}>
//                   <Text style={styles.buttonText}>Cancel</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   style={styles.okButton}
//                   onPress={() => {
//                     setShowCalendar(false);
//                   }}>
//                   <Text style={styles.okbuttonText}>OK</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </View>
//         </TouchableWithoutFeedback>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: Colors.white,
//   },
//   button: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 4,
//   },
//   buttonText: {
//     marginHorizontal: 8,
//     fontSize: 14,
//     fontWeight: '500',
//     color: Colors.secondaryText,
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   calendarWrapper: {
//     backgroundColor: Colors.white,
//     padding: 15,
//     borderRadius: 10,
//     elevation: 5,
//     width: 320,
//   },
//   pickerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   },
//   infoContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 5,
//     paddingVertical: 5,
//     justifyContent: 'space-between',
//   },
//   dropdown: {
//     width: 140,
//     backgroundColor: Colors.white,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   dropdownText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: Colors.secondaryText,
//   },
//   dropdownContainer: {
//     backgroundColor: Colors.white,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   calendarButtons: {
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     marginTop: 10,
//   },
//   cancelButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     backgroundColor: '#ddd',
//     borderRadius: 5,
//     marginRight: 10,
//   },
//   okButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     backgroundColor: '#16C47F',
//     borderRadius: 5,
//   },
//   okbuttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
// });

// export default CustomCalendar;

// Now the most optimized one

import React, {useState, useEffect, useMemo, useCallback} from 'react';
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
import {months} from '../../utils/Constants';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const CustomCalendar = ({
  label = 'Filter by date range',
  style,
  width = '',
  onDateRangeChange,
}) => {
  // Memoized years array - only recalculated when component mounts
  const yearItems = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({length: 100}, (_, i) => {
      const year = currentYear - 25 + i;
      return {label: year.toString(), value: year};
    });
  }, []);

  // Memoized month items
  const monthItems = useMemo(
    () => months.map((month, index) => ({label: month, value: index})),
    [],
  );

  //Format for better readibility
  // const formatDate = dateStr =>
  //   new Date(dateStr).toLocaleDateString('en-GB', {
  //     day: '2-digit',
  //     month: 'short',
  //     year: 'numeric',
  //   });

  // Date state
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [markedDates, setMarkedDates] = useState({});

  // Modal and navigation state
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() => new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(() =>
    new Date().getFullYear(),
  );

  // Dropdown state
  const [openMonth, setOpenMonth] = useState(false);
  const [openYear, setOpenYear] = useState(false);

  // Memoized calendar date string
  const calendarDate = useMemo(
    () => `${currentYear}-${(currentMonth + 1).toString().padStart(2, '0')}-01`,
    [currentMonth, currentYear],
  );

  // Optimized date range generator
  const getDateRange = useCallback((start, end) => {
    const range = [];
    const startDate = new Date(start);
    const endDate = new Date(end);
    const current = new Date(startDate);

    while (current <= endDate) {
      range.push(current.toISOString().split('T')[0]);
      current.setDate(current.getDate() + 1);
    }

    return range;
  }, []);

  // Optimized day press handler
  const onDayPress = useCallback(
    day => {
      const selected = day.dateString;

      if (!startDate || (startDate && endDate)) {
        // Starting a new range
        setStartDate(selected);
        setEndDate(null);
        setMarkedDates({
          [selected]: {
            startingDay: true,
            endingDay: true,
            color: '#16C47F',
            textColor: 'white',
          },
        });
      } else {
        // Selecting end date
        const selectedDate = new Date(selected);
        const currentStartDate = new Date(startDate);

        if (selectedDate < currentStartDate) {
          // If selected date is before start date, make it the new start
          setStartDate(selected);
          setEndDate(null);
          setMarkedDates({
            [selected]: {
              startingDay: true,
              endingDay: true,
              color: '#16C47F',
              textColor: 'white',
            },
          });
        } else {
          // Set as end date and mark range
          setEndDate(selected);
          const range = getDateRange(startDate, selected);
          const marks = {};

          range.forEach((date, index) => {
            marks[date] = {
              color: '#16C47F',
              textColor: 'white',
              ...(index === 0 && {startingDay: true}),
              ...(index === range.length - 1 && {endingDay: true}),
            };
          });

          setMarkedDates(marks);

          // Call callback if provided
          if (onDateRangeChange) {
            onDateRangeChange({startDate, endDate: selected});
          }
        }
      }
    },
    [startDate, endDate, getDateRange, onDateRangeChange],
  );

  // Optimized handlers for dropdowns
  const handleMonthChange = useCallback(
    value => {
      setCurrentMonth(
        typeof value === 'function' ? value(currentMonth) : value,
      );
    },
    [currentMonth],
  );

  const handleYearChange = useCallback(
    value => {
      setCurrentYear(typeof value === 'function' ? value(currentYear) : value);
    },
    [currentYear],
  );

  // Modal handlers
  const handleModalPress = useCallback(() => {
    setOpenMonth(false);
    setOpenYear(false);
  }, []);

  const handleCancel = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setMarkedDates({});
    setShowCalendar(false);
    if (onDateRangeChange) {
      onDateRangeChange({startDate: null, endDate: null});
    }
  }, [onDateRangeChange]);

  const handleOk = useCallback(() => {
    setShowCalendar(false);
  }, []);

  const openCalendar = useCallback(() => {
    setShowCalendar(true);
  }, []);

  // Calendar theme (memoized to prevent recreation)
  const calendarTheme = useMemo(
    () => ({
      backgroundColor: Colors.white,
      calendarBackground: Colors.white,
      textSectionTitleColor: '#9291A5',
      todayTextColor: '#16C47F',
    }),
    [],
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={openCalendar}>
        <View style={[styles.infoContainer, {width}, style]}>
          <View style={styles.labelContainer}>
            <Icon name="calendar" size={20} color="#898E9A" />
            <Text style={styles.buttonText}>
              {startDate && endDate
                ? `${startDate} to ${endDate}`
                : startDate
                ? startDate
                : label}
            </Text>
            {/* <Text style={styles.buttonText}>
              {startDate && endDate
                ? `${formatDate(startDate)} to ${formatDate(endDate)}`
                : startDate
                ? formatDate(startDate)
                : label}
            </Text> */}
          </View>
          <Icon name="chevron-down" size={20} color="#898E9A" />
        </View>
      </TouchableOpacity>

      <Modal transparent visible={showCalendar} animationType="fade">
        <TouchableWithoutFeedback onPress={handleModalPress}>
          <View style={styles.modalContainer}>
            <View style={styles.calendarWrapper}>
              <View style={styles.pickerContainer}>
                <View style={styles.monthPickerContainer}>
                  <DropDownPicker
                    open={openMonth}
                    value={currentMonth}
                    items={monthItems}
                    setOpen={setOpenMonth}
                    setValue={handleMonthChange}
                    showTickIcon={false}
                    style={styles.dropdown}
                    textStyle={styles.dropdownText}
                    dropDownContainerStyle={[
                      styles.dropdownContainer,
                      styles.monthDropdown,
                    ]}
                  />
                </View>

                <View style={styles.yearPickerContainer}>
                  <DropDownPicker
                    open={openYear}
                    value={currentYear}
                    items={yearItems}
                    setOpen={setOpenYear}
                    setValue={handleYearChange}
                    showTickIcon={false}
                    style={styles.dropdown}
                    textStyle={styles.dropdownText}
                    dropDownContainerStyle={[
                      styles.dropdownContainer,
                      styles.yearDropdown,
                    ]}
                  />
                </View>
              </View>

              <Calendar
                current={calendarDate}
                onDayPress={onDayPress}
                markedDates={markedDates}
                markingType="period"
                enableSwipeMonths
                renderHeader={() => null}
                renderArrow={() => null}
                theme={calendarTheme}
              />

              <View style={styles.calendarButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancel}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.okButton} onPress={handleOk}>
                  <Text style={styles.okButtonText}>OK</Text>
                </TouchableOpacity>
              </View>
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
  monthPickerContainer: {
    flex: 1,
    marginRight: 10,
  },
  yearPickerContainer: {
    flex: 1,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 5,
    justifyContent: 'space-between',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdown: {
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
  monthDropdown: {
    maxHeight: 220,
  },
  yearDropdown: {
    maxHeight: 300,
  },
  calendarButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#ddd',
    borderRadius: 5,
    marginRight: 10,
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.secondaryText,
  },
  okButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#16C47F',
    borderRadius: 5,
  },
  okButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default CustomCalendar;
