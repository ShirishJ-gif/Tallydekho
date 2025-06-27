import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import Colors from '../../utils/Colors';

const TermsAndConditions = () => {
  const terms = [
    'Installation cost will be extra.',
    'Delivery within 7 business days from order confirmation.',
    'Final freight will be confirmed at invoicing.',
    'Loading/Unloading will be taken care by party.',
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Terms & Conditions</Text>
      <Text style={styles.subtitle}>Predefined T&Cfi (Optional)</Text>

      {terms.map((item, index) => (
        <View key={index} style={styles.termBox}>
          <Text style={styles.termText}>
            {index + 1}. {item}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#fff',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 5,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 15,
  },
  termBox: {
    backgroundColor: '#fff',
    padding: 14,
    marginBottom: 10,
    borderRadius: 12,
    borderColor: Colors.border,
    borderWidth: 1,
  },
  termText: {
    fontSize: 14,
    color: '#333',
  },
});

export default TermsAndConditions;
