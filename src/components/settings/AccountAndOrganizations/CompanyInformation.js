import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {launchImageLibrary} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from '../../common/Header';
import Colors from '../../../utils/Colors';
import CustomBottomButtons from '../../common/CustomBottomButtons';

const CompanyInformation = () => {
  const navigation = useNavigation();
  const [saveState, setSaveState] = useState('save'); // 'save', 'saving', 'saved'
  const [selectedImage, setSelectedImage] = useState(null);

  const [formData, setFormData] = useState({
    companyName: 'Maaruji Technologies Pvt. Ltd.',
    address:
      "Flat 12B, Mat House, 88 King's Road, London, Greater London, SW3 4RY, United Kingdom",
    gstin: '08AAFCM1234G1Z5',
    registrationType: 'Regular',
    pan: 'AAFCM1234G',
    fyStartMonth: 'April',
    booksLockDate: true,
    phone: '+91 141-1234567',
    email: 'accounts@maarujitech.in',
    website: 'www.maaruji.in',
    companyLogo: null, // Add logo field to formData
  });

  const [showFyMonthDropdown, setShowFyMonthDropdown] = useState(false);
  const [showRegistrationTypeDropdown, setShowRegistrationTypeDropdown] =
    useState(false);

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const registrationTypes = [
    'Regular',
    'Composition',
    'Unregistered',
    'Input Service Distributor',
    'SEZ Unit',
  ];

  const handleSave = async () => {
    setSaveState('saving');

    try {
      // Prepare data to save (including image)
      const dataToSave = {
        ...formData,
        companyLogo: selectedImage || formData.companyLogo, // Include current image
      };

      console.log('Saving company information:', dataToSave);

      // Simulate API call
      setTimeout(() => {
        setSaveState('saved');

        // Reset to 'save' after 2 seconds
        setTimeout(() => {
          setSaveState('save');
        }, 2000);
      }, 1500);
    } catch (error) {
      console.error('Error saving:', error);
      Alert.alert('Error', 'Failed to save company information');
      setSaveState('save');
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const updateFormData = (key, value) => {
    setFormData(prev => {
      // Only update if the value is actually different
      if (prev[key] === value) {
        return prev;
      }
      return {...prev, [key]: value};
    });
  };

  const handleMonthSelect = month => {
    updateFormData('fyStartMonth', month);
    setShowFyMonthDropdown(false);
  };

  const handleRegistrationTypeSelect = type => {
    updateFormData('registrationType', type);
    setShowRegistrationTypeDropdown(false);
  };

  const handleImagePicker = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        includeBase64: false,
        maxHeight: 2000,
        maxWidth: 2000,
      });

      if (result?.assets?.length) {
        const source = {uri: result.assets[0].uri};
        setSelectedImage(source);
        // Also update formData with the selected image
        updateFormData('companyLogo', source);
        // Save the selected image to AsyncStorage
        await saveSelectedImage(source);
      }
    } catch (err) {
      console.warn(err);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const saveSelectedImage = async imageSource => {
    try {
      await AsyncStorage.setItem('companyLogo', JSON.stringify(imageSource));
    } catch (error) {
      console.error('Error saving image:', error);
    }
  };

  const loadSelectedImage = async () => {
    try {
      const savedImage = await AsyncStorage.getItem('companyLogo');
      if (savedImage) {
        const imageSource = JSON.parse(savedImage);
        setSelectedImage(imageSource);
        updateFormData('companyLogo', imageSource);
      }
    } catch (error) {
      console.error('Error loading image:', error);
    }
  };

  // Load the saved image when the screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadSelectedImage();
    }, []),
  );

  return (
    <>
      <View style={styles.container}>
        <Header title="Company Information" leftIcon="chevron-left" />

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}>
          {/* Form Section */}
          <View style={styles.formContainer}>
            {/* Company Logo Section */}
            <View style={styles.logoSection}>
              <View style={styles.logoContainer}>
                <View style={styles.logoBackground}>
                  <Image
                    source={selectedImage || require('../../../assets/logo.png')}
                    style={styles.logo}
                    defaultSource={require('../../../assets/logo.png')}
                  />
                </View>
                <TouchableOpacity
                  style={styles.cameraButton}
                  onPress={handleImagePicker}>
                  <Icon name="camera" size={20} color="#000" />
                </TouchableOpacity>
              </View>
              <Text style={styles.logoText}>Only JPG, PNG and GIF</Text>
              <Text style={styles.logoText}>Maximum size 50kb</Text>
            </View>

            {/* Company Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Company Name</Text>
              <TextInput
                style={styles.textInput}
                value={formData.companyName}
                onChangeText={text => updateFormData('companyName', text)}
                placeholder="Enter company name"
              />
            </View>

            {/* Address */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Address</Text>
              <TextInput
                style={[styles.textInput, styles.multilineInput]}
                value={formData.address}
                onChangeText={text => updateFormData('address', text)}
                placeholder="Enter company address"
                multiline
                numberOfLines={3}
              />
            </View>

            {/* GSTIN */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>GSTIN*</Text>
              <TextInput
                style={styles.textInput}
                value={formData.gstin}
                onChangeText={text => updateFormData('gstin', text)}
                placeholder="Enter GSTIN"
              />
            </View>

            {/* Registration Type */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Registration Type*</Text>
              <TouchableOpacity
                style={styles.dropdownInput}
                onPress={() =>
                  setShowRegistrationTypeDropdown(!showRegistrationTypeDropdown)
                }>
                <Text style={styles.dropdownText}>
                  {formData.registrationType}
                </Text>
                <Icon
                  name={
                    showRegistrationTypeDropdown ? 'chevron-up' : 'chevron-down'
                  }
                  size={20}
                  color="#667085"
                />
              </TouchableOpacity>

              {showRegistrationTypeDropdown && (
                <View style={styles.dropdownOptions}>
                  {registrationTypes.map((type, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.dropdownOption,
                        formData.registrationType === type &&
                          styles.selectedOption,
                      ]}
                      onPress={() => handleRegistrationTypeSelect(type)}>
                      <Text
                        style={[
                          styles.dropdownOptionText,
                          formData.registrationType === type &&
                            styles.selectedOptionText,
                        ]}>
                        {type}
                      </Text>
                      {formData.registrationType === type && (
                        <Icon name="check" size={16} color="#10B981" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            {/* PAN */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>PAN</Text>
              <TextInput
                style={styles.textInput}
                value={formData.pan}
                onChangeText={text => updateFormData('pan', text)}
                placeholder="Enter PAN"
              />
            </View>

            {/* FY Start Month */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>FY Start Month*</Text>
              <TouchableOpacity
                style={styles.dropdownInput}
                onPress={() => setShowFyMonthDropdown(!showFyMonthDropdown)}>
                <Text style={styles.dropdownText}>{formData.fyStartMonth}</Text>
                <Icon
                  name={showFyMonthDropdown ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color="#667085"
                />
              </TouchableOpacity>

              {showFyMonthDropdown && (
                <View style={styles.dropdownOptions}>
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    nestedScrollEnabled={true}>
                    {months.map((month, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.dropdownOption,
                          formData.fyStartMonth === month &&
                            styles.selectedOption,
                        ]}
                        onPress={() => handleMonthSelect(month)}>
                        <Text
                          style={[
                            styles.dropdownOptionText,
                            formData.fyStartMonth === month &&
                              styles.selectedOptionText,
                          ]}>
                          {month}
                        </Text>
                        {formData.fyStartMonth === month && (
                          <Icon name="check" size={16} color="#10B981" />
                        )}
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>

            {/* Books Lock Date */}
            <View style={styles.checkboxGroup}>
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() =>
                  updateFormData('booksLockDate', !formData.booksLockDate)
                }
                activeOpacity={0.7}>
                <View
                  style={[
                    styles.checkbox,
                    formData.booksLockDate && styles.checkedCheckbox,
                  ]}>
                  {formData.booksLockDate && (
                    <Icon name="check" size={16} color={Colors.white} />
                  )}
                </View>
                <Text style={styles.checkboxLabel}>30 days after FY end</Text>
              </TouchableOpacity>
            </View>

            {/* Phone */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.textInput}
                value={formData.phone}
                onChangeText={text => updateFormData('phone', text)}
                placeholder="Enter phone number"
                keyboardType="phone-pad"
              />
            </View>

            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.textInput}
                value={formData.email}
                onChangeText={text => updateFormData('email', text)}
                placeholder="Enter email address"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Website */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Website</Text>
              <TextInput
                style={styles.textInput}
                value={formData.website}
                onChangeText={text => updateFormData('website', text)}
                placeholder="Enter website URL"
                autoCapitalize="none"
              />
            </View>
          </View>
        </ScrollView>
      </View>
      <CustomBottomButtons
        onSave={handleSave}
        onCancel={handleCancel}
        saveState={saveState}
      />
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
  logoSection: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  logoContainer: {
    position: 'relative',
    marginBottom: 10,
  },
  logoBackground: {
    position: 'relative',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F0F0F0', // A placeholder background
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#F0F0F0',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  logoText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  formContainer: {
    backgroundColor: Colors.white,
    marginHorizontal: 12,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    marginTop: 10,
  },
  inputGroup: {
    marginBottom: 10,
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
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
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
    maxHeight: 260,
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
  checkboxGroup: {
    marginBottom: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkedCheckbox: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#374151',
  },
});

export default CompanyInformation;
