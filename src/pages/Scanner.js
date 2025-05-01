// import React, {useState, useEffect} from 'react';
// import {
//   View,
//   Text,
//   PermissionsAndroid,
//   Platform,
//   Alert,
//   StyleSheet,
//   TouchableOpacity,
//   Linking,
// } from 'react-native';
// import {Camera} from 'react-native-camera-kit';
// import {launchImageLibrary} from 'react-native-image-picker';

// const ScannerScreen = () => {
//   const [code, setCode] = useState(null);
//   const [hasPermission, setHasPermission] = useState(false);
//   const [scanned, setScanned] = useState(false);
//   const [flashOn, setFlashOn] = useState(false);

//   useEffect(() => {
//     const requestCameraPermission = async () => {
//       if (Platform.OS === 'android') {
//         try {
//           const granted = await PermissionsAndroid.request(
//             PermissionsAndroid.PERMISSIONS.CAMERA,
//             {
//               title: 'Camera Permission',
//               message: 'App needs access to your camera to scan QR codes.',
//               buttonPositive: 'OK',
//               buttonNegative: 'Cancel',
//             },
//           );
//           setHasPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
//         } catch (err) {
//           console.warn(err);
//           Alert.alert(
//             'Permission Error',
//             'Failed to request camera permission.',
//           );
//         }
//       } else {
//         setHasPermission(true);
//       }
//     };

//     requestCameraPermission();
//   }, []);

//   const handleReadCode = event => {
//     if (!scanned && event.nativeEvent?.codeStringValue) {
//       setScanned(true);
//       setCode(event.nativeEvent.codeStringValue);
//     }
//   };

//   const handleGalleryScan = async () => {
//     try {
//       const result = await launchImageLibrary({mediaType: 'photo'});
//       if (result?.assets?.length) {
//         const imageUri = result.assets[0].uri;
//         const scannedResult = await Camera.readBarcodeFromImage(imageUri);
//         if (scannedResult) {
//           setScanned(true);
//           setCode(scannedResult);
//         } else {
//           Alert.alert('No QR code found in image.');
//         }
//       }
//     } catch (err) {
//       console.warn(err);
//       Alert.alert('Error', 'Failed to scan from image.');
//     }
//   };

//   const handleFlashToggle = () => setFlashOn(prev => !prev);

//   const handleResetScan = () => {
//     setScanned(false);
//     setCode(null);
//   };

//   const handleLinkPress = () => {
//     if (code?.startsWith('http')) {
//       Linking.openURL(code).catch(() =>
//         Alert.alert('Error', 'Failed to open the URL.'),
//       );
//     } else {
//       Alert.alert('Invalid Link', 'Scanned data is not a valid URL.');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       {!hasPermission ? (
//         <Text style={styles.permissionText}>
//           Requesting camera permission...
//         </Text>
//       ) : (
//         <>
//           {!scanned ? (
//             <>
//               <Camera
//                 style={styles.camera}
//                 showFrame={false}
//                 scanBarcode={true}
//                 onReadCode={handleReadCode}
//                 flashMode={flashOn ? 'torch' : 'off'}
//               />
//               <View style={styles.customFrame} pointerEvents="none" />
//               <View style={styles.buttonRow}>
//                 <TouchableOpacity
//                   style={styles.button}
//                   onPress={handleFlashToggle}>
//                   <Text style={styles.buttonText}>
//                     Flash: {flashOn ? 'ON' : 'OFF'}
//                   </Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   style={styles.button}
//                   onPress={handleGalleryScan}>
//                   <Text style={styles.buttonText}>Scan from Gallery</Text>
//                 </TouchableOpacity>
//               </View>
//             </>
//           ) : (
//             <View style={styles.resultContainer}>
//               <Text style={styles.resultLabel}>Scanned QR Code:</Text>
//               <TouchableOpacity onPress={handleLinkPress}>
//                 <Text style={styles.codeText}>{code}</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.button, {marginTop: 20}]}
//                 onPress={handleResetScan}>
//                 <Text style={styles.buttonText}>Scan Again</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {flex: 1, backgroundColor: '#000'},
//   permissionText: {
//     fontSize: 18,
//     textAlign: 'center',
//     marginTop: 20,
//     color: '#fff',
//   },
//   camera: {flex: 1},
//   customFrame: {
//     position: 'absolute',
//     top: '30%',
//     left: '15%',
//     height: 250,
//     width: 250,
//     borderWidth: 2,
//     borderColor: 'white',
//     borderRadius: 6,
//     zIndex: 1,
//   },
//   buttonRow: {
//     position: 'absolute',
//     bottom: 30,
//     flexDirection: 'row',
//     justifyContent: 'space-evenly',
//     width: '100%',
//     paddingHorizontal: 20,
//     zIndex: 2,
//   },
//   button: {
//     backgroundColor: '#1e90ff',
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     borderRadius: 8,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   resultContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   resultLabel: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#fff',
//   },
//   codeText: {
//     fontSize: 18,
//     color: 'lightgreen',
//     textAlign: 'center',
//     textDecorationLine: 'underline',
//   },
// });

