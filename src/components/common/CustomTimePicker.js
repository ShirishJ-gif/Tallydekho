import React from 'react';
import DatePicker from 'react-native-date-picker';
import Colors from '../../utils/Colors';

const CustomTimePicker = ({
  visible,
  onClose,
  onConfirm,
  initialTime = '12:00 AM',
  title = 'Select Time',
}) => {
  const parseTimeToDate = timeString => {
    // Convert time string to Date object for DatePicker
    const now = new Date();
    if (timeString.includes('AM') || timeString.includes('PM')) {
      const [time, period] = timeString.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      const isAM = period === 'AM';
      const militaryHours =
        hours === 12 ? (isAM ? 0 : 12) : isAM ? hours : hours + 12;
      now.setHours(militaryHours, minutes, 0, 0);
    } else {
      const [hours, minutes] = timeString.split(':').map(Number);
      now.setHours(hours, minutes, 0, 0);
    }
    return now;
  };

  const handleConfirm = date => {
    if (date) {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      const timeString = `${displayHours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')} ${ampm}`;
      onConfirm(timeString);
    }
  };

  return (
    <DatePicker
      modal
      open={visible}
      date={parseTimeToDate(initialTime)}
      mode="time"
      onConfirm={handleConfirm}
      onCancel={onClose}
      // style={styles.datePicker}
      theme="light"
      textColor="#111827"
      dividerColor={Colors.border}
      // buttonColor="#07624C"
    />
  );
};

const styles = {
  // datePicker: {
  //   backgroundColor: Colors.white,
  // },
};

export default CustomTimePicker;
