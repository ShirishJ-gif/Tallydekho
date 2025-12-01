/**
 * Reusable Loading State Component
 * Standardized loading indicator used across multiple screens
 */

import React from 'react';
import {View, ActivityIndicator, Text, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';

const LoadingState = ({
  message,
  size = 'large',
  color = Colors.primary,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  message: {
    marginTop: 16,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default LoadingState;