// export default ScannerScreen;

//Perfect for the current

// import React, {useState, useEffect} from 'react';
// import {
//   View,
//   Text,
//   PermissionsAndroid,
//   Platform,
//   Alert,
//   StyleSheet,
//   TouchableOpacity,
//   Linking,
// } from 'react-native';
// import {Camera} from 'react-native-camera-kit';
// import {launchImageLibrary} from 'react-native-image-picker';

// const ScannerScreen = () => {
//   const [code, setCode] = useState(null);
//   const [hasPermission, setHasPermission] = useState(false);
//   const [scanned, setScanned] = useState(false);
//   const [flashOn, setFlashOn] = useState(false);
//   const [canScan, setCanScan] = useState(false);

//   useEffect(() => {
//     const requestCameraPermission = async () => {
//       if (Platform.OS === 'android') {
//         try {
//           const granted = await PermissionsAndroid.request(
//             PermissionsAndroid.PERMISSIONS.CAMERA,
//             {
//               title: 'Camera Permission',
//               message: 'This app needs camera access to scan QR codes.',
//               buttonNeutral: 'Ask Me Later',
//               buttonNegative: 'Cancel',
//               buttonPositive: 'OK',
//             },
//           );
//           setHasPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
//         } catch (err) {
//           console.warn(err);
//           Alert.alert(
//             'Permission Error',
//             'Failed to request camera permission.',
//           );
//         }
//       } else {
//         setHasPermission(true);
//       }
//     };

//     requestCameraPermission();
//   }, []);

//   const handleReadCode = event => {
//     if (canScan && !scanned) {
//       setScanned(true);
//       setCode(event.nativeEvent.codeStringValue || 'No data found');
//       setCanScan(false); // Prevent scanning again unless user enables
//     }
//   };

//   const handleGalleryScan = async () => {
//     try {
//       const result = await launchImageLibrary({mediaType: 'photo'});
//       if (result?.assets?.length) {
//         const path = result.assets[0].uri;
//         const scannedResult = await Camera.readBarcodeFromImage(path);
//         if (scannedResult) {
//           setScanned(true);
//           setCode(scannedResult);
//         } else {
//           Alert.alert('No QR code found in image.');
//         }
//       }
//     } catch (err) {
//       console.warn(err);
//       Alert.alert('Error', 'Failed to scan from image.');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       {!hasPermission ? (
//         <Text style={styles.permissionText}>
//           Requesting camera permission...
//         </Text>
//       ) : (
//         <>
//           {!scanned ? (
//             <>
//               <Camera
//                 style={styles.camera}
//                 showFrame={false}
//                 scanBarcode={true}
//                 onReadCode={handleReadCode}
//                 flashMode={flashOn ? 'on' : 'off'}
//               />
//               <View style={styles.customFrame} pointerEvents="none" />
//               <View style={styles.buttonRow}>
//                 <TouchableOpacity
//                   style={styles.button}
//                   onPress={() => setFlashOn(!flashOn)}>
//                   <Text style={styles.buttonText}>
//                     Flash: {flashOn ? 'ON' : 'OFF'}
//                   </Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   style={styles.button}
//                   onPress={handleGalleryScan}>
//                   <Text style={styles.buttonText}>Scan from Gallery</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   style={[styles.button, canScan && styles.activeScanButton]}
//                   onPress={() => setCanScan(true)}>
//                   <Text style={styles.buttonText}>Scan Now</Text>
//                 </TouchableOpacity>
//               </View>
//             </>
//           ) : (
//             <View style={styles.resultContainer}>
//               <Text style={styles.resultLabel}>Scanned QR Code:</Text>
//               <TouchableOpacity
//                 onPress={() => {
//                   if (code && code.startsWith('http')) {
//                     Linking.openURL(code).catch(() =>
//                       Alert.alert('Error', 'Failed to open link'),
//                     );
//                   } else {
//                     Alert.alert(
//                       'Invalid Link',
//                       'Scanned data is not a valid URL.',
//                     );
//                   }
//                 }}>
//                 <Text style={styles.codeText}>{code}</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={[styles.button, {marginTop: 20}]}
//                 onPress={() => {
//                   setScanned(false);
//                   setCode(null);
//                 }}>
//                 <Text style={styles.buttonText}>Scan Again</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {flex: 1, backgroundColor: '#000'},
//   permissionText: {
//     fontSize: 18,
//     textAlign: 'center',
//     marginTop: 20,
//     color: '#fff',
//   },
//   camera: {
//     flex: 1,
//   },
//   customFrame: {
//     position: 'absolute',
//     top: '30%',
//     left: '15%',
//     height: 250,
//     width: 250,
//     borderWidth: 2,
//     borderColor: 'white',
//     borderRadius: 6,
//     zIndex: 1,
//   },
//   buttonRow: {
//     position: 'absolute',
//     bottom: 30,
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     width: '100%',
//     paddingHorizontal: 10,
//     zIndex: 2,
//   },
//   button: {
//     backgroundColor: '#1e90ff',
//     padding: 10,
//     borderRadius: 8,
//   },
//   activeScanButton: {
//     backgroundColor: 'green',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   resultContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   resultLabel: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#fff',
//   },
//   codeText: {
//     fontSize: 20,
//     color: 'lightgreen',
//     textAlign: 'center',
//     textDecorationLine: 'underline',
//   },
// });

