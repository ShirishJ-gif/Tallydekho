// // Now the most optimized one

// import React, {useState, useEffect, useMemo, useCallback} from 'react';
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
// import {months} from '../../utils/Constants';
// import Icon from 'react-native-vector-icons/Feather';
// import Colors from '../../utils/Colors';

// const CustomCalendar = ({
//   label = 'Filter by date range',
//   style,
//   width = '',
//   onDateRangeChange,
// }) => {
//   // Memoized years array - only recalculated when component mounts
//   const yearItems = useMemo(() => {
//     const currentYear = new Date().getFullYear();
//     return Array.from({length: 100}, (_, i) => {
//       const year = currentYear - 25 + i;
//       return {label: year.toString(), value: year};
//     });
//   }, []);

//   // Memoized month items
//   const monthItems = useMemo(
//     () => months.map((month, index) => ({label: month, value: index})),
//     [],
//   );

//   //Format for better readibility
//   // const formatDate = dateStr =>
//   //   new Date(dateStr).toLocaleDateString('en-GB', {
//   //     day: '2-digit',
//   //     month: 'short',
//   //     year: 'numeric',
//   //   });

//   // Date state
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [markedDates, setMarkedDates] = useState({});

//   // Modal and navigation state
//   const [showCalendar, setShowCalendar] = useState(false);
//   const [currentMonth, setCurrentMonth] = useState(() => new Date().getMonth());
//   const [currentYear, setCurrentYear] = useState(() =>
//     new Date().getFullYear(),
//   );

//   // Dropdown state
//   const [openMonth, setOpenMonth] = useState(false);
//   const [openYear, setOpenYear] = useState(false);

//   // Memoized calendar date string
//   const calendarDate = useMemo(
//     () => `${currentYear}-${(currentMonth + 1).toString().padStart(2, '0')}-01`,
//     [currentMonth, currentYear],
//   );

//   // Optimized date range generator
//   const getDateRange = useCallback((start, end) => {
//     const range = [];
//     const startDate = new Date(start);
//     const endDate = new Date(end);
//     const current = new Date(startDate);

//     while (current <= endDate) {
//       range.push(current.toISOString().split('T')[0]);
//       current.setDate(current.getDate() + 1);
//     }

//     return range;
//   }, []);

//   // Optimized day press handler
//   const onDayPress = useCallback(
//     day => {
//       const selected = day.dateString;

//       if (!startDate || (startDate && endDate)) {
//         // Starting a new range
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

//         // Call callback for single date selection
//         if (onDateRangeChange) {
//           onDateRangeChange({startDate: selected, endDate: null});
//         }
//       } else {
//         // Selecting end date
//         const selectedDate = new Date(selected);
//         const currentStartDate = new Date(startDate);

//         if (selectedDate < currentStartDate) {
//           // If selected date is before start date, make it the new start
//           setStartDate(selected);
//           setEndDate(null);
//           setMarkedDates({
//             [selected]: {
//               startingDay: true,
//               endingDay: true,
//               color: '#16C47F',
//               textColor: 'white',
//             },
//           });

//           // Call callback for single date selection
//           if (onDateRangeChange) {
//             onDateRangeChange({startDate: selected, endDate: null});
//           }
//         } else {
//           // Set as end date and mark range
//           setEndDate(selected);
//           const range = getDateRange(startDate, selected);
//           const marks = {};

//           range.forEach((date, index) => {
//             marks[date] = {
//               color: '#16C47F',
//               textColor: 'white',
//               ...(index === 0 && {startingDay: true}),
//               ...(index === range.length - 1 && {endingDay: true}),
//             };
//           });

//           setMarkedDates(marks);

//           // Call callback if provided
//           if (onDateRangeChange) {
//             onDateRangeChange({startDate, endDate: selected});
//           }
//         }
//       }
//     },
//     [startDate, endDate, getDateRange, onDateRangeChange],
//   );

//   // Optimized handlers for dropdowns
//   const handleMonthChange = useCallback(
//     value => {
//       setCurrentMonth(
//         typeof value === 'function' ? value(currentMonth) : value,
//       );
//     },
//     [currentMonth],
//   );

//   const handleYearChange = useCallback(
//     value => {
//       setCurrentYear(typeof value === 'function' ? value(currentYear) : value);
//     },
//     [currentYear],
//   );

//   // Modal handlers
//   const handleModalPress = useCallback(() => {
//     setOpenMonth(false);
//     setOpenYear(false);
//     // Don't close calendar modal when clicking outside dropdowns
//   }, []);

//   const handleCancel = useCallback(() => {
//     setStartDate(null);
//     setEndDate(null);
//     setMarkedDates({});
//     setShowCalendar(false);
//     if (onDateRangeChange) {
//       onDateRangeChange({startDate: null, endDate: null});
//     }
//   }, [onDateRangeChange]);

//   const handleOk = useCallback(() => {
//     setShowCalendar(false);
//   }, []);

//   const openCalendar = useCallback(() => {
//     setShowCalendar(true);
//   }, []);

