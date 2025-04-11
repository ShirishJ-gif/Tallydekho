import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Modal,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import CustomTextInput from '../components/common/CustomTextfield';
import CustomTextInput2 from '../components/common/CustomTextInput2';
import TermsCheckbox from '../components/common/CustomCheckbox';
import {globalStyles, Icons} from '../utils/Constants';
import Logo from '../components/common/Logo';
import {TextMedium, TextRegular, TextSemibold} from '../utils/CustomText';
import Colors from '../utils/Colors';

const Getstarted = ({navigation}) => {
  const [fullName, setFullName] = useState('');
  const [language, setLanguage] = useState('');
  const [checked, setChecked] = useState(false);

  // States for controlling modal visibility
  const [isTermsModalVisible, setIsTermsModalVisible] = useState(false);
  const [isPrivacyModalVisible, setIsPrivacyModalVisible] = useState(false);

  const handleLogin = () => {
    if (!checked) {
      Alert.alert(
        'Agreement Required',
        'Please accept the Terms & Conditions and Privacy Policy to continue.',
      );
      return;
    }
    navigation.navigate('sync');
  };

  const openTermsModal = () => {
    setIsTermsModalVisible(true);
  };

  const openPrivacyModal = () => {
    setIsPrivacyModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundContainer}></View>

      <ImageBackground
        source={require('../assets/Group37.png')}
        style={styles.backgroundImage}
        resizeMode="cover">
        <View style={styles.overlay} />
      </ImageBackground>

      <View style={styles.container}>
        <Logo></Logo>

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

        <CustomTextInput
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
          leftIcon={() => Icons.User(24, '#89839a')}
        />
        <CustomTextInput2
          placeholder="Choose Language"
          value={language}
          onChangeText={setLanguage}
          leftIcon={() => Icons.Globe(24, '#89839a')}
          isDropdown
        />
        <View style={styles.linksContainer}>
          <TermsCheckbox checked={checked} setChecked={setChecked} />
          <TextRegular fontSize={14}>Accept</TextRegular>
          <TouchableOpacity onPress={openTermsModal}>
            <TextMedium fontSize={14} color={'#007AFF'} style={styles.linkText}>
              Terms & Conditions
            </TextMedium>
          </TouchableOpacity>
          <Text style={styles.separator}>&</Text>
          <TouchableOpacity onPress={openPrivacyModal}>
            <TextMedium fontSize={14} color={'#007AFF'} style={styles.linkText}>
              Privacy Policy
            </TextMedium>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <TextRegular
            fontSize={18}
            color={Colors.white}
            style={styles.buttonText}>
            Login
          </TextRegular>
        </TouchableOpacity>
      </View>

      {/* Modal for Terms & Conditions */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isTermsModalVisible}
        onRequestClose={() => setIsTermsModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.headerRow}>
              <Text
                style={[
                  globalStyles.textSemibold(18),
                  {flex: 1, textAlign: 'center', marginBottom: 10},
                ]}>
                Terms & Conditions
              </Text>
              <TouchableOpacity onPress={() => setIsTermsModalVisible(false)}>
                {Icons.Close(24, Colors.black)}
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalBody}>
              <ScrollView contentContainerStyle={styles.content}>
                <Text style={[globalStyles.textRegular(12), styles.date]}>
                  Effective Date: 23 January 2025
                </Text>

                <Text style={[globalStyles.textRegular(12), styles.paragraph]}>
                  Welcome to Tallydekho! By using our app, you agree to the
                  following terms and conditions. Please read them carefully.
                </Text>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  1. Acceptance of Terms by accessing or using Tallydekho
                </Text>
                <Text style={[globalStyles.textRegular(12), styles.paragraph]}>
                  You agree to be bound by these Terms and Conditions and our
                  Privacy Policy. If you do not agree , please do not use our
                  app.
                </Text>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  2. Use of the App
                </Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>•</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    You must be at least 18 years old.
                  </Text>
                </View>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    You agree to use the app for lawful purposes only.
                  </Text>
                </View>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    You are responsible for maintaining the confidentiality of
                    your account credentials.
                  </Text>
                </View>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  3. User Accounts
                </Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    You must provide accurate and complete information during
                    registration.
                  </Text>
                </View>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    You are solely responsible for activities under your
                    account.
                  </Text>
                </View>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    Notify us immediately of any unauthorized use of your
                    account.
                  </Text>
                </View>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  4. Intellectual Property
                </Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    All content, trademarks, and intellectual property on
                    Tallydekho are owned by us or our licensors.
                  </Text>
                </View>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    You may not reproduce,distribute or modify any part of the
                    app without our prior written consent.
                  </Text>
                </View>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  5. Limitation of Liability
                </Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    Tallydekho is provided "as is" without warranties of any
                    kind.
                  </Text>
                </View>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    We are not liable for any damages arising from your use of
                    the app.
                  </Text>
                </View>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  6. Third-Party Services
                </Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    The app may integrate with third-party services. We are not
                    responsible for the actions or content of these services.
                  </Text>
                </View>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  7. Termination
                </Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    We may terminate or suspend your access to the app at our
                    sole discretion without any prior notice.
                  </Text>
                </View>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  8. Governing Law
                </Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    These terms are governed by the laws of [Insert
                    Jurisdiction].
                  </Text>
                </View>

                <Text
                  style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                  9. Changes to Terms
                </Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    We reserve the right to modify these terms at any time.
                    Continue use of the app constitutes acceptance of the
                    revised terms.
                  </Text>
                </View>
              </ScrollView>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Modal for Privacy Policy */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isPrivacyModalVisible}
        onRequestClose={() => setIsPrivacyModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {/* Header Section */}
            <View style={styles.headerRow}>
              <Text
                style={[
                  globalStyles.textSemibold(18),
                  {flex: 1, textAlign: 'center', marginBottom: 10},
                ]}>
                Privacy Policy
              </Text>
              <TouchableOpacity onPress={() => setIsPrivacyModalVisible(false)}>
                {Icons.Close(24, Colors.black)}
              </TouchableOpacity>
            </View>

            {/* Body Section */}
            <ScrollView style={styles.content}>
              <Text style={[globalStyles.textRegular(12), styles.date]}>
                Effective Date, 23 January 2025
              </Text>
              <Text style={[globalStyles.textRegular(12), styles.text]}>
                At Tallydekho, your privacy is important to us. This Privacy
                Policy explains how we collect, use, and protect your
                information.
              </Text>

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                1. Information We Collect
              </Text>
              <View style={styles.bulletContainer}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={[globalStyles.textRegular(12), styles.bulletText]}>
                  <Text style={[globalStyles.textSemibold(12), styles.bold]}>
                    Personal Information:
                  </Text>{' '}
                  Name, email address, phone number, and other details you
                  provide during registration.
                </Text>
              </View>
              <View style={styles.bulletContainer}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={[globalStyles.textRegular(12), styles.bulletText]}>
                  <Text style={[globalStyles.textSemibold(12), styles.bold]}>
                    Usage Data:
                  </Text>{' '}
                  Information about how you use the app, including logs, device
                  information, and IP addresses.
                </Text>
              </View>

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                2. How We Use Your Information
              </Text>
              {[
                'To provide and improve our services.',
                'To communicate with you about updates, features, and promotional offers.',
                'To ensure the security of our app and prevent fraud.',
              ].map((item, index) => (
                <View style={styles.bulletContainer} key={index}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    {item}
                  </Text>
                </View>
              ))}

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                3. Sharing Your Information
              </Text>
              {[
                'We do not sell your information to third parties.',
                'We may share your data with trusted partners and service providers who assist us in operating the app.',
                'We may disclose your information to comply with legal obligations.',
              ].map((item, index) => (
                <View style={styles.bulletContainer} key={index}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    {item}
                  </Text>
                </View>
              ))}

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                4. Data Security
              </Text>
              {[
                'We use industry-standard measures to protect your information.',
                'However, no method of transmission over the internet is completely secure.',
              ].map((item, index) => (
                <View style={styles.bulletContainer} key={index}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    {item}
                  </Text>
                </View>
              ))}

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                5. User Rights
              </Text>
              {[
                'You have the right to access, update, or delete your personal information.',
                'You can opt out of promotional communications at any time.',
              ].map((item, index) => (
                <View style={styles.bulletContainer} key={index}>
                  <Text style={styles.bullet}>{'\u2022'}</Text>
                  <Text
                    style={[globalStyles.textRegular(12), styles.bulletText]}>
                    {item}
                  </Text>
                </View>
              ))}

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                6. Cookies
              </Text>
              <View style={styles.bulletContainer}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={[globalStyles.textRegular(12), styles.bulletText]}>
                  We use cookies to enhance your experience on the app. You can
                  manage your cookie preferences through your browser settings.
                </Text>
              </View>

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                7. Third-Party Links
              </Text>
              <View style={styles.bulletContainer}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={[globalStyles.textRegular(12), styles.bulletText]}>
                  Our app may contain links to third-party websites. We are not
                  responsible for their privacy practices.
                </Text>
              </View>

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                8. Children's Privacy
              </Text>
              <View style={styles.bulletContainer}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={[globalStyles.textRegular(12), styles.bulletText]}>
                  Tallydekho is not intended for children under 13. We do not
                  knowingly collect information from children.
                </Text>
              </View>

              <Text
                style={[globalStyles.textSemibold(12), styles.sectionTitle]}>
                9. Changes to this Privacy Policy
              </Text>
              <View style={styles.bulletContainer}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={[globalStyles.textRegular(12), styles.bulletText]}>
                  We may update this policy from time to time. We will notify
                  you of significant changes through the app or via email.
                </Text>
              </View>

              <Text style={[globalStyles.textRegular(12), styles.contactText]}>
                If you have any questions about these Terms and Conditions or
                our Privacy Policy, please contact us at{' '}
                <Text style={styles.bold}>+19349342239</Text>.
              </Text>

              {/* Contact Button */}
              <TouchableOpacity style={styles.contactButton}>
                {Icons.Phone(24, '#18D98D')}
                <Text
                  style={[
                    globalStyles.textRegular(12),
                    styles.contactButtonText,
                  ]}>
                  Contact Us ( +19349342239 )
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: Colors.white},
  backgroundContainer: {position: 'relative'},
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
  buttonText: {textAlign: 'center'},
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {marginTop: 12, marginBottom: 4, color: Colors.primaryTitle},
  bulletContainer: {flexDirection: 'row', alignItems: 'flex-start'},
  bullet: {fontSize: 12, color: Colors.secondaryText, marginRight: 5},
  bulletText: {flex: 1, color: Colors.secondaryText, lineHeight: 20},
  content: {padding: 4},
  date: {fontStyle: 'italic', marginBottom: 12, color: Colors.secondaryText},
  text: {
    fontSize: 12,
    color: Colors.secondaryText,
    marginBottom: 10,
    lineHeight: 20,
  },
  bold: {color: Colors.primaryTitle, fontWeight: 'bold'},
  paragraph: {color: Colors.secondaryText, lineHeight: 20},
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: Colors.white,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  modalBody: {marginBottom: 20},
  closeButton: {
    backgroundColor: '#07624c',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  closeButtonText: {color: Colors.white, fontSize: 16},
  contactText: {color: Colors.secondaryText, marginTop: 20, lineHeight: 20},
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.border,
    padding: 12,
    borderRadius: 12,
    justifyContent: 'center',
    marginVertical: 20,
  },
  contactButtonText: {color: Colors.secondaryText, fontSize: 12, marginLeft: 8},
});

export default Getstarted;
