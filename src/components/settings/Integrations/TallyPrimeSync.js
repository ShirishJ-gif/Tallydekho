import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Linking,
  Animated,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../../utils/Colors';
import Header from '../../common/Header';
import CustomBottomButton from '../../common/BottomButton';
import PairedDeviceCard from './Components/PairedDeviceCard';

const TallyERPSync = () => {
  const navigation = useNavigation();
  const [code, setCode] = useState(['', '', '', '']);
  const [showModal, setShowModal] = useState(false);
  const [isPairing, setIsPairing] = useState(false);
  const [isPaired, setIsPaired] = useState(false); // NEW: state for paired device
  const inputRefs = useRef([]);

  // Animation values for blinking dots
  const dot1Opacity = useRef(new Animated.Value(1)).current;
  const dot2Opacity = useRef(new Animated.Value(1)).current;
  const dot3Opacity = useRef(new Animated.Value(1)).current;
  // Blinking animation effect
  useEffect(() => {
    if (isPairing) {
      const blinkAnimation = () => {
        const animations = [
          Animated.sequence([
            Animated.timing(dot1Opacity, {
              toValue: 0.3,
              duration: 600,
              useNativeDriver: true,
            }),

            Animated.timing(dot1Opacity, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(dot2Opacity, {
              toValue: 0.3,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(dot2Opacity, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(dot3Opacity, {
              toValue: 0.3,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(dot3Opacity, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
          ]),
        ];
        Animated.stagger(200, animations).start(() => {
          if (isPairing) {
            blinkAnimation(); // Continue blinking while pairing
          }
        });
      };
      blinkAnimation();
    } else {
      dot1Opacity.setValue(1);
      dot2Opacity.setValue(1);
      dot3Opacity.setValue(1);
    }
  }, [isPairing, dot1Opacity, dot2Opacity, dot3Opacity]);

  const handleCodeChange = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePairNow = async () => {
    const fullCode = code.join('');
    if (fullCode.length === 4) {
      console.log('Pairing with code:', fullCode);
      setIsPairing(true);

      setTimeout(async () => {
        setIsPairing(false);
        setIsPaired(true);

        // Save paired state locally
        await AsyncStorage.setItem(
          'pairedDevice',
          JSON.stringify({
            code: fullCode,
            lastSync: new Date().toISOString(),
            companies: ['Maaruji Tech', 'Demo India'],
          }),
        );
      }, 5000);
    }
  };

  const handleUnpair = async () => {
    console.log('Unpair pressed');
    setIsPaired(false);
    setCode(['', '', '', '']);
    await AsyncStorage.removeItem('pairedDevice');
  };

  useEffect(() => {
    const loadPairedState = async () => {
      const stored = await AsyncStorage.getItem('pairedDevice');
      if (stored) {
        const parsed = JSON.parse(stored);
        setIsPaired(true);
        setCode(parsed.code.split('')); // restore code if you want
      }
    };
    loadPairedState();
  }, []);

  const handleCancelPairing = () => {
    setIsPairing(false);
    setCode(['', '', '', '']);
  };

  const openTallyDekhoWebsite = () => {
    Linking.openURL('https://www.tallydekho.com');
  };

  const isCodeComplete = code.every(digit => digit !== '');

  const LoadingDots = () => (
    <View style={styles.loadingContainer}>
      <Animated.View style={[styles.loadingDot, {opacity: dot1Opacity}]} />
      <Animated.View style={[styles.loadingDot, {opacity: dot2Opacity}]} />
      <Animated.View style={[styles.loadingDot, {opacity: dot3Opacity}]} />
    </View>
  );

  return (
    <>
      <Header
        title="Tally Prime Sync"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      <View style={styles.container}>
        {!isPaired ? (
          <View style={styles.contentCard}>
            <Text style={styles.pairLabel}>Pair Device</Text>

            {!isPairing ? (
              <>
                <View style={styles.codeInputContainer}>
                  {code.map((digit, index) => (
                    <TextInput
                      key={index}
                      ref={ref => (inputRefs.current[index] = ref)}
                      style={styles.codeInput}
                      value={digit}
                      onChangeText={text => handleCodeChange(text, index)}
                      placeholder="-"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      maxLength={1}
                      textAlign="center"
                    />
                  ))}
                </View>

                <Text style={styles.instructionText}>Enter 4-digit code</Text>

                <TouchableOpacity
                  style={[
                    styles.pairButton,

                    !isCodeComplete && styles.pairButtonDisabled,
                  ]}
                  onPress={handlePairNow}
                  disabled={!isCodeComplete}>
                  <Text style={styles.pairButtonText}>Pair Now</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.helpLink}
                  onPress={() => setShowModal(true)}>
                  <Text style={styles.helpLinkText}>
                    {' '}
                    Where do I find the code?{' '}
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <LoadingDots />

                <Text style={styles.statusText}>Awaiting Approval</Text>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelPairing}>
                  <Text style={styles.cancelButtonText}>Cancel Pairing</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.helpLink}
                  onPress={() => setShowModal(true)}>
                  <Text style={styles.helpLinkText}>
                    {' '}
                    Where do I find the code?{' '}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        ) : (
          // ✅ Show Paired Device after 5 sec

          <PairedDeviceCard
            lastSync="24 Jul 2025 10:12AM"
            companies={['Maaruji Tech', 'Demo India']}
            onUnpair={handleUnpair}
          />
        )}

        <Modal
          visible={showModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowModal(false)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowModal(false)}>
            <TouchableOpacity
              style={styles.modalContainer}
              activeOpacity={1}
              onPress={() => {}}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Where Do I Find The Code?</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowModal(false)}>
                  <Ionicons name="close" size={24} color="#6B7280" />
                </TouchableOpacity>
              </View>

              <ScrollView
                style={styles.modalContent}
                showsVerticalScrollIndicator={false}>
                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>1.</Text>
                  <Text style={styles.modalInstructionText}>
                    On the desktop where Tally is installed, open your web
                    browser and visit{' '}
                    <Text
                      style={styles.highlightedText}
                      onPress={openTallyDekhoWebsite}>
                      www.tallydekho.com
                    </Text>
                  </Text>
                </View>

                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>2.</Text>
                  <Text style={styles.modalInstructionText}>
                    Download the{' '}
                    <Text style={styles.boldText}>
                      TallyDekho Desktop Application.
                    </Text>
                  </Text>
                </View>

                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>3.</Text>
                  <Text style={styles.modalInstructionText}>
                    Run the setup file and complete the installation process.
                  </Text>
                </View>

                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>4.</Text>
                  <Text style={styles.modalInstructionText}>
                    Open the application and{' '}
                    <Text style={styles.boldText}>sync the company.</Text>
                  </Text>
                </View>

                <View style={styles.instructionItem}>
                  <Text style={styles.instructionNumber}>5.</Text>
                  <Text style={styles.modalInstructionText}>
                    Once the company is successfully synced, a{' '}
                    <Text style={styles.boldText}>4-digit code</Text> will be
                    displayed in the TallyDekho desktop application.
                  </Text>
                </View>
              </ScrollView>

              <CustomBottomButton buttonText="Download" />
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FA',
    padding: 12,
  },
  contentCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    
  },
  pairLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#111827',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  codeInputContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  codeInput: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
  },
  instructionText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
  pairButton: {
    backgroundColor: '#07624C',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  pairButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  pairButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  helpLink: {
    paddingVertical: 8,
  },
  helpLinkText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  statusText: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 16,
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: '#F7F9FC',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '500',
  },
  // Loading animation styles
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  loadingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    marginHorizontal: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2736',
  },
  closeButton: {
    padding: 4,
  },
  modalContent: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  instructionNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
    marginRight: 12,
    marginTop: 2,
  },
  modalInstructionText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  highlightedText: {
    color: '#10B981',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  boldText: {
    fontWeight: '600',
  },
});

export default TallyERPSync;
