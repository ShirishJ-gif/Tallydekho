// NoInternetOverlay.js
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

const NoInternetOverlay = ({onRetry}) => {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>No Internet Connection</Text>
        <Text style={styles.subtitle}>
          Please check your network settings and try again.
        </Text>
        <TouchableOpacity style={styles.button} onPress={onRetry}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
  },
  title: {fontSize: 20, fontWeight: 'bold', color: '#222', textAlign: 'center'},
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginVertical: 8,
    textAlign: 'center',
  },
  button: {
    marginTop: 6,
    backgroundColor: '#13A76D',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {color: '#fff', fontWeight: 'bold'},
});

export default NoInternetOverlay;
