import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../../utils/Colors';
import Header from '../../common/Header';
import CustomBottomButtons from '../../common/CustomBottomButtons';

const LowStockExpiryAlerts = () => {
  const navigation = useNavigation();
  const [saveStatus, setSaveStatus] = useState('save'); // 'save', 'saving', 'saved'
  const [showAlertDropdown, setShowAlertDropdown] = useState(false);
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const [lowStock, setLowStock] = useState({
    category: 'groupWise',
    reorderPoint: 3,
    includeNegativeStock: true,
  });
  const [expiry, setExpiry] = useState({
    alertBefore: '30 Days',
    onlyTrackedBatches: true,
    groupByWarehouse: true,
  });

  const alertOptions = ['7 Days', '15 Days', '30 Days', '45 Days', '60 Days'];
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

  const handleAlertSelect = option => {
    setExpiry(prev => ({...prev, alertBefore: option}));
    setShowAlertDropdown(false);
  };

  const handleTimeSelect = time => {
    setDelivery(prev => ({...prev, time: time}));
    setShowTimeDropdown(false);
  };
  const [delivery, setDelivery] = useState({
    channels: {
      push: true,
      email: true,
      whatsapp: false,
      sms: false,
    },
    frequency: 'immediate',
    time: '17:00',
    dailySendTime: true,
  });

  const toggleChannel = channel => {
    setDelivery(prev => ({
      ...prev,
      channels: {
        ...prev.channels,
        [channel]: !prev.channels[channel],
      },
    }));
  };

  const updateReorderPoint = increment => {
    const newValue = lowStock.reorderPoint + increment;
    if (newValue >= 0) {
      setLowStock(prev => ({...prev, reorderPoint: newValue}));
    }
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

  return (
    <>
      <Header
        title="Low Stock & Expiry Alerts"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Single Section with All Content */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Low Stock</Text>

            <View style={styles.radioSection}>
              <Text style={styles.radioLabel}>Category</Text>
              <View style={styles.radioButtons}>
                <View style={styles.checkboxItem}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      lowStock.category === 'groupWise' &&
                        styles.checkboxSelected,
                    ]}
                    onPress={() =>
                      setLowStock(prev => ({...prev, category: 'groupWise'}))
                    }>
                    {lowStock.category === 'groupWise' && (
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.checkboxLabel}>Group wise</Text>
                </View>

                <View style={styles.checkboxItem}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      lowStock.category === 'itemWise' &&
                        styles.checkboxSelected,
                    ]}
                    onPress={() =>
                      setLowStock(prev => ({...prev, category: 'itemWise'}))
                    }>
                    {lowStock.category === 'itemWise' && (
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.checkboxLabel}>Item wise</Text>
                </View>
              </View>
            </View>

            <View style={styles.searchSection}>
              <View style={styles.searchInput}>
                <Ionicons name="search" size={20} color="#6B7280" />
                <TextInput
                  style={styles.searchText}
                  placeholder="Select Item"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            <View style={styles.reorderSection}>
              <Text style={styles.reorderLabel}>Reorder point</Text>
              <View style={styles.reorderRow}>
                <View style={styles.numberInput}>
                  <TouchableOpacity
                    style={styles.numberButton}
                    onPress={() => updateReorderPoint(-1)}>
                    <Ionicons name="remove" size={20} color="#6B7280" />
                  </TouchableOpacity>
                  <Text style={styles.numberValue}>
                    {lowStock.reorderPoint}
                  </Text>
                  <TouchableOpacity
                    style={styles.numberButton}
                    onPress={() => updateReorderPoint(1)}>
                    <Ionicons name="add" size={20} color="#6B7280" />
                  </TouchableOpacity>
                </View>

                <View style={[styles.checkboxItem, {marginBottom: 0}]}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      lowStock.includeNegativeStock && styles.checkboxSelected,
                    ]}
                    onPress={() =>
                      setLowStock(prev => ({
                        ...prev,
                        includeNegativeStock: !prev.includeNegativeStock,
                      }))
                    }>
                    {lowStock.includeNegativeStock && (
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.checkboxLabel}>
                    Include Negative Stock
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.separator} />

            <Text style={styles.sectionTitle}>Expiry</Text>

            <View style={styles.dropdownSection}>
              <Text style={styles.dropdownLabel}>Alert before</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setShowAlertDropdown(!showAlertDropdown)}>
                <Text style={styles.dropdownValue}>{expiry.alertBefore}</Text>
                <Ionicons
                  name={showAlertDropdown ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#6B7280"
                />
              </TouchableOpacity>

              {showAlertDropdown && (
                <View style={styles.dropdownOptions}>
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    nestedScrollEnabled={true}>
                    {alertOptions.map((option, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.dropdownOption,
                          expiry.alertBefore === option &&
                            styles.selectedOption,
                        ]}
                        onPress={() => handleAlertSelect(option)}>
                        <Text
                          style={[
                            styles.dropdownOptionText,
                            expiry.alertBefore === option &&
                              styles.selectedOptionText,
                          ]}>
                          {option}
                        </Text>
                        {expiry.alertBefore === option && (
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
            <View style={{flexDirection: 'row', gap: 10}}>
              <View style={styles.checkboxItem}>
                <TouchableOpacity
                  style={[
                    styles.checkbox,
                    expiry.onlyTrackedBatches && styles.checkboxSelected,
                  ]}
                  onPress={() =>
                    setExpiry(prev => ({
                      ...prev,
                      onlyTrackedBatches: !prev.onlyTrackedBatches,
                    }))
                  }>
                  {expiry.onlyTrackedBatches && (
                    <Ionicons name="checkmark" size={16} color="#FFF" />
                  )}
                </TouchableOpacity>
                <Text style={styles.checkboxLabel}>
                  Only for tracked batches
                </Text>
              </View>

              <View style={styles.checkboxItem}>
                <TouchableOpacity
                  style={[
                    styles.checkbox,
                    expiry.groupByWarehouse && styles.checkboxSelected,
                  ]}
                  onPress={() =>
                    setExpiry(prev => ({
                      ...prev,
                      groupByWarehouse: !prev.groupByWarehouse,
                    }))
                  }>
                  {expiry.groupByWarehouse && (
                    <Ionicons name="checkmark" size={16} color="#FFF" />
                  )}
                </TouchableOpacity>
                <Text style={styles.checkboxLabel}>Group by warehouse</Text>
              </View>
            </View>

            <View style={styles.separator} />

            <Text style={styles.sectionTitle}>Delivery & Schedule</Text>

            <View style={styles.channelsSection}>
              <Text style={styles.channelsLabel}>Channel</Text>
              <View style={styles.channelToggles}>
                <View style={styles.channelToggle}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      delivery.channels.push && styles.checkboxSelected,
                    ]}
                    onPress={() => toggleChannel('push')}>
                    {delivery.channels.push && (
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.channelText}>Push</Text>
                </View>

                <View style={styles.channelToggle}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      delivery.channels.email && styles.checkboxSelected,
                    ]}
                    onPress={() => toggleChannel('email')}>
                    {delivery.channels.email && (
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.channelText}>Email</Text>
                </View>

                <View style={styles.channelToggle}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      delivery.channels.whatsapp && styles.checkboxSelected,
                    ]}
                    onPress={() => toggleChannel('whatsapp')}>
                    {delivery.channels.whatsapp && (
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.channelText}>WhatsApp</Text>
                </View>

                <View style={styles.channelToggle}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      delivery.channels.sms && styles.checkboxSelected,
                    ]}
                    onPress={() => toggleChannel('sms')}>
                    {delivery.channels.sms && (
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.channelText}>SMS</Text>
                </View>
              </View>
            </View>

            <View style={styles.frequencySection}>
              <Text style={styles.frequencyLabel}>Frequency</Text>
              <View style={styles.radioButtons}>
                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() =>
                    setDelivery(prev => ({...prev, frequency: 'immediate'}))
                  }>
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor:
                          delivery.frequency === 'immediate'
                            ? '#10B981'
                            : Colors.border,
                      },
                    ]}>
                    {delivery.frequency === 'immediate' && (
                      <View style={styles.radioSelected} />
                    )}
                  </View>
                  <Text style={styles.radioText}>Immediate</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() =>
                    setDelivery(prev => ({...prev, frequency: 'daily'}))
                  }>
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor:
                          delivery.frequency === 'daily'
                            ? '#10B981'
                            : Colors.border,
                      },
                    ]}>
                    {delivery.frequency === 'daily' && (
                      <View style={styles.radioSelected} />
                    )}
                  </View>
                  <Text style={styles.radioText}>Daily</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() =>
                    setDelivery(prev => ({...prev, frequency: 'weekly'}))
                  }>
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor:
                          delivery.frequency === 'weekly'
                            ? '#10B981'
                            : Colors.border,
                      },
                    ]}>
                    {delivery.frequency === 'weekly' && (
                      <View style={styles.radioSelected} />
                    )}
                  </View>
                  <Text style={styles.radioText}>Weekly</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.timeSection}>
              <Text style={styles.timeLabel}>Time</Text>
              <View style={styles.timeRow}>
                <View style={styles.timePicker}>
                  <TouchableOpacity
                    style={styles.timeInput}
                    onPress={() => setShowTimeDropdown(!showTimeDropdown)}>
                    <Text style={styles.timeValue}>{delivery.time}</Text>
                    <Ionicons name="chevron-down" size={16} color="#6B7280" />
                  </TouchableOpacity>

                  {showTimeDropdown && (
                    <View style={styles.dropdownOptions}>
                      <ScrollView
                        showsVerticalScrollIndicator={false}
                        nestedScrollEnabled={true}>
                        {timeOptions.map((time, index) => (
                          <TouchableOpacity
                            key={index}
                            style={[
                              styles.dropdownOption,
                              delivery.time === time && styles.selectedOption,
                            ]}
                            onPress={() => handleTimeSelect(time)}>
                            <Text
                              style={[
                                styles.dropdownOptionText,
                                delivery.time === time &&
                                  styles.selectedOptionText,
                              ]}>
                              {time}
                            </Text>
                            {delivery.time === time && (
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

                <View style={[styles.checkboxItem, {marginTop: 10}]}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      delivery.dailySendTime && styles.checkboxSelected,
                    ]}
                    onPress={() =>
                      setDelivery(prev => ({
                        ...prev,
                        dailySendTime: !prev.dailySendTime,
                      }))
                    }>
                    {delivery.dailySendTime && (
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.checkboxLabel}>Daily send-time</Text>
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

  // Radio section styles
  radioSection: {
    marginBottom: 12,
  },
  radioLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 12,
  },
  radioButtons: {
    flexDirection: 'row',
    gap: 20,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
  },
  radioText: {
    fontSize: 14,
    color: '#667085',
    fontWeight: '400',
  },

  // Search section styles
  searchSection: {
    marginBottom: 12,
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#111827',
  },

  // Reorder section styles
  reorderSection: {
    marginBottom: 12,
  },
  reorderLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 12,
  },
  reorderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  numberInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 45,
    paddingHorizontal: 12,
    flex: 1,
  },
  numberButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberValue: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
    marginHorizontal: 8,
  },

  // Checkbox styles
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkboxLabel: {
    fontSize: 12,
    color: '#667085',
    fontWeight: '400',
    marginLeft: 8,
  },

  // Dropdown styles
  dropdownSection: {
    marginBottom: 12,
    position: 'relative',
  },
  dropdownLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 12,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dropdownValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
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

  // Channel styles
  channelsSection: {
    marginBottom: 12,
  },
  channelsLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 12,
  },
  channelToggles: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  channelToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  channelText: {
    fontSize: 14,
    color: '#667085',
    fontWeight: '400',
  },

  // Frequency section styles
  frequencySection: {
    marginBottom: 12,
  },
  frequencyLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 12,
  },

  // Time section styles
  timeSection: {
    marginBottom: 16,
  },
  timeLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 12,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  timePicker: {
    flex: 1,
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

  // Separator styles
  separator: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 12,
    borderRadius: 1,
  },
});

export default LowStockExpiryAlerts;
