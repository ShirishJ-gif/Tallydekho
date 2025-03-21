import React from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Icons} from '../utils/Constants';

const TermsAndConditions = ({navigation}) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          {Icons.Close(24, '#89839a')}
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms and Conditions</Text>
        <TouchableOpacity>
          {/* {Icons.Filter(24, '#89839a')} */}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.date}>Effective Date: 23 January 2025</Text>

        <Text style={styles.paragraph}>
          Welcome to Tallydekho! By using our app, you agree to the following
          terms and conditions. Please read them carefully.
        </Text>

        <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
        <Text style={styles.paragraph}>
          You agree to be bound by these Terms and Conditions and our Privacy
          Policy. If you do not agree , please do not use our app.
        </Text>

        <Text style={styles.sectionTitle}>2. Use of the App</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.bulletText}>
            You must be at least 18 years old.
          </Text>
        </View>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            You agree to use the app for lawful purposes only.
          </Text>
        </View>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            You are responsible for maintaining the confidentiality of your
            account credentials.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>3. User Accounts</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            You must provide accurate and complete information during
            registration.
          </Text>
        </View>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            You are solely responsible for activities under your account.
          </Text>
        </View>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            Notify us immediately of any unauthorized use of your account.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>4. Intellectual Property</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            All content, trademarks, and intellectual property on Tallydekho are
            owned by us or our licensors.
          </Text>
        </View>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            You may not reproduce,distribute or modify any part of the app
            without our prior written consent.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>5. Limitation of Liability</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            Tallydekho is provided "as is" without warranties of any kind.
          </Text>
        </View>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            We are not liable for any damages arising from your use of the app.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>6. Third-Party Services</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            The app may integrate with third-party services. We are not
            responsible for the actions or content of these services.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>7. Termination</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            We may terminate or suspend your access to the app at our sole
            discretion without any prior notice.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>8. Governing Law</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            These terms are governed by the laws of [Insert Jurisdiction].
          </Text>
        </View>

        <Text style={styles.sectionTitle}>9. Changes to Terms</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.bulletText}>
            We reserve the right to modify these terms at any time.Continue use
            of the app constitutes acceptance of the revised terms.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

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
  date: {
    fontStyle: 'italic',
    fontSize: 14,
    marginBottom: 12,
    color: '#666', // Subtle gray for the date
  },
  paragraph: {
    fontSize: 14,
    color: '#8f939e',
    marginBottom: 10,
    lineHeight: 20,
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
});

export default TermsAndConditions;
