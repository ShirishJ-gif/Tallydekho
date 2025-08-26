import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const AlertSettings = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expiryDays, setExpiryDays] = useState('30');
  const [expiryChannels, setExpiryChannels] = useState([
    'In-App',
    'Email',
    'WhatsApp',
  ]);
  const [isExpiryDropdownOpen, setIsExpiryDropdownOpen] = useState(false);

  const [lowStockChannels, setLowStockChannels] = useState(['In-App', 'Email']);
  const [isLowStockDropdownOpen, setIsLowStockDropdownOpen] = useState(false);

  const [negativeStockChannels, setNegativeStockChannels] = useState([
    'In-App',
    'Email',
    'WhatsApp',
  ]);
  const [isNegativeStockDropdownOpen, setIsNegativeStockDropdownOpen] =
    useState(false);

  // Checkbox states for all sections
  const [checkboxSelections, setCheckboxSelections] = useState({
    // Expiry section
    expiryInApp: true,
    expiryEmail: true,
    expiryWhatsapp: true,
    // Low Stock section
    lowStockInApp: true,
    lowStockEmail: true,
    lowStockWhatsapp: false,
    // Negative Stock section
    negativeStockInApp: true,
    negativeStockEmail: true,
    negativeStockWhatsapp: true,
  });

  const availableChannels = [
    'In-App',
    'Email',
    'SMS',
    'Push Notification',
    'WhatsApp',
  ];

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleCheckbox = checkboxKey => {
    setCheckboxSelections(prev => ({
      ...prev,
      [checkboxKey]: !prev[checkboxKey],
    }));

    // Update channels based on checkbox selection
    let channelName, channelType;

    if (checkboxKey.startsWith('expiry')) {
      channelType = 'expiry';
      channelName =
        checkboxKey === 'expiryInApp'
          ? 'In-App'
          : checkboxKey === 'expiryEmail'
          ? 'Email'
          : 'WhatsApp';
      setExpiryChannels(prev => {
        if (prev.includes(channelName)) {
          return prev.filter(channel => channel !== channelName);
        } else {
          return [...prev, channelName];
        }
      });
    } else if (checkboxKey.startsWith('lowStock')) {
      channelType = 'lowStock';
      channelName =
        checkboxKey === 'lowStockInApp'
          ? 'In-App'
          : checkboxKey === 'lowStockEmail'
          ? 'Email'
          : 'WhatsApp';
      setLowStockChannels(prev => {
        if (prev.includes(channelName)) {
          return prev.filter(channel => channel !== channelName);
        } else {
          return [...prev, channelName];
        }
      });
    } else if (checkboxKey.startsWith('negativeStock')) {
      channelType = 'negativeStock';
      channelName =
        checkboxKey === 'negativeStockInApp'
          ? 'In-App'
          : checkboxKey === 'negativeStockEmail'
          ? 'Email'
          : 'WhatsApp';
      setNegativeStockChannels(prev => {
        if (prev.includes(channelName)) {
          return prev.filter(channel => channel !== channelName);
        } else {
          return [...prev, channelName];
        }
      });
    }
  };

  const removeChannel = (channelToRemove, channelType) => {
    switch (channelType) {
      case 'expiry':
        setExpiryChannels(
          expiryChannels.filter(channel => channel !== channelToRemove),
        );
        // Update checkbox state
        if (channelToRemove === 'In-App') {
          setCheckboxSelections(prev => ({...prev, expiryInApp: false}));
        } else if (channelToRemove === 'Email') {
          setCheckboxSelections(prev => ({...prev, expiryEmail: false}));
        } else if (channelToRemove === 'WhatsApp') {
          setCheckboxSelections(prev => ({...prev, expiryWhatsapp: false}));
        }
        break;
      case 'lowStock':
        setLowStockChannels(
          lowStockChannels.filter(channel => channel !== channelToRemove),
        );
        // Update checkbox state
        if (channelToRemove === 'In-App') {
          setCheckboxSelections(prev => ({...prev, lowStockInApp: false}));
        } else if (channelToRemove === 'Email') {
          setCheckboxSelections(prev => ({...prev, lowStockEmail: false}));
        } else if (channelToRemove === 'WhatsApp') {
          setCheckboxSelections(prev => ({...prev, lowStockWhatsapp: false}));
        }
        break;
      case 'negativeStock':
        setNegativeStockChannels(
          negativeStockChannels.filter(channel => channel !== channelToRemove),
        );
        // Update checkbox state
        if (channelToRemove === 'In-App') {
          setCheckboxSelections(prev => ({...prev, negativeStockInApp: false}));
        } else if (channelToRemove === 'Email') {
          setCheckboxSelections(prev => ({...prev, negativeStockEmail: false}));
        } else if (channelToRemove === 'WhatsApp') {
          setCheckboxSelections(prev => ({
            ...prev,
            negativeStockWhatsapp: false,
          }));
        }
        break;
    }
  };

  // Sync channels with checkbox selections for all sections
  useEffect(() => {
    // Sync expiry channels
    const newExpiryChannels = [];
    if (checkboxSelections.expiryInApp) newExpiryChannels.push('In-App');
    if (checkboxSelections.expiryEmail) newExpiryChannels.push('Email');
    if (checkboxSelections.expiryWhatsapp) newExpiryChannels.push('WhatsApp');
    setExpiryChannels(newExpiryChannels);

    // Sync low stock channels
    const newLowStockChannels = [];
    if (checkboxSelections.lowStockInApp) newLowStockChannels.push('In-App');
    if (checkboxSelections.lowStockEmail) newLowStockChannels.push('Email');
    if (checkboxSelections.lowStockWhatsapp)
      newLowStockChannels.push('WhatsApp');
    setLowStockChannels(newLowStockChannels);

    // Sync negative stock channels
    const newNegativeStockChannels = [];
    if (checkboxSelections.negativeStockInApp)
      newNegativeStockChannels.push('In-App');
    if (checkboxSelections.negativeStockEmail)
      newNegativeStockChannels.push('Email');
    if (checkboxSelections.negativeStockWhatsapp)
      newNegativeStockChannels.push('WhatsApp');
    setNegativeStockChannels(newNegativeStockChannels);
  }, [
    checkboxSelections.expiryInApp,
    checkboxSelections.expiryEmail,
    checkboxSelections.expiryWhatsapp,
    checkboxSelections.lowStockInApp,
    checkboxSelections.lowStockEmail,
    checkboxSelections.lowStockWhatsapp,
    checkboxSelections.negativeStockInApp,
    checkboxSelections.negativeStockEmail,
    checkboxSelections.negativeStockWhatsapp,
  ]);

  const renderChannelChips = (channels, channelType) => (
    <View style={styles.chipContainer}>
      {channels.map((channel, index) => (
        <View key={index} style={styles.chip}>
          <Text style={styles.chipText}>{channel}</Text>
          <TouchableOpacity
            style={styles.chipRemove}
            onPress={() => removeChannel(channel, channelType)}>
            <Feather name="x" size={12} color="#1A1A1A" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  const renderChannelDropdown = (isOpen, channelType, currentChannels) => (
    <TouchableOpacity
      style={styles.dropdownButton}
      onPress={() => {
        // This function is no longer needed as channels are managed by checkboxes
        // Keeping it for now, but it will not open any dropdowns
      }}>
      <Text style={styles.dropdownText}>Add Channel</Text>
      <Feather
        name={isOpen ? 'chevron-up' : 'chevron-down'}
        size={16}
        color="#8F939E"
      />
    </TouchableOpacity>
  );

  const renderChannelOptions = (isOpen, channelType, currentChannels) => {
    if (!isOpen) return null;

    return (
      <View style={styles.dropdownOptions}>
        {availableChannels
          .filter(channel => !currentChannels.includes(channel))
          .map((channel, index) => (
            <TouchableOpacity
              key={index}
              style={styles.dropdownOption}
              onPress={() => {
                // This function is no longer needed as channels are managed by checkboxes
                // Keeping it for now, but it will not add any channels
              }}>
              <Text style={styles.dropdownOptionText}>{channel}</Text>
            </TouchableOpacity>
          ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpanded}>
        <View style={styles.headerLeft}>
          <View style={styles.iconContainer}>
            <Feather name="alert-circle" size={20} color="#6F7C97" />
          </View>
          <Text style={styles.headerTitle}>Alert</Text>
        </View>
        <Feather
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#8F939E"
        />
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          {/* Expiry Alerts */}
          <View style={styles.alertSection}>
            <Text style={styles.sectionTitle}>Expiry</Text>
            <View style={styles.inputRow}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Alert before</Text>
                <View style={styles.combinedInput}>
                  <TextInput
                    style={styles.numberInput}
                    value={expiryDays}
                    onChangeText={setExpiryDays}
                    keyboardType="numeric"
                    placeholder="30"
                  />
                  <Text style={styles.unitText}>Days</Text>
                </View>
              </View>
            </View>

            {/* Expiry Channels in bordered box */}
            <View style={styles.chipBox}>
              {renderChannelChips(expiryChannels, 'expiry')}
            </View>

            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setIsExpiryDropdownOpen(!isExpiryDropdownOpen)}>
              <Text style={styles.dropdownText}>Channel Preferences</Text>
              <Feather
                name={isExpiryDropdownOpen ? 'chevron-up' : 'chevron-down'}
                size={16}
                color="#8F939E"
              />
            </TouchableOpacity>

            {isExpiryDropdownOpen && (
              <View style={styles.dropdownOptions}>
                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('expiryInApp')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: checkboxSelections.expiryInApp
                            ? '#16C47F'
                            : Colors.white,
                          borderColor: checkboxSelections.expiryInApp
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.expiryInApp && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>In-App</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('expiryEmail')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: checkboxSelections.expiryEmail
                            ? '#16C47F'
                            : Colors.white,
                          borderColor: checkboxSelections.expiryEmail
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.expiryEmail && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>Email</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('expiryWhatsapp')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: checkboxSelections.expiryWhatsapp
                            ? '#16C47F'
                            : Colors.white,
                          borderColor: checkboxSelections.expiryWhatsapp
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.expiryWhatsapp && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>WhatsApp</Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Low Stock Alerts */}
          <View style={styles.alertSection}>
            <Text style={styles.sectionTitle}>Low Stock</Text>

            {/* Low Stock Channels in bordered box */}
            <View style={styles.chipBox}>
              {renderChannelChips(lowStockChannels, 'lowStock')}
            </View>

            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() =>
                setIsLowStockDropdownOpen(!isLowStockDropdownOpen)
              }>
              <Text style={styles.dropdownText}>Channel Preferences</Text>
              <Feather
                name={isLowStockDropdownOpen ? 'chevron-up' : 'chevron-down'}
                size={16}
                color="#8F939E"
              />
            </TouchableOpacity>

            {isLowStockDropdownOpen && (
              <View style={styles.dropdownOptions}>
                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('lowStockInApp')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: checkboxSelections.lowStockInApp
                            ? '#16C47F'
                            : Colors.white,
                          borderColor: checkboxSelections.lowStockInApp
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.lowStockInApp && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>In-App</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('lowStockEmail')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: checkboxSelections.lowStockEmail
                            ? '#16C47F'
                            : Colors.white,
                          borderColor: checkboxSelections.lowStockEmail
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.lowStockEmail && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>Email</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('lowStockWhatsapp')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: checkboxSelections.lowStockWhatsapp
                            ? '#16C47F'
                            : Colors.white,
                          borderColor: checkboxSelections.lowStockWhatsapp
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.lowStockWhatsapp && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>WhatsApp</Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Negative Stock Alerts */}
          <View style={styles.alertSection}>
            <Text style={styles.sectionTitle}>Negative Stock</Text>

            {/* Negative Stock Channels in bordered box */}
            <View style={styles.chipBox}>
              {renderChannelChips(negativeStockChannels, 'negativeStock')}
            </View>

            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() =>
                setIsNegativeStockDropdownOpen(!isNegativeStockDropdownOpen)
              }>
              <Text style={styles.dropdownText}>Channel Preferences</Text>
              <Feather
                name={
                  isNegativeStockDropdownOpen ? 'chevron-up' : 'chevron-down'
                }
                size={16}
                color="#8F939E"
              />
            </TouchableOpacity>

            {isNegativeStockDropdownOpen && (
              <View style={styles.dropdownOptions}>
                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('negativeStockInApp')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: checkboxSelections.negativeStockInApp
                            ? '#16C47F'
                            : Colors.white,
                          borderColor: checkboxSelections.negativeStockInApp
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.negativeStockInApp && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>In-App</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('negativeStockEmail')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: checkboxSelections.negativeStockEmail
                            ? '#16C47F'
                            : Colors.white,
                          borderColor: checkboxSelections.negativeStockEmail
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.negativeStockEmail && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>Email</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.dropdownOption}
                  onPress={() => toggleCheckbox('negativeStockWhatsapp')}>
                  <View style={styles.checkboxRow}>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor:
                            checkboxSelections.negativeStockWhatsapp
                              ? '#16C47F'
                              : Colors.white,
                          borderColor: checkboxSelections.negativeStockWhatsapp
                            ? '#16C47F'
                            : '#E0E0E0',
                        },
                      ]}>
                      {checkboxSelections.negativeStockWhatsapp && (
                        <Feather name="check" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.dropdownOptionText}>WhatsApp</Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  content: {
    padding: 16,
    gap: 24,
  },
  alertSection: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8F939E',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 16,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8F939E',
    marginBottom: 6,
  },
  combinedInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },
  numberInput: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
    padding: 0,
  },
  unitText: {
    fontSize: 14,
    color: '#8F939E',
    marginLeft: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  chipText: {
    fontSize: 12,
    color: '#1A1A1A',
  },
  chipRemove: {
    padding: 2,
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dropdownText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  dropdownOptions: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    maxHeight: 250,
    overflow: 'hidden',
    marginTop: 4,
  },
  dropdownOption: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#1A1A1A',
    marginLeft: 8,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxText: {
    fontSize: 12,
    color: '#1A1A1A',
  },
  chipBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },
});

export default AlertSettings;
