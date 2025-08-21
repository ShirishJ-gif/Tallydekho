import React from 'react';
import {View, ScrollView, StyleSheet, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Header from '../components/common/Header';
import {
  FinancialCard,
  ComplianceCard,
  AuditTrailCard,
  AIInsightsCard,
} from '../components/reports';

import Colors from '../utils/Colors';

const Reports = () => {
  const navigation = useNavigation();

  const handleFinancialPress = () => {
    console.log('Financial reports pressed');
    // Navigate to detailed financial reports
  };

  const handleCompliancePress = () => {
    navigation.navigate('Compliance');
  };

  const handleAuditPress = () => {
    console.log('Audit reports pressed');
    // Navigate to audit trail details
  };

  const handleAIInsightsPress = () => {
    console.log('AI Insights pressed');
    // Navigate to AI insights details
  };

  return (
    <View style={styles.container}>
      <Header title="Reports Dashboard" />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        <View style={styles.cardsContainer}>
          <FinancialCard onPress={handleFinancialPress} />
          <ComplianceCard onPress={handleCompliancePress} />
          <AuditTrailCard onPress={handleAuditPress} />
          <AIInsightsCard onPress={handleAIInsightsPress} />
        </View>
      </ScrollView>
    </View>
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
  cardsContainer: {
    padding: 12,
  },
});

export default Reports;