//   // Calendar theme (memoized to prevent recreation)
//   const calendarTheme = useMemo(
//     () => ({
//       backgroundColor: Colors.white,
//       calendarBackground: Colors.white,
//       textSectionTitleColor: '#9291A5',
//       todayTextColor: '#16C47F',
//     }),
//     [],
//   );

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity style={styles.button} onPress={openCalendar}>
//         <View style={[styles.infoContainer, {width}, style]}>
//           <View style={styles.labelContainer}>
//             <Icon name="calendar" size={20} color="#898E9A" />
//             <Text
//               style={[
//                 styles.buttonText,
//                 (startDate || endDate) && styles.buttonTextSelected,
//               ]}>
//               {startDate && endDate
//                 ? `${startDate} to ${endDate}`
//                 : startDate
//                 ? startDate
//                 : label}
//             </Text>
//             {/* <Text style={styles.buttonText}>
//               {startDate && endDate
//                 ? `${formatDate(startDate)} to ${formatDate(endDate)}`
//                 : startDate
//                 ? formatDate(startDate)
//                 : label}
//             </Text> */}
//           </View>
//           <Icon name="chevron-down" size={20} color="#898E9A" />
//         </View>
//       </TouchableOpacity>

//       <Modal transparent visible={showCalendar} animationType="fade">
//         <TouchableWithoutFeedback onPress={handleModalPress}>
//           <View style={styles.modalContainer}>
//             <View style={styles.calendarWrapper}>
//               <View style={styles.pickerContainer}>
//                 <View style={styles.monthPickerContainer}>
//                   <DropDownPicker
//                     open={openMonth}
//                     value={currentMonth}
//                     items={monthItems}
//                     setOpen={setOpenMonth}
//                     setValue={handleMonthChange}
//                     showTickIcon={false}
//                     style={styles.dropdown}
//                     textStyle={styles.dropdownText}
//                     dropDownContainerStyle={[
//                       styles.dropdownContainer,
//                       styles.monthDropdown,
//                     ]}
//                   />
//                 </View>

//                 <View style={styles.yearPickerContainer}>
//                   <DropDownPicker
//                     open={openYear}
//                     value={currentYear}
//                     items={yearItems}
//                     setOpen={setOpenYear}
//                     setValue={handleYearChange}
//                     showTickIcon={false}
//                     style={styles.dropdown}
//                     textStyle={styles.dropdownText}
//                     dropDownContainerStyle={[
//                       styles.dropdownContainer,
//                       styles.yearDropdown,
//                     ]}
//                   />
//                 </View>
//               </View>

//               <Calendar
//                 key={`${currentYear}-${currentMonth}`}
//                 current={calendarDate}
//                 onDayPress={onDayPress}
//                 markedDates={markedDates}
//                 markingType="period"
//                 enableSwipeMonths
//                 renderHeader={() => null}
//                 renderArrow={() => null}
//                 theme={calendarTheme}
//               />

//               <View style={styles.calendarButtons}>
//                 <TouchableOpacity
//                   style={styles.cancelButton}
//                   onPress={handleCancel}>
//                   <Text style={styles.cancelButtonText}>Cancel</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.okButton} onPress={handleOk}>
//                   <Text style={styles.okButtonText}>OK</Text>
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
//   },
//   buttonText: {
//     marginHorizontal: 8,
//     fontSize: 14,
//     fontWeight: '500',
//     // color: Colors.secondaryText,
//   },
//   buttonTextSelected: {
//     color: '#111111',
//     fontWeight: '600',
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   calendarWrapper: {
//     backgroundColor: Colors.white,
//     padding: 12,
//     borderRadius: 10,
//     elevation: 5,
//     width: 320,
//   },
//   pickerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   },
//   monthPickerContainer: {
//     flex: 1,
//     marginRight: 10,
//   },
//   yearPickerContainer: {
//     flex: 1,
//   },
//   infoContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 5,
//     paddingVertical: 5,
//     justifyContent: 'space-between',
//   },
//   labelContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   dropdown: {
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
//   monthDropdown: {
//     maxHeight: 220,
//   },
//   yearDropdown: {
//     maxHeight: 300,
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
//   cancelButtonText: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: Colors.secondaryText,
//   },
//   okButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     backgroundColor: '#16C47F',
//     borderRadius: 5,
//   },
//   okButtonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 14,
//   },
// });

// export default CustomCalendar;




// new format display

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
  containerStyle,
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


  const formatDate = dateStr => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year.slice(-2)}`;
  };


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

        // Call callback for single date selection
        if (onDateRangeChange) {
          onDateRangeChange({startDate: selected, endDate: null});
        }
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

          // Call callback for single date selection
          if (onDateRangeChange) {
            onDateRangeChange({startDate: selected, endDate: null});
          }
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
    // Don't close calendar modal when clicking outside dropdowns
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
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity style={styles.button} onPress={openCalendar}>
        <View style={[styles.infoContainer, {width}, style]}>
          <View style={styles.labelContainer}>
            <Icon name="calendar" size={20} color="#898E9A" />
            <Text
              style={[
                styles.buttonText,
                (startDate || endDate) && styles.buttonTextSelected,
              ]}>
              {startDate && endDate
                ? `${formatDate(startDate)} - ${formatDate(endDate)}`
                : startDate
                ? formatDate(startDate)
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
                key={`${currentYear}-${currentMonth}`}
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
    borderRadius:16,
    paddingHorizontal:8,
    paddingVertical:2
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonText: {
    marginHorizontal: 8,
    fontSize: 14,
    fontWeight: '500',
    // color: Colors.secondaryText,
  },
  buttonTextSelected: {
    color: '#111111',
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  calendarWrapper: {
    backgroundColor: Colors.white,
    padding: 12,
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
