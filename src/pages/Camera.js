import React, {useState, useEffect} from 'react';
import {View, StyleSheet, Text, ActivityIndicator} from 'react-native';
import {Camera, useCameraDevices} from 'react-native-vision-camera';

const CameraScreen = () => {
  const [hasPermission, setHasPermission] = useState(false);
  const [device, setDevice] = useState(null);
  const devices = useCameraDevices();

  // Request camera permission using Vision Camera's 
  useEffect(() => {
    const requestPermission = async () => {
      console.log('Requesting camera permission...');
      const permissionStatus = await Camera.requestCameraPermission();
      console.log('Camera permission status:', permissionStatus);
      setHasPermission(permissionStatus === 'authorized');
    };

    requestPermission();
  }, []);

  // Set camera device once permission is granted and device is available
  useEffect(() => {
    if (hasPermission && devices?.back) {
      console.log('Back camera device found');
      setDevice(devices.back);
    } else if (hasPermission) {
      console.log('No back camera available');
    }
  }, [hasPermission, devices]);

  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text>Waiting for camera permission...</Text>
      </View>
    );
  }

  if (!device) {
    return (
      <View style={styles.center}>
        <Text>Looking for available camera devices...</Text>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} device={device} isActive={true} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CameraScreen;
