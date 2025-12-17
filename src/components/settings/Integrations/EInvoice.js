import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../utils/Colors';
import Header from '../../common/Header';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import CustomBottomButtons from '../../common/CustomBottomButtons';
import EInvoiceConnectionStatus from './Components/EInvoiceConnectionStatus';

const EInvoice = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    gspProvider: 'Clear Tax',
    irpClientId: 'ewb_usr',
    irpClientSecret: '',
    irpUsername: 'maaruji_irn',
    irpPassword: '',
    gstin: '08AAFCM1234G1Z5',
    companyName: 'Maaruji Technologies Private Limited',
  });
  const [saveState, setSaveState] = useState('save');
  const [showIrpDropdown, setShowIrpDropdown] = useState(false);
  const [isAccountConnected, setIsAccountConnected] = useState(false);
  const [validationError, setValidationError] = useState('');
  const scrollViewRef = React.useRef(null);
  const errorRef = React.useRef(null);
  const errorYPosition = React.useRef(0);

  // Add loading state to prevent flashing
  const [isLoading, setIsLoading] = useState(true);

  // Load connection status when component mounts
  useEffect(() => {
    loadConnectionStatus();
  }, []);

  // Load connection status every time screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadConnectionStatus();
    }, []),
  );

  const loadConnectionStatus = async () => {
    try {
      setIsLoading(true); // Start loading
      const status = await AsyncStorage.getItem('eInvoiceConnectionStatus');
      console.log('Loading E-Invoice status:', status);

      if (status === 'connected') {
        setIsAccountConnected(true);
      } else {
        setIsAccountConnected(false);
      }
    } catch (error) {
      console.log('Error loading connection status:', error);
      setIsAccountConnected(false); // Default to false on error
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  const saveConnectionStatus = async status => {
    try {
      await AsyncStorage.setItem('eInvoiceConnectionStatus', status);
    } catch (error) {
      console.log('Error saving connection status:', error);
    }
  };

  const gspProviders = [
    'Clear Tax',
    'Tally Solutions',
    'Master Data Management',
    'GSTN',
    'Other',
  ];

  const handleVerify = async () => {
    const missingFields = [];
    
    if (!formData.irpClientId || formData.irpClientId.trim() === '') {
      missingFields.push('IRP Client ID');
    }
    if (!formData.irpClientSecret || formData.irpClientSecret.trim() === '') {
      missingFields.push('IRP Client Secret');
    }
    if (!formData.irpUsername || formData.irpUsername.trim() === '') {
      missingFields.push('User Name (IRP)');
    }
    if (!formData.irpPassword || formData.irpPassword.trim() === '') {
      missingFields.push('Password (IRP)');
    }

    if (missingFields.length > 0) {
      const errorMessage = `Please fill the following details: ${missingFields.join(', ')}`;
      setValidationError(errorMessage);
      // Scroll to error message after a short delay
      setTimeout(() => {
        if (scrollViewRef.current && errorYPosition.current > 0) {
          scrollViewRef.current.scrollTo({
            y: errorYPosition.current - 50,
            animated: true,
          });
        }
      }, 300);
      return;
    }

    setValidationError('');
    setSaveState('saving');

    // Simulate API verification
    setTimeout(() => {
      setSaveState('saved');

      setTimeout(() => {
        setIsAccountConnected(true);
        saveConnectionStatus('connected');
        setSaveState('save');
      }, 3000);
    }, 2000);
  };

  const handleCancel = () => {
    setFormData({
      gspProvider: 'Clear Tax',
      irpClientId: 'ewb_usr',
      irpClientSecret: '',
      irpUsername: 'maaruji_irn',
      irpPassword: '',
      gstin: '08AAFCM1234G1Z5',
      companyName: 'Maaruji Technologies Private Limited',
    });
    setSaveState('save');
  };

  const selectGspProvider = provider => {
    setFormData({...formData, gspProvider: provider});
    setShowIrpDropdown(false);
  };

  const handleUnpairIntegration = async () => {
    setIsAccountConnected(false);
    await saveConnectionStatus('disconnected'); // Added await
    setFormData({
      gspProvider: 'Clear Tax',
      irpClientId: 'ewb_usr',
      irpClientSecret: '',
      irpUsername: 'maaruji_irn',
      irpPassword: '',
      gstin: '08AAFCM1234G1Z5',
      companyName: 'Maaruji Technologies Private Limited',
    });
  };

  const handleSyncMissedIRNs = () => {
    console.log('Syncing missed IRNs...');
  };

  // Show loading spinner while checking connection status
  if (isLoading) {
    return (
      <View style={styles.container}>
        <Header title="E-Invoice" leftIcon="chevron-left" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  return (
    <>
      <View style={styles.container}>
        <Header title="E-Invoice" leftIcon="chevron-left" />

        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}>
          {/* Form Section - Hidden when account is connected */}
          {!isAccountConnected && (
            <View style={styles.formContainer}>
              <Text style={styles.sectionTitle}>Connect Account</Text>

              {/* GSP Provider Dropdown */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>GSP Provider*</Text>
                <TouchableOpacity
                  style={styles.dropdownInput}
                  onPress={() => setShowIrpDropdown(!showIrpDropdown)}>
                  <Text style={styles.dropdownText}>
                    {formData.gspProvider}
                  </Text>
                  <Ionicons
                    name={showIrpDropdown ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#667085"
                  />
                </TouchableOpacity>

                {showIrpDropdown && (
                  <View style={styles.dropdownOptions}>
                    {gspProviders.map((provider, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.dropdownOption,
                          formData.gspProvider === provider &&
                            styles.selectedOption,
                          index === 0 && styles.firstDropdownOption,
                          index === gspProviders.length - 1 &&
                            styles.lastDropdownOption,
                        ]}
                        onPress={() => selectGspProvider(provider)}>
                        <Text
                          style={[
                            styles.dropdownOptionText,
                            formData.gspProvider === provider &&
                              styles.selectedOptionText,
                          ]}>
                          {provider}
                        </Text>
                        {formData.gspProvider === provider && (
                          <Icon name="check" size={16} color="#10B981" />
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              {/* IRP Client ID */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>IRP Client ID*</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.irpClientId}
                  onChangeText={text => {
                    setFormData({...formData, irpClientId: text});
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter IRP Client ID"
                  placeholderTextColor="#8F939E"
                />
              </View>

              {/* IRP Client Secret */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>IRP Client Secret*</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.irpClientSecret}
                  onChangeText={text => {
                    setFormData({...formData, irpClientSecret: text});
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter IRP Client Secret"
                  placeholderTextColor="#8F939E"
                  secureTextEntry
                />
              </View>

              {/* User Name (IRP) */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>User Name (IRP)*</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.irpUsername}
                  onChangeText={text => {
                    setFormData({...formData, irpUsername: text});
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter User Name (IRP)"
                  placeholderTextColor="#8F939E"
                />
              </View>

              {/* Password (IRP) */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password (IRP)*</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.irpPassword}
                  onChangeText={text => {
                    setFormData({...formData, irpPassword: text});
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter Password"
                  placeholderTextColor="#8F939E"
                  secureTextEntry
                />
              </View>

              {/* GSTIN */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>GSTIN</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.gstin}
                  onChangeText={text => setFormData({...formData, gstin: text})}
                  placeholder="Enter GSTIN"
                  placeholderTextColor="#8F939E"
                />
              </View>

              {/* Company Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Company Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.companyName}
                  onChangeText={text =>
                    setFormData({...formData, companyName: text})
                  }
                  placeholder="Enter Company Name"
                  placeholderTextColor="#8F939E"
                />
              </View>

              {/* Validation Error Message */}
              {validationError ? (
                <View 
                  ref={errorRef}
                  onLayout={(event) => {
                    const {y} = event.nativeEvent.layout;
                    errorYPosition.current = y;
                  }}
                  style={styles.errorContainer}>
                  <Text style={styles.errorText}>{validationError}</Text>
                </View>
              ) : null}
            </View>
          )}

          {/* Connected Account Status - Shown when account is connected */}
          {isAccountConnected && (
            <EInvoiceConnectionStatus
              onUnpairIntegration={handleUnpairIntegration}
            />
          )}
        </ScrollView>
      </View>

      {/* Only show buttons when form is visible (not connected) */}
      {!isAccountConnected && (
        <CustomBottomButtons
          onSave={handleVerify}
          onCancel={handleCancel}
          saveState={saveState}
          saveButtonText="Verify"
          cancelButtonText="Cancel"
          saveButtonColor="#108f6f"
          cancelButtonColor="#F7F9FC"
          cancelTextColor="#374151"
          savingText="Verification..."
          savedText="Verified"
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  scrollView: {
    flex: 1,
  },
  formContainer: {
    backgroundColor: Colors.white,
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  dropdownInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 14,
    color: '#111827',
  },
  dropdownOptions: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginTop: 4,
    maxHeight: 250,
    overflow: 'hidden',
  },
  dropdownOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  firstDropdownOption: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  lastDropdownOption: {
    borderBottomWidth: 0,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  selectedOption: {
    backgroundColor: '#fff',
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#374151',
  },
  selectedOptionText: {
    color: '#10B981',
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
  errorContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
});

export default EInvoice;
