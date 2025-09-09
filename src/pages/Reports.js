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

const Reports = () => {
  const navigation = useNavigation();

  const handleFinancialPress = () => {
    navigation.navigate('financial');
  };

  const handleCompliancePress = () => {
    navigation.navigate('Compliance');
  };

  const handleAuditPress = () => {
    navigation.navigate('audittrail');
  };

  const handleAIInsightsPress = () => {
    navigation.navigate('aiinsights');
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
    paddingLeft: 12,
    paddingRight: 12,
    paddingTop: 12,
  },
});

export default Reports;
