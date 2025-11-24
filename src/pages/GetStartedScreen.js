import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  Alert,
  StyleSheet,
  TextInput,
} from 'react-native';
import {Checkbox} from '../components/Helper/HelperComponents';
import {Icons} from '../utils/Constants';
import Logo from '../components/common/Logo';
import {TextMedium, TextRegular, TextSemibold} from '../utils/CustomText';
import Colors from '../utils/Colors';
import TermsModal from './getstarted/TermsModal';
import PrivacyPolicyModal from './getstarted/PrivacyPolicyModal';
import CustomTextInput2 from '../components/common/CustomTextInput2'; // ✅ keep this separate
import {navigateNext} from '../navigation/FlowController';
import apiService from '../services/api/apiService';
import {Logger} from '../services/utils/logger';

const CustomTextInput = ({placeholder, value, onChangeText, leftIcon}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: Colors.white,
        marginBottom: 10,
        paddingHorizontal: 10,
        height: 50,
      }}>
      {leftIcon && (
        <View style={{marginRight: 8}}>{leftIcon(22, '#898E9A')}</View>
      )}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8F9393"
        style={{
          flex: 1,
          fontSize: 16,
          color: Colors.black,
        }}
      />
    </View>
  );
};

const Getstarted = ({navigation}) => {
  const [fullName, setFullName] = useState('');
  const [language, setLanguage] = useState('');
  const [checked, setChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [isTermsModalVisible, setIsTermsModalVisible] = useState(false);
  const [isPrivacyModalVisible, setIsPrivacyModalVisible] = useState(false);

  const handleLogin = async () => {
    if (!fullName.trim()) {
      Alert.alert('Missing info', 'Please enter your full name.');
      return;
    }
    if (!language.trim()) {
      Alert.alert('Missing info', 'Please choose a language.');
      return;
    }
    if (!checked) {
      Alert.alert(
        'Agreement Required',
        'Please accept the Terms & Conditions and Privacy Policy to continue.',
      );
      return;
    }
    if (submitting) {
      return;
    }
    setSubmitting(true);

    try {
      Logger.info('Onboarding: submitting details', {
        name: fullName.trim(),
        language: language.trim(),
      });
      const response = await apiService.submitOnboarding({
        name: fullName.trim(),
        language: language.trim(),
      });
      if (response?.status) {
        Logger.info('Onboarding: submission success', {message: response?.message});
        Alert.alert(
          'Success',
          response?.message || 'Details saved successfully',
          [
            {
              text: 'Continue',
              onPress: () => navigateNext(navigation, 'AFTER_GET_STARTED'),
            },
          ],
        );
      } else {
        Logger.warn('Onboarding: submission failed', {message: response?.message});
        Alert.alert('Error', response?.message || 'Failed to submit details');
      }
    } catch (error) {
      Logger.error('Onboarding: submission error', error);
      Alert.alert('Error', error.message || 'Failed to submit details');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={require('../assets/Group37.png')}
        style={styles.backgroundImage}
        resizeMode="cover">
        <View style={styles.overlay} />
      </ImageBackground>

      <View style={styles.container}>
        <Logo />

        <TextSemibold
          fontSize={38}
          color={Colors.primaryTitle}
          style={styles.title}>
          Get Started
        </TextSemibold>

        <TextRegular
          fontSize={15}
          color={Colors.secondaryText}
          style={styles.subtitle}>
          Log in to access your profile and get started easily.
        </TextRegular>

        {/* Full Name Input */}
        <CustomTextInput
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
          leftIcon={() => Icons.User(22, '#898E9A')}
        />

        <CustomTextInput2
          placeholder="Choose Language"
          value={language}
          onChangeText={setLanguage}
          leftIcon={() => Icons.Globe(22, '#898E9A')}
          isDropdown
        />

        {/* Terms + Privacy */}
        <View style={styles.linksContainer}>
          <Checkbox
            checked={checked}
            onPress={() => setChecked(!checked)}
            style={{marginBottom: 0}}
          />
          <TextRegular fontSize={14}>Accept</TextRegular>
          <TouchableOpacity onPress={() => setIsTermsModalVisible(true)}>
            <TextMedium fontSize={14} color={'#007AFF'} style={styles.linkText}>
              Terms & Conditions
            </TextMedium>
          </TouchableOpacity>
          <Text style={styles.separator}>&</Text>
          <TouchableOpacity onPress={() => setIsPrivacyModalVisible(true)}>
            <TextMedium fontSize={14} color={'#007AFF'} style={styles.linkText}>
              Privacy Policy
            </TextMedium>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.button, submitting && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={submitting}>
          <TextRegular
            fontSize={18}
            color={Colors.white}
            style={styles.buttonText}>
            {submitting ? 'Submitting...' : 'Login'}
          </TextRegular>
        </TouchableOpacity>
      </View>

      {/* Terms Modal */}
      <TermsModal
        visible={isTermsModalVisible}
        onClose={() => setIsTermsModalVisible(false)}
      />

      {/* Privacy Modal */}
      <PrivacyPolicyModal
        visible={isPrivacyModalVisible}
        onClose={() => setIsPrivacyModalVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: Colors.white},
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  container: {paddingHorizontal: 20},
  title: {marginBottom: 20},
  subtitle: {marginBottom: 20},
  linksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  linkText: {
    textDecorationLine: 'underline',
    marginHorizontal: 4,
  },
  separator: {marginHorizontal: 1},
  button: {
    backgroundColor: '#07624c',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {textAlign: 'center'},
});

export default Getstarted;
