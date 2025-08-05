// import React, {useState, useEffect, useCallback} from 'react';
// import {
//   View,
//   StyleSheet,
//   Text,
//   ActivityIndicator,
//   Platform,
//   Alert,
// } from 'react-native';
// import {Camera, useCameraDevices} from 'react-native-vision-camera';
// import {useIsFocused} from '@react-navigation/native';

// const CameraScreen = () => {
//   const [hasPermission, setHasPermission] = useState(null); // null = checking, false = denied, true = granted
//   const [isLoading, setIsLoading] = useState(true);
//   const devices = useCameraDevices();
//   const [device, setDevice] = useState(null);
//   const isFocused = useIsFocused();

//   // Select camera device
//   useEffect(() => {
//     if (devices.back) {
//       console.log('✅ Selected back camera:', devices.back);
//       setDevice(devices.back);
//     } else if (devices.front) {
//       console.log('✅ Selected front camera:', devices.front);
//       setDevice(devices.front);
//     } else {
//       console.log('❌ No camera devices available:', devices);
//     }
//   }, [devices]);

//   // Request camera permission
//   const requestCameraPermission = useCallback(async () => {
//     try {
//       let status = await Camera.getCameraPermissionStatus();
//       console.log('📷 Initial camera permission status:', status);

//       if (status === 'not-determined') {
//         console.log('📷 Requesting camera permission...');
//         status = await Camera.requestCameraPermission();
//         console.log('📷 Permission request result:', status);
//       }

//       if (status === 'authorized' || status === 'granted') {
//         console.log('✅ Camera permission granted');
//         setHasPermission(true);
//       } else {
//         console.log('❌ Camera permission denied:', status);
//         setHasPermission(false);
//         Alert.alert(
//           'Camera Permission Denied',
//           'Please enable camera access in your device settings to use this feature.',
//           [{text: 'OK'}],
//         );
//       }
//     } catch (error) {
//       console.error('❌ Error requesting camera permission:', error);
//       setHasPermission(false);
//       Alert.alert(
//         'Error',
//         'Failed to request camera permission. Please try again.',
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     requestCameraPermission();
//   }, [requestCameraPermission]);

//   // Log available devices for debugging
//   useEffect(() => {
//     console.log('📷 Available camera devices:', devices);
//   }, [devices]);

//   // Handle camera errors
//   const handleCameraError = useCallback(error => {
//     console.error('❌ Camera error:', error);
//     Alert.alert('Camera Error', `An error occurred: ${error.message}`);
//   }, []);

//   // Loading state
//   if (isLoading || hasPermission === null) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.text}>Checking camera permissions...</Text>
//         <ActivityIndicator size="large" color="#ffffff" />
//       </View>
//     );
//   }

//   // Permission denied state
//   if (!hasPermission) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.text}>Camera permission denied</Text>
//         <Text style={styles.subText}>
//           Please enable camera access in your device settings
//         </Text>
//       </View>
//     );
//   }

//   // No device available
//   if (!device) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.text}>No camera available</Text>
//         <Text style={styles.subText}>
//           Your device may not have a camera or it failed to initialize.
//         </Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Camera
//         style={StyleSheet.absoluteFill}
//         device={device}
//         isActive={isFocused}
//         photo={true}
//         onInitialized={() => console.log('✅ Camera initialized')}
//         onError={handleCameraError}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'black',
//   },
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//     backgroundColor: 'black',
//   },
//   text: {
//     fontSize: 18,
//     color: 'white',
//     textAlign: 'center',
//   },
//   subText: {
//     fontSize: 14,
//     color: '#999',
//     textAlign: 'center',
//     marginTop: 10,
//   },
// });

// export default CameraScreen;


import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
  Platform,
  Alert,
} from 'react-native';
import {Camera, useCameraDevices} from 'react-native-vision-camera';
import {useIsFocused} from '@react-navigation/native';

const CameraScreen = () => {
  const [hasPermission, setHasPermission] = useState(null); // null = checking, false = denied, true = granted
  const [isLoading, setIsLoading] = useState(true);
  const devices = useCameraDevices();
  const [device, setDevice] = useState(null);
  const isFocused = useIsFocused();

  // Select camera device when devices are available
  useEffect(() => {
    console.log('📷 Devices updated:', devices);
    if (devices.back) {
      console.log('✅ Selected back camera:', devices.back);
      setDevice(devices.back);
    } else if (devices.front) {
      console.log('✅ Selected front camera:', devices.front);
      setDevice(devices.front);
    } else if (Object.keys(devices).length === 0) {
      console.log('⌛ Waiting for camera devices...');
    } else {
      console.log('❌ No suitable camera devices found:', devices);
    }
  }, [devices]);

  // Request camera permission
  const requestCameraPermission = useCallback(async () => {
    try {
      let status = await Camera.getCameraPermissionStatus();
      console.log('📷 Initial camera permission status:', status);

      if (status === 'not-determined') {
        console.log('📷 Requesting camera permission...');
        status = await Camera.requestCameraPermission();
        console.log('📷 Permission request result:', status);
      }

      if (status === 'authorized' || status === 'granted') {
        console.log('✅ Camera permission granted');
        setHasPermission(true);
      } else {
        console.log('❌ Camera permission denied:', status);
        setHasPermission(false);
        Alert.alert(
          'Camera Permission Denied',
          'Please enable camera access in your device settings to use this feature.',
          [{text: 'OK'}],
        );
      }
    } catch (error) {
      console.error('❌ Error requesting camera permission:', error);
      setHasPermission(false);
      Alert.alert(
        'Error',
        'Failed to request camera permission. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    requestCameraPermission();
  }, [requestCameraPermission]);

  // Handle camera errors
  const handleCameraError = useCallback(error => {
    console.error('❌ Camera error:', error.code, error.message);
    Alert.alert('Camera Error', `An error occurred: ${error.message}`);
  }, []);

  // Loading state (permissions or initial load)
  if (isLoading || hasPermission === null) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Checking camera permissions...</Text>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  // Permission denied state
  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Camera permission denied</Text>
        <Text style={styles.subText}>
          Please enable camera access in your device settings
        </Text>
      </View>
    );
  }

  // Waiting for camera devices
  if (!device && Object.keys(devices).length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Initializing camera...</Text>
        <Text style={styles.subText}>
          Please wait while we detect your camera.
        </Text>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  // No camera available
  if (!device) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>No camera available</Text>
        <Text style={styles.subText}>
          Your device may not have a camera or it failed to initialize.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isFocused}
        photo={true}
        onInitialized={() => console.log('✅ Camera initialized')}
        onError={handleCameraError}
      />
      <Text style={styles.debugText}>
        Camera Active: {isFocused ? 'Yes' : 'No'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'black',
  },
  text: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
  subText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default CameraScreen;