// export default ScannerScreen;

// If photo from gallery is opened

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  PermissionsAndroid,
  Platform,
  Alert,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Image,
} from 'react-native';
import {Camera} from 'react-native-camera-kit';
import {launchImageLibrary} from 'react-native-image-picker';

const ScannerScreen = () => {
  const [code, setCode] = useState(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [scanRequested, setScanRequested] = useState(false);
  const [imageUri, setImageUri] = useState(null);

  useEffect(() => {
    const requestCameraPermission = async () => {
      if (Platform.OS === 'android') {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            {
              title: 'Camera Permission',
              message: 'This app needs camera access to scan QR codes.',
              buttonNeutral: 'Ask Me Later',
              buttonNegative: 'Cancel',
              buttonPositive: 'OK',
            },
          );
          setHasPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
        } catch (err) {
          console.warn(err);
          Alert.alert(
            'Permission Error',
            'Failed to request camera permission.',
          );
        }
      } else {
        setHasPermission(true);
      }
    };

    requestCameraPermission();
  }, []);

  const handleReadCode = event => {
    if (scanRequested && !scanned) {
      setScanned(true);
      setCode(event.nativeEvent.codeStringValue || 'No data found');
      setScanRequested(false);
    }
  };

  const handleGalleryScan = async () => {
    try {
      const result = await launchImageLibrary({mediaType: 'photo'});
      if (result?.assets?.length) {
        const uri = result.assets[0].uri;
        setImageUri(uri);

        // Add a delay before scanning
        setTimeout(async () => {
          try {
            // Scan the image after the delay
            const scannedResult = await Camera.readBarcodeFromImage(uri);
            if (scannedResult) {
              setScanned(true);
              setCode(scannedResult);
            } else {
              // Delayed response when no QR code is found
              Alert.alert('No QR code found in image.');
              setImageUri(null);
            }
          } catch (err) {
            console.warn(err);
            Alert.alert('Error', 'Failed to scan from image.');
            setImageUri(null);
          }
        }, 4000); // 4-second delay to give time for scanning
      }
    } catch (err) {
      console.warn(err);
      Alert.alert('Error', 'Failed to open image picker.');
    }
  };

  return (
    <View style={styles.container}>
      {!hasPermission ? (
        <Text style={styles.permissionText}>
          Requesting camera permission...
        </Text>
      ) : (
        <>
          {!scanned ? (
            <>
              {imageUri ? (
                <View style={styles.cameraWrapper}>
                  <Image
                    source={{uri: imageUri}}
                    style={styles.previewImage}
                    resizeMode="contain"
                  />
                </View>
              ) : (
                <Camera
                  style={styles.camera}
                  showFrame={false}
                  scanBarcode={true}
                  onReadCode={handleReadCode}
                  flashMode={flashOn ? 'on' : 'off'}
                />
              )}

              <View style={styles.customFrame} pointerEvents="none" />
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => setFlashOn(!flashOn)}>
                  <Text style={styles.buttonText}>
                    Flash: {flashOn ? 'ON' : 'OFF'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.button}
                  onPress={handleGalleryScan}>
                  <Text style={styles.buttonText}>Scan from Gallery</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => setScanRequested(true)}>
                  <Text style={styles.buttonText}>Scan Now</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <View style={styles.resultContainer}>
              <Text style={styles.resultLabel}>Scanned QR Code:</Text>
              <TouchableOpacity
                onPress={() => {
                  if (code && code.startsWith('http')) {
                    Linking.openURL(code).catch(() =>
                      Alert.alert('Error', 'Failed to open link'),
                    );
                  } else {
                    Alert.alert(
                      'Invalid Link',
                      'Scanned data is not a valid URL.',
                    );
                  }
                }}>
                <Text style={styles.codeText}>{code}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, {marginTop: 20}]}
                onPress={() => {
                  setScanned(false);
                  setCode(null);
                  setImageUri(null);
                  setScanRequested(false);
                }}>
                <Text style={styles.buttonText}>Scan Again</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#000'},
  permissionText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
    color: '#fff',
  },
  camera: {
    flex: 1,
  },
  customFrame: {
    position: 'absolute',
    top: '30%',
    left: '15%',
    height: 250,
    width: 250,
    borderWidth: 2,
    borderColor: 'white',
    borderRadius: 6,
    zIndex: 1,
  },
  cameraWrapper: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewImage: {
    width: '80%',
    height: '85%',
  },

  buttonRow: {
    position: 'absolute',
    bottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 20,
    zIndex: 2,
  },
  button: {
    backgroundColor: '#1e90ff',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  resultLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff',
  },
  codeText: {
    fontSize: 20,
    color: 'lightgreen',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});

export default ScannerScreen;
