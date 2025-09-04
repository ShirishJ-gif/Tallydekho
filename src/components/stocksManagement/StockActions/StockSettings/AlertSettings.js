import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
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

  const channelOptions = [
    {key: 'InApp', label: 'In-App'},
    {key: 'Email', label: 'Email'},
    {key: 'Whatsapp', label: 'WhatsApp'},
  ];

  const toggleExpanded = () => setIsExpanded(!isExpanded);

  const toggleCheckbox = checkboxKey => {
    setCheckboxSelections(prev => ({
      ...prev,
      [checkboxKey]: !prev[checkboxKey],
    }));

    const channelName = checkboxKey.includes('InApp')
      ? 'In-App'
      : checkboxKey.includes('Email')
      ? 'Email'
      : 'WhatsApp';

    const updateChannels = (setChannels, currentChannels) => {
      setChannels(prev =>
        prev.includes(channelName)
          ? prev.filter(channel => channel !== channelName)
          : [...prev, channelName],
      );
    };

    if (checkboxKey.startsWith('expiry')) {
      updateChannels(setExpiryChannels, expiryChannels);
    } else if (checkboxKey.startsWith('lowStock')) {
      updateChannels(setLowStockChannels, lowStockChannels);
    } else if (checkboxKey.startsWith('negativeStock')) {
      updateChannels(setNegativeStockChannels, negativeStockChannels);
    }
  };

  const removeChannel = (channelToRemove, channelType) => {
    const updateChannels = (setChannels, currentChannels) => {
      setChannels(
        currentChannels.filter(channel => channel !== channelToRemove),
      );
    };

    const getCheckboxKey = (channelType, channelName) => {
      const prefix =
        channelType === 'expiry'
          ? 'expiry'
          : channelType === 'lowStock'
          ? 'lowStock'
          : 'negativeStock';
      const suffix =
        channelName === 'In-App'
          ? 'InApp'
          : channelName === 'Email'
          ? 'Email'
          : 'Whatsapp';
      return `${prefix}${suffix}`;
    };

    switch (channelType) {
      case 'expiry':
        updateChannels(setExpiryChannels, expiryChannels);
        break;
      case 'lowStock':
        updateChannels(setLowStockChannels, lowStockChannels);
        break;
      case 'negativeStock':
        updateChannels(setNegativeStockChannels, negativeStockChannels);
        break;
    }

    const checkboxKey = getCheckboxKey(channelType, channelToRemove);
    setCheckboxSelections(prev => ({...prev, [checkboxKey]: false}));
  };

  // Sync channels with checkbox selections for all sections
  useEffect(() => {
    const syncChannels = (prefix, setChannels) => {
      const newChannels = [];
      if (checkboxSelections[`${prefix}InApp`]) newChannels.push('In-App');
      if (checkboxSelections[`${prefix}Email`]) newChannels.push('Email');
      if (checkboxSelections[`${prefix}Whatsapp`]) newChannels.push('WhatsApp');
      setChannels(newChannels);
    };

    syncChannels('expiry', setExpiryChannels);
    syncChannels('lowStock', setLowStockChannels);
    syncChannels('negativeStock', setNegativeStockChannels);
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

  const renderCheckbox = (checkboxKey, label) => (
    <TouchableOpacity
      style={styles.dropdownOption}
      onPress={() => toggleCheckbox(checkboxKey)}>
      <View style={styles.checkboxRow}>
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: checkboxSelections[checkboxKey]
                ? '#16C47F'
                : Colors.white,
              borderColor: checkboxSelections[checkboxKey]
                ? '#16C47F'
                : '#E0E0E0',
            },
          ]}>
          {checkboxSelections[checkboxKey] && (
            <Feather name="check" size={16} color="#FFFFFF" />
          )}
        </View>
        <Text style={styles.dropdownOptionText}>{label}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderDropdown = (isOpen, prefix) => {
    if (!isOpen) return null;

    return (
      <View style={styles.dropdownOptions}>
        {channelOptions.map(option => (
          <View key={`${prefix}-${option.key}`}>
            {renderCheckbox(`${prefix}${option.key}`, option.label)}
          </View>
        ))}
      </View>
    );
  };

  const renderAlertSection = (
    title,
    channels,
    channelType,
    isDropdownOpen,
    setIsDropdownOpen,
    prefix,
    showInput = false,
  ) => (
    <View style={styles.alertSection}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {showInput && (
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
      )}

      <View style={styles.chipBox}>
        <View style={styles.chipBoxHeader}>
          <View style={styles.chipContainer}>
            {renderChannelChips(channels, channelType)}
          </View>
          <TouchableOpacity
            style={styles.chevronButton}
            onPress={() => setIsDropdownOpen(!isDropdownOpen)}>
            <Feather
              name={isDropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#8F939E"
            />
          </TouchableOpacity>
        </View>
      </View>

      {renderDropdown(isDropdownOpen, prefix)}
    </View>
  );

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
          {renderAlertSection(
            'Expiry',
            expiryChannels,
            'expiry',
            isExpiryDropdownOpen,
            setIsExpiryDropdownOpen,
            'expiry',
            true,
          )}

          {renderAlertSection(
            'Low Stock',
            lowStockChannels,
            'lowStock',
            isLowStockDropdownOpen,
            setIsLowStockDropdownOpen,
            'lowStock',
          )}

          {renderAlertSection(
            'Negative Stock',
            negativeStockChannels,
            'negativeStock',
            isNegativeStockDropdownOpen,
            setIsNegativeStockDropdownOpen,
            'negativeStock',
          )}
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
    marginBottom: 12,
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
    padding: 12,
    gap: 20,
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

  dropdownOptions: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    maxHeight: 250,
    overflow: 'hidden',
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

  chipBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },
  chipBoxHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  chevronButton: {
    padding: 4,
    marginLeft: 8,
  },
});

export default AlertSettings;
