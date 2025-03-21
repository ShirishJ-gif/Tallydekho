import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {Icons} from '../utils/Constants';
const PrivacyPolicyScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          {Icons.Close(24, '#89839a')}
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <TouchableOpacity></TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        <Text style={styles.text}>Effective Date, 23 January 2025</Text>
        <Text style={styles.text}>
          At Tallydekho, your privacy is important to us. This Privacy Policy
          explains how we collect, use, and protect your information.
        </Text>

        <Text style={styles.sectionTitle}>1. Information We Collect</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            <Text style={styles.bold}>Personal Information:</Text> Name, email
            address, phone number, and other details you provide during
            registration.
          </Text>
        </View>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            <Text style={styles.bold}>Usage Data:</Text> Information about how
            you use the app, including logs, device information, and IP
            addresses.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
        {[
          'To provide and improve our services.',
          'To communicate with you about updates, features, and promotional offers.',
          'To ensure the security of our app and prevent fraud.',
        ].map((item, index) => (
          <View style={styles.bulletContainer} key={index}>
            <Text style={styles.bullet}>{'\u2022'}</Text>
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>3. Sharing Your Information</Text>
        {[
          'We do not sell your information to third parties.',
          'We may share your data with trusted partners and service providers who assist us in operating the app.',
          'We may disclose your information to comply with legal obligations.',
        ].map((item, index) => (
          <View style={styles.bulletContainer} key={index}>
            <Text style={styles.bullet}>{'\u2022'}</Text>
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>4. Data Security</Text>
        {[
          'We use industry-standard measures to protect your information.',
          'However, no method of transmission over the internet is completely secure.',
        ].map((item, index) => (
          <View style={styles.bulletContainer} key={index}>
            <Text style={styles.bullet}>{'\u2022'}</Text>
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>5. User Rights</Text>
        {[
          'You have the right to access, update, or delete your personal information.',
          'You can opt out of promotional communications at any time.',
        ].map((item, index) => (
          <View style={styles.bulletContainer} key={index}>
            <Text style={styles.bullet}>{'\u2022'}</Text>
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>6. Cookies</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            We use cookies to enhance your experience on the app. You can manage
            your cookie preferences through your browser settings.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>7. Third-Party Links</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            Our app may contain links to third-party websites. We are not
            responsible for their privacy practices.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>8. Children's Privacy</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            Tallydekho is not intended for children under 13. We do not
            knowingly collect information from children.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          9. Changes to this Privacy Policy
        </Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            We may update this policy from time to time. We will notify you of
            significant changes through the app or via email.
          </Text>
        </View>

        <Text style={styles.contactText}>
          If you have any questions about these Terms and Conditions or our
          Privacy Policy, please contact us at{' '}
          <Text style={styles.bold}>+1 934 934 2239</Text>.
        </Text>

        {/* Contact Button */}
        <TouchableOpacity style={styles.contactButton}>
          {Icons.Phone(24, '#18D98D')}
          <Text style={styles.contactButtonText}>
            Contact Us (+1 934 934 2239)
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default PrivacyPolicyScreen;

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    padding: 16,
  },
  text: {
    fontSize: 14,
    color: '#8f939e',
    marginBottom: 10,
    lineHeight: 20,
  },
  bold: {
    fontWeight: 'bold',
    color: '#8f939e',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
    color: '#494d58',
  },
  bulletContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 14,
    color: '#8f939e',
    marginRight: 5,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: '#8f939e',
    lineHeight: 20,
  },
  contactText: {
    fontSize: 14,
    color: '#8f939e',
    marginTop: 20,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    padding: 12,
    borderRadius: 12,
    justifyContent: 'center',
    marginVertical: 20,
  },
  contactButtonText: {
    color: '#8F939E',
    fontSize: 14,
    marginLeft: 8,
    fontWeight: 'bold',
  },
});
