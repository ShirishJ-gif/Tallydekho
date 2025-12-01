import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Animated,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import Colors from '../../../utils/Colors';
import Header from '../../common/Header';
import CustomBottomButton from '../../common/BottomButton';
import PairedDeviceCard from './Components/PairedDeviceCard';
import {Logger} from '../../../services/utils/logger';
import {AuthContext} from '../../../context/AuthContext';
import {useAuth} from '../../../hooks/useAuth';
import {
  unpairDevice,
  fetchPairing,
  handlePairNow as pairNow,
  handleUnpair as unpair,
} from './utils/pairingUtils';
import {
  handleCodeChange,
  handleKeyPress,
  handleCancelPairing,
} from './utils/pairingHandlers';
import {formatDate, initializePairState} from './utils/pairingHelpers';
import {setupBlinkAnimation} from './utils/pairingAnimation';

const TallyERPSync = () => {
  const navigation = useNavigation();
  const [code, setCode] = useState(['', '', '', '']);
  const [showModal, setShowModal] = useState(false);
  const [isPairing, setIsPairing] = useState(false);
  const [lastSync, setLastSync] = useState(null);
  const [isPaired, setIsPaired] = useState(false);
  const inputRefs = useRef([]);

  const {companies, fetchCompaniesData, setCompanies} = useAuth(AuthContext);

  // Animation values for blinking dots
  const dot1Opacity = useRef(new Animated.Value(1)).current;
  const dot2Opacity = useRef(new Animated.Value(1)).current;
  const dot3Opacity = useRef(new Animated.Value(1)).current;

  // Blinking animation effect
  useEffect(() => {
    setupBlinkAnimation(isPairing, dot1Opacity, dot2Opacity, dot3Opacity);
  }, [isPairing, dot1Opacity, dot2Opacity, dot3Opacity]);

  // Fetch pairing details when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      fetchPairing({
        setLastSync,
        setCompanies,
        fetchCompaniesData,
        setIsPaired,
        setCode,
      }).catch(err => {
        Logger.error('Failed to fetch pairing on focus', err);
      });
    }, []),
  );

  // Initialize pairing state on mount
  useEffect(() => {
    initializePairState({
      setIsPaired,
      setCode,
      setLastSync,
      fetchPairing: async () => {
        await fetchPairing({
          setLastSync,
          setCompanies,
          fetchCompaniesData,
          setIsPaired,
          setCode,
        });
      },
      fetchCompaniesData,
      companiesLength: companies.length,
    });
  }, []);

  // Wrapper functions for handlers
  const handlePairNowWrapper = async () => {
    const fullCode = code.join('');
    await pairNow({
      fullCode,
      setIsPairing,
      setLastSync,
      setIsPaired,
      fetchPairingFn: async () => {
        await fetchPairing({
          setLastSync,
          setCompanies,
          fetchCompaniesData,
          setIsPaired,
          setCode,
        });
      },
      fetchCompaniesData,
      setCompanies,
      setCode,
    });
  };

  const handleUnpairWrapper = () => {
    unpair({
      unpairDevice: () =>
        unpairDevice({
          setCompanies,
          fetchCompaniesData,
          setIsPaired,
          setCode,
        }),
    });
  };

  const handleCodeChangeWrapper = (text, index) => {
    handleCodeChange(text, index, code, setCode, inputRefs);
  };

  const handleKeyPressWrapper = (e, index) => {
    handleKeyPress(e, index, code, inputRefs);
  };

  const handleCancelPairingWrapper = () => {
    handleCancelPairing(setIsPairing, setCode);
  };

  const openTallyDekhoWebsite = () => {
    navigation.navigate('TallyDekhoWebView', {
      url: 'https://www.tallydekho.com',
    });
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
                      onChangeText={text => handleCodeChangeWrapper(text, index)}
                      onKeyPress={e => handleKeyPressWrapper(e, index)}
                      placeholder="-"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      maxLength={1}
                      textAlign="center"
                      selectTextOnFocus
                    />
                  ))}
                </View>

                <Text style={styles.instructionText}>Enter 4-digit code</Text>

                <TouchableOpacity
                  style={[
                    styles.pairButton,
                    !isCodeComplete && styles.pairButtonDisabled,
                  ]}
                  onPress={handlePairNowWrapper}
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
                  onPress={handleCancelPairingWrapper}>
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
          <PairedDeviceCard
            lastSync={lastSync}
            companies={companies.map(c => c.name)}
            onUnpair={handleUnpairWrapper}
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
    // flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    // justifyContent: 'center',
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
