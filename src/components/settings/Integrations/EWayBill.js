import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Platform,
  Keyboard,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../utils/Colors';
import Header from '../../common/Header';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import CustomBottomButtons from '../../common/CustomBottomButtons';
import EWayBillConnectionStatus from './Components/EWayBillConnectionStatus';
import useKeyboardVisibility from '../../../hooks/useKeyboardVisibility';
import { useInputNavigation } from '../../stocksManagement/StockOverview/TotalStock/Components/inputNavigation';

const EWayBill = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    gspProvider: '',
    apiUsername: '',
    apiPassword: '',
    gspClientId: '',
    gspClientSecret: '',
    gstin: '',
    companyName: '',
  });
  const [saveState, setSaveState] = useState('save');
  const [showGspDropdown, setShowGspDropdown] = useState(false);
  const [isAccountConnected, setIsAccountConnected] = useState(false);
  const [validationError, setValidationError] = useState('');
  const scrollViewRef = useRef(null);
  const errorRef = useRef(null);
  const errorYPosition = useRef(0);

  // Keyboard and scroll management
  const isKeyboardVisible = useKeyboardVisibility();

  // Field names in order (text inputs only)
  const fieldNames = [
    'apiUsername',
    'apiPassword',
    'gspClientId',
    'gspClientSecret',
    'gstin',
    'companyName',
  ];

  // Use common input navigation hook
  const {
    getInputRef,
    getContainerRef,
    handleInputFocus,
    handleContainerLayout,
    clearInputRefs,
    getKeyboardType,
    handleSubmitEditing,
  } = useInputNavigation(fieldNames.length, scrollViewRef);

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
      const status = await AsyncStorage.getItem('eWayBillConnectionStatus');
      console.log('Loading E-Way Bill status:', status);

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
      await AsyncStorage.setItem('eWayBillConnectionStatus', status);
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
    
    if (!formData.apiUsername || formData.apiUsername.trim() === '') {
      missingFields.push('API Username');
    }
    if (!formData.apiPassword || formData.apiPassword.trim() === '') {
      missingFields.push('API Password');
    }
    if (!formData.gspClientId || formData.gspClientId.trim() === '') {
      missingFields.push('GSP Client ID');
    }
    if (!formData.gspClientSecret || formData.gspClientSecret.trim() === '') {
      missingFields.push('GSP Client Secret');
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
      gspProvider: '',
      apiUsername: '',
      apiPassword: '',
      gspClientId: '',
      gspClientSecret: '',
      gstin: '',
      companyName: '',
    });
    setShowGspDropdown(false);
    setValidationError('');
    clearInputRefs();
    setSaveState('save');
  };

  const selectGspProvider = provider => {
    setFormData({...formData, gspProvider: provider});
    setShowGspDropdown(false);
  };

  const handleUnpairIntegration = async () => {
    setIsAccountConnected(false);
    await saveConnectionStatus('disconnected');
    setFormData({
      gspProvider: '',
      apiUsername: '',
      apiPassword: '',
      gspClientId: '',
      gspClientSecret: '',
      gstin: '',
      companyName: '',
    });
    setShowGspDropdown(false);
    clearInputRefs();
  };

  // Show loading spinner while checking connection status
  if (isLoading) {
    return (
      <View style={styles.container}>
        <Header title="E-Way Bill" leftIcon="chevron-left" />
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
        <Header title="E-Way Bill" leftIcon="chevron-left" />

        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          nestedScrollEnabled={true}
          scrollEnabled={!showGspDropdown}
          contentContainerStyle={
            isKeyboardVisible && Platform.OS === 'ios' && {paddingBottom: 200}
          }>
          {/* Form Section - Hidden when account is connected */}
          {!isAccountConnected && (
            <View style={styles.formContainer}>
              <Text style={styles.sectionTitle}>Connect Account</Text>

              {/* GSP Provider Dropdown */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>GSP Provider*</Text>
                <TouchableOpacity
                  style={styles.dropdownInput}
                  onPress={() => setShowGspDropdown(!showGspDropdown)}>
                  <Text
                    style={[
                      styles.dropdownText,
                      !formData.gspProvider && styles.placeholderText,
                    ]}>
                    {formData.gspProvider || 'Select GSP Provider'}
                  </Text>
                  <Ionicons
                    name={showGspDropdown ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#667085"
                  />
                </TouchableOpacity>

                {showGspDropdown && (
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

              {/* API Username */}
              <View 
                style={styles.inputGroup}
                ref={getContainerRef(0)}
                onLayout={e => handleContainerLayout(0, e)}>
                <Text style={styles.label}>API Username*</Text>
                <TextInput
                  ref={getInputRef(0)}
                  style={styles.textInput}
                  value={formData.apiUsername}
                  onChangeText={text => {
                    setFormData({...formData, apiUsername: text});
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter API Username"
                  placeholderTextColor="#8F939E"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => handleSubmitEditing(0, 1, 'next')}
                  onFocus={() => handleInputFocus(0)}
                />
              </View>

              {/* API Password */}
              <View 
                style={styles.inputGroup}
                ref={getContainerRef(1)}
                onLayout={e => handleContainerLayout(1, e)}>
                <Text style={styles.label}>API Password*</Text>
                <TextInput
                  ref={getInputRef(1)}
                  style={styles.textInput}
                  value={formData.apiPassword}
                  onChangeText={text => {
                    setFormData({...formData, apiPassword: text});
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter API Password"
                  placeholderTextColor="#8F939E"
                  secureTextEntry
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => handleSubmitEditing(1, 2, 'next')}
                  onFocus={() => handleInputFocus(1)}
                />
              </View>

              {/* GSP Client ID */}
              <View 
                style={styles.inputGroup}
                ref={getContainerRef(2)}
                onLayout={e => handleContainerLayout(2, e)}>
                <Text style={styles.label}>GSP Client ID*</Text>
                <TextInput
                  ref={getInputRef(2)}
                  style={styles.textInput}
                  value={formData.gspClientId}
                  onChangeText={text => {
                    setFormData({...formData, gspClientId: text});
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter GSP Client ID"
                  placeholderTextColor="#8F939E"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => handleSubmitEditing(2, 3, 'next')}
                  onFocus={() => handleInputFocus(2)}
                />
              </View>

              {/* GSP Client Secret */}
              <View 
                style={styles.inputGroup}
                ref={getContainerRef(3)}
                onLayout={e => handleContainerLayout(3, e)}>
                <Text style={styles.label}>GSP Client Secret*</Text>
                <TextInput
                  ref={getInputRef(3)}
                  style={styles.textInput}
                  value={formData.gspClientSecret}
                  onChangeText={text => {
                    setFormData({...formData, gspClientSecret: text});
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter GSP Client Secret"
                  placeholderTextColor="#8F939E"
                  secureTextEntry
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => handleSubmitEditing(3, 4, 'next')}
                  onFocus={() => handleInputFocus(3)}
                />
              </View>

              {/* GSTIN */}
              <View 
                style={styles.inputGroup}
                ref={getContainerRef(4)}
                onLayout={e => handleContainerLayout(4, e)}>
                <Text style={styles.label}>GSTIN</Text>
                <TextInput
                  ref={getInputRef(4)}
                  style={styles.textInput}
                  value={formData.gstin}
                  onChangeText={text => setFormData({...formData, gstin: text})}
                  placeholder="Enter GSTIN"
                  placeholderTextColor="#8F939E"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => {
                    // Pre-scroll to end when moving to last field
                    if (scrollViewRef?.current) {
                      scrollViewRef.current.scrollToEnd({animated: true});
                    }
                    setTimeout(() => {
                      handleSubmitEditing(4, 5, 'next');
                    }, 100);
                  }}
                  onFocus={() => handleInputFocus(4)}
                />
              </View>

              {/* Company Name */}
              <View 
                style={styles.inputGroup}
                ref={getContainerRef(5)}
                onLayout={e => handleContainerLayout(5, e)}>
                <Text style={styles.label}>Company Name</Text>
                <TextInput
                  ref={getInputRef(5)}
                  style={styles.textInput}
                  value={formData.companyName}
                  onChangeText={text =>
                    setFormData({...formData, companyName: text})
                  }
                  placeholder="Enter Company Name"
                  placeholderTextColor="#8F939E"
                  returnKeyType="done"
                  blurOnSubmit={true}
                  onSubmitEditing={() => handleSubmitEditing(5, null, 'done')}
                  onFocus={() => {
                    // For last field, scroll to end to ensure visibility
                    setTimeout(() => {
                      if (scrollViewRef?.current) {
                        scrollViewRef.current.scrollToEnd({animated: true});
                      }
                    }, 300);
                    handleInputFocus(5);
                  }}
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

              {/* Bottom spacer for iOS keyboard */}
              {isKeyboardVisible && Platform.OS === 'ios' && (
                <View style={{height: 20}} />
              )}
            </View>
          )}

          {/* Connected Account Status - Shown when account is connected */}
          {isAccountConnected && (
            <EWayBillConnectionStatus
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
          saveButtonColor="#07624C"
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
    backgroundColor: '#F4F5FA',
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
  placeholderText: {
    color: '#8F939E',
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
  statusText: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 4,
    textAlign: 'center',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusLabel: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '400',
  },
  statusValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
});

export default EWayBill;
