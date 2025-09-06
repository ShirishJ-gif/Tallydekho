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

// const DateRange = ({
//   // Props for customization
//   children, // Custom trigger element
//   onDateRangeChange, // Callback when date range changes
//   value = null, // Current selected date (controlled)
//   minDate = null, // Minimum selectable date
//   maxDate = null, // Maximum selectable date
//   theme = {}, // Custom theme overrides
//   modalStyle = {}, // Custom modal styling
//   calendarStyle = {}, // Custom calendar styling

//   // Display props
//   showClearButton = true, // Show clear button
//   showToday = true, // Show today's date
//   enableSwipeMonths = true, // Enable month swiping

//   // Button text customization
//   cancelButtonText = 'Cancel',
//   okButtonText = 'OK',
//   clearButtonText = 'Clear',

//   // Callbacks
//   onCancel,
//   onOk,
//   onClear,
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

//   // Date state
//   const [startDate, setStartDate] = useState(value || null);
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

//   // Update marked dates when start date changes
//   useEffect(() => {
//     if (startDate) {
//       setMarkedDates({
//         [startDate]: {
//           selected: true,
//           selectedColor: theme.singleDateColor || '#16C47F',
//           selectedTextColor: theme.singleDateTextColor || 'white',
//         },
//       });
//     } else {
//       setMarkedDates({});
//     }
//   }, [startDate, theme]);

//   // Sync internal state with value prop when it changes
//   useEffect(() => {
//     console.log('DateRange useEffect - value:', value);
//     setStartDate(value);
//     setEndDate(null);
//   }, [value]);

//   // Simplified day press handler for single date selection
//   const onDayPress = useCallback(
//     day => {
//       const selected = day.dateString;
//       console.log('DateRange onDayPress - selected date:', selected);

//       // Set the selected date
//       setStartDate(selected);
//       setEndDate(null);

//       // Mark the selected date
//       setMarkedDates({
//         [selected]: {
//           selected: true,
//           selectedColor: theme.singleDateColor || '#16C47F',
//           selectedTextColor: theme.singleDateTextColor || 'white',
//         },
//       });

//       // Don't call callback immediately - wait for OK button
//       // Don't close calendar - let user confirm with OK button
//     },
//     [theme],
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
//   }, []);

//   const handleCancel = useCallback(() => {
//     // Reset to current value
//     setStartDate(value);
//     setEndDate(null);
//     setShowCalendar(false);

//     if (onCancel) {
//       onCancel();
//     }
//   }, [value, onCancel]);

//   const handleOk = useCallback(() => {
//     console.log('DateRange handleOk called with startDate:', startDate);
//     setShowCalendar(false);

//     // Call onDateRangeChange when OK is pressed
//     if (onDateRangeChange) {
//       console.log('Calling onDateRangeChange with:', {
//         startDate,
//         endDate: null,
//       });
//       onDateRangeChange({startDate, endDate: null});
//     }

//     if (onOk) {
//       onOk({startDate, endDate: null});
//     }
//   }, [startDate, onOk, onDateRangeChange]);

//   const handleClear = useCallback(() => {
//     setStartDate(null);
//     setEndDate(null);
//     setMarkedDates({});

//     if (onDateRangeChange) {
//       onDateRangeChange({startDate: null, endDate: null});
//     }

//     if (onClear) {
//       onClear();
//     }
//   }, [onDateRangeChange, onClear]);

//   const openCalendar = useCallback(() => {
//     setShowCalendar(true);
//   }, []);

//   // Calendar theme (memoized to prevent recreation)
//   const calendarTheme = useMemo(
//     () => ({
//       backgroundColor: Colors.white,
//       calendarBackground: Colors.white,
//       textSectionTitleColor: '#9291A5',
//       todayTextColor: theme.todayColor || '#16C47F',
//       ...theme,
//     }),
//     [theme],
//   );

//   return (
//     <View style={styles.container}>
//       {/* Custom trigger element */}
//       <TouchableOpacity onPress={openCalendar} activeOpacity={0.7}>
//         {children}
//       </TouchableOpacity>

//       {/* Calendar Modal */}
//       <Modal transparent visible={showCalendar} animationType="fade">
//         <TouchableWithoutFeedback onPress={handleModalPress}>
//           <View style={[styles.modalContainer, modalStyle]}>
//             <View style={[styles.calendarWrapper, calendarStyle]}>
//               {/* Month/Year Picker */}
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

//               {/* Calendar */}
//               <Calendar
//                 current={calendarDate}
//                 onDayPress={onDayPress}
//                 markedDates={markedDates}
//                 markingType="dot"
//                 enableSwipeMonths={enableSwipeMonths}
//                 renderHeader={() => null}
//                 renderArrow={() => null}
//                 theme={calendarTheme}
//                 minDate={minDate}
//                 maxDate={maxDate}
//                 showToday={showToday}
//               />

//               {/* Action Buttons */}
//               <View style={styles.calendarButtons}>
//                 {showClearButton && (
//                   <TouchableOpacity
//                     style={styles.clearButton}
//                     onPress={handleClear}>
//                     <Text style={styles.clearButtonText}>
//                       {clearButtonText}
//                     </Text>
//                   </TouchableOpacity>
//                 )}

//                 <TouchableOpacity
//                   style={styles.cancelButton}
//                   onPress={handleCancel}>
//                   <Text style={styles.cancelButtonText}>
//                     {cancelButtonText}
//                   </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity style={styles.okButton} onPress={handleOk}>
//                   <Text style={styles.okButtonText}>{okButtonText}</Text>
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
//     // Container is minimal - styling handled by children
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
//   monthPickerContainer: {
//     flex: 1,
//     marginRight: 10,
//   },
//   yearPickerContainer: {
//     flex: 1,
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
//     gap: 8,
//   },
//   clearButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     backgroundColor: '#FF6B6B',
//     borderRadius: 5,
//   },
//   clearButtonText: {
//     color: '#fff',
//     fontWeight: '500',
//     fontSize: 14,
//   },
//   cancelButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     backgroundColor: '#ddd',
//     borderRadius: 5,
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

// export default DateRange;
