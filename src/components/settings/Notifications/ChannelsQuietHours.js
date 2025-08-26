import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../../utils/Colors';
import Header from '../../common/Header';
import CustomBottomButtons from '../../common/CustomBottomButtons';

const ChannelsQuietHours = () => {
  const navigation = useNavigation();
  const [saveStatus, setSaveStatus] = useState('save'); // 'save', 'saving', 'saved'
  const [showStartTimeDropdown, setShowStartTimeDropdown] = useState(false);
  const [showEndTimeDropdown, setShowEndTimeDropdown] = useState(false);

  const [deliveryChannels, setDeliveryChannels] = useState({
    email: false,
    whatsapp: false,
    sms: true,
    pushNotification: false,
  });

  const [quietHours, setQuietHours] = useState({
    doNotDisturb: true,
    startTime: '06:00',
    endTime: '22:00',
    weekends: {
      saturday: true,
      sunday: true,
    },
  });

  const timeOptions = [
    '00:00',
    '01:00',
    '02:00',
    '03:00',
    '04:00',
    '05:00',
    '06:00',
    '07:00',
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
    '23:00',
  ];

  const toggleChannel = channel => {
    setDeliveryChannels(prev => ({
      ...prev,
      [channel]: !prev[channel],
    }));
  };

  const toggleQuietHours = () => {
    setQuietHours(prev => ({
      ...prev,
      doNotDisturb: !prev.doNotDisturb,
    }));
  };

  const toggleWeekend = day => {
    setQuietHours(prev => ({
      ...prev,
      weekends: {
        ...prev.weekends,
        [day]: !prev.weekends[day],
      },
    }));
  };

  const handleStartTimeSelect = time => {
    setQuietHours(prev => ({...prev, startTime: time}));
    setShowStartTimeDropdown(false);
  };

  const handleEndTimeSelect = time => {
    setQuietHours(prev => ({...prev, endTime: time}));
    setShowEndTimeDropdown(false);
  };

  const handleSave = async () => {
    setSaveStatus('saving');

    // Simulate API call
    setTimeout(() => {
      setSaveStatus('saved');

      // Reset to 'save' after 2 seconds
      setTimeout(() => {
        setSaveStatus('save');
      }, 2000);
    }, 1500);
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  // Custom Switch Component
  const renderCustomSwitch = (value, onToggle) => (
    <TouchableOpacity
      style={[styles.switch, value && styles.switchActive]}
      onPress={onToggle}>
      <View style={[styles.switchThumb, value && styles.switchThumbActive]} />
    </TouchableOpacity>
  );

  return (
    <>
      <Header
        title="Channels & Quiet Hours"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Delivery Channels Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Delivery Channels</Text>

            <View style={styles.channelItem}>
              <Text style={styles.channelLabel}>Email</Text>
              {renderCustomSwitch(deliveryChannels.email, () =>
                toggleChannel('email'),
              )}
            </View>

            <View style={styles.channelItem}>
              <Text style={styles.channelLabel}>WhatsApp</Text>
              {renderCustomSwitch(deliveryChannels.whatsapp, () =>
                toggleChannel('whatsapp'),
              )}
            </View>

            <View style={styles.channelItem}>
              <Text style={styles.channelLabel}>SMS</Text>
              {renderCustomSwitch(deliveryChannels.sms, () =>
                toggleChannel('sms'),
              )}
            </View>

            <View style={styles.channelItem}>
              <Text style={styles.channelLabel}>Push Notification</Text>
              {renderCustomSwitch(deliveryChannels.pushNotification, () =>
                toggleChannel('pushNotification'),
              )}
            </View>

            <View style={styles.creditSection}>
              <Text style={styles.channelLabel}>Credit Balance</Text>
              <Text style={styles.creditValue}>128</Text>
            </View>

            <TouchableOpacity style={styles.buyCreditButton}>
              <Text style={styles.buyCreditText}>Buy Credit</Text>
            </TouchableOpacity>

            {/* Separator */}
            <View style={styles.separator} />

            {/* Quiet Hours Section */}

            <Text style={styles.sectionTitle}>Quiet Hours</Text>

            <View style={styles.quietHoursItem}>
              <Text style={styles.quietHoursLabel}>Do-not-disturb</Text>
              {renderCustomSwitch(quietHours.doNotDisturb, toggleQuietHours)}
            </View>

            <View style={styles.timeSection}>
              <View style={styles.timePicker}>
                <Text style={styles.timeLabel}>Start</Text>
                <TouchableOpacity
                  style={styles.timeInput}
                  onPress={() =>
                    setShowStartTimeDropdown(!showStartTimeDropdown)
                  }>
                  <Text style={styles.timeValue}>{quietHours.startTime}</Text>
                  <Ionicons name="chevron-down" size={16} color="#6B7280" />
                </TouchableOpacity>

                {showStartTimeDropdown && (
                  <View style={styles.dropdownOptions}>
                    <ScrollView
                      showsVerticalScrollIndicator={false}
                      nestedScrollEnabled={true}>
                      {timeOptions.map((time, index) => (
                        <TouchableOpacity
                          key={index}
                          style={[
                            styles.dropdownOption,
                            quietHours.startTime === time &&
                              styles.selectedOption,
                          ]}
                          onPress={() => handleStartTimeSelect(time)}>
                          <Text
                            style={[
                              styles.dropdownOptionText,
                              quietHours.startTime === time &&
                                styles.selectedOptionText,
                            ]}>
                            {time}
                          </Text>
                          {quietHours.startTime === time && (
                            <Ionicons
                              name="checkmark"
                              size={16}
                              color="#10B981"
                            />
                          )}
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>

              <View style={styles.timePicker}>
                <Text style={styles.timeLabel}>End</Text>
                <TouchableOpacity
                  style={styles.timeInput}
                  onPress={() => setShowEndTimeDropdown(!showEndTimeDropdown)}>
                  <Text style={styles.timeValue}>{quietHours.endTime}</Text>
                  <Ionicons name="chevron-down" size={16} color="#6B7280" />
                </TouchableOpacity>

                {showEndTimeDropdown && (
                  <View style={styles.dropdownOptions}>
                    <ScrollView
                      showsVerticalScrollIndicator={false}
                      nestedScrollEnabled={true}>
                      {timeOptions.map((time, index) => (
                        <TouchableOpacity
                          key={index}
                          style={[
                            styles.dropdownOption,
                            quietHours.endTime === time &&
                              styles.selectedOption,
                          ]}
                          onPress={() => handleEndTimeSelect(time)}>
                          <Text
                            style={[
                              styles.dropdownOptionText,
                              quietHours.endTime === time &&
                                styles.selectedOptionText,
                            ]}>
                            {time}
                          </Text>
                          {quietHours.endTime === time && (
                            <Ionicons
                              name="checkmark"
                              size={16}
                              color="#10B981"
                            />
                          )}
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.weekendSection}>
              <Text style={styles.weekendLabel}>Weekends</Text>
              <View style={styles.muteRow}>
                <Text style={styles.muteLabel}>Mute :</Text>
                <View style={styles.weekendCheckboxes}>
                  <View style={styles.checkboxItem}>
                    <TouchableOpacity
                      style={[
                        styles.checkbox,
                        quietHours.weekends.saturday && styles.checkboxSelected,
                      ]}
                      onPress={() => toggleWeekend('saturday')}>
                      {quietHours.weekends.saturday && (
                        <Ionicons name="checkmark" size={16} color="#FFF" />
                      )}
                    </TouchableOpacity>
                    <Text style={styles.checkboxLabel}>Saturday</Text>
                  </View>

                  <View style={styles.checkboxItem}>
                    <TouchableOpacity
                      style={[
                        styles.checkbox,
                        quietHours.weekends.sunday && styles.checkboxSelected,
                      ]}
                      onPress={() => toggleWeekend('sunday')}>
                      {quietHours.weekends.sunday && (
                        <Ionicons name="checkmark" size={16} color="#FFF" />
                      )}
                    </TouchableOpacity>
                    <Text style={styles.checkboxLabel}>Sunday</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Action Buttons */}
        <CustomBottomButtons
          onSave={handleSave}
          onCancel={handleCancel}
          saveState={saveStatus}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FA',
  },
  scrollView: {
    flex: 1,
    padding: 12,
  },
  scrollContent: {
    paddingBottom: 12,
  },

  // Section styles
  section: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111111',
    marginBottom: 12,
  },

  // Common text styles
  channelLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
  },
  creditValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },

  // Common item styles
  channelItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  creditSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  // Custom Switch styles
  switch: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    padding: 2,
    justifyContent: 'center',
  },
  switchActive: {
    backgroundColor: '#10B981',
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.white,
    transform: [{translateX: 0}],
  },
  switchThumbActive: {
    transform: [{translateX: 20}],
  },

  // Button styles
  buyCreditButton: {
    backgroundColor: '#07624C',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buyCreditText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '500',
  },

  // Separator
  separator: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 8,
    marginTop: 18,
  },

  // Quiet hours styles
  quietHoursItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  quietHoursLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
  },

  // Time section styles
  timeSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  timePicker: {
    flex: 1,
  },
  timeLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 8,
  },
  timeInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  timeValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },

  // Dropdown styles
  dropdownOptions: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 8,
    maxHeight: 160,
  },
  dropdownOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '400',
  },
  selectedOption: {
    backgroundColor: '#fff',
  },
  selectedOptionText: {
    color: '#10B981',
    fontWeight: '500',
  },

  // Weekend section styles
  weekendSection: {
    marginBottom: 12,
  },
  weekendLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 8,
  },
  weekendCheckboxes: {
    flexDirection: 'row',
    gap: 12,
  },
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  muteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  muteLabel: {
    fontSize: 12,
    color: '#667085',
    fontWeight: '400',
  },

  // Checkbox styles
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  checkboxSelected: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkboxLabel: {
    fontSize: 12,
    color: '#667085',
    fontWeight: '400',
  },
});

export default ChannelsQuietHours;
