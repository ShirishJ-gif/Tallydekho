import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import Header from '../../common/Header';
import Colors from '../../../utils/Colors';
import BuyCreditModal from './Components/BuyCreditModal';
import MultiUserAccessModal from './Components/MultiUserAccessModal';

const LicenseScreen = () => {
  const navigation = useNavigation();
  const [creditPreferences, setCreditPreferences] = useState({
    email: true,
    whatsapp: false,
    sms: false,
  });
  const [isBuyCreditModalVisible, setIsBuyCreditModalVisible] = useState(false);
  const [selectedCreditOption, setSelectedCreditOption] = useState('500');
  const [isMultiUserAccessModalVisible, setIsMultiUserAccessModalVisible] =
    useState(false);

  const togglePreference = key => {
    setCreditPreferences(prev => {
      if (prev[key] === true) {
        return {...prev, [key]: false};
      } else {
        return {...prev, [key]: true};
      }
    });
  };

  const handleBuyCredit = () => {
    setIsBuyCreditModalVisible(true);
  };

  const closeBuyCreditModal = () => {
    setIsBuyCreditModalVisible(false);
  };

  const handleCreditOptionSelect = option => {
    setSelectedCreditOption(option);
  };

  const handleBuyNow = () => {
    console.log(`Buying ${selectedCreditOption} credits`);
    // Handle purchase logic here
    closeBuyCreditModal();
  };

  const handleAddSeat = () => {
    setIsMultiUserAccessModalVisible(true);
  };

  const handleAddTeamSeat = () => {
    setIsMultiUserAccessModalVisible(true);
  };

  const handleNotifyMe = () => {
    console.log('User wants to be notified about Multi-User Access feature');
    // Handle notification signup logic here
    setIsMultiUserAccessModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Header title="License" leftIcon="chevron-left" />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <Image
          source={require('../../../assets/pricing.png')}
          style={styles.image}
        />

        {/* Outer Container */}
        <View style={styles.outerContainer}>
          {/* Inner Box with Plan, Seats, etc. */}
          <View style={styles.innerBox}>
            {/* Plan Information */}
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Plan</Text>
              <Text style={styles.infoValue}>Free - 1 (1/1 Users)</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Seats</Text>
              <View style={styles.seatContainer}>
                <Text style={styles.infoValue}>1 Seat</Text>
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={handleAddSeat}>
                  <Icon name="plus" size={16} color="#667085" />
                  <Text style={styles.addButtonText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Notification Credits</Text>
              <Text style={styles.infoValue}>28/200 Available</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Expires</Text>
              <Text style={styles.infoValue}>Never</Text>
            </View>

            {/* Buy Credit Button */}
            <View style={styles.buyCreditContainer}>
              <TouchableOpacity
                style={styles.buyCreditButton}
                onPress={handleBuyCredit}>
                <Text style={styles.buyCreditText}>Buy Credit</Text>
                <Icon name="chevron-right" size={16} color={Colors.white} />
              </TouchableOpacity>
            </View>

            {/* Team Seats */}
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Team Seats</Text>
              <View style={styles.seatContainer}>
                <Text style={styles.infoValue}>1 Seat</Text>
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={handleAddTeamSeat}>
                  <Icon name="plus" size={16} color="#667085" />
                  <Text style={styles.addButtonText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Use Credits For Section - All in same row */}
          <View style={styles.creditsSection}>
            <Text style={styles.creditsSectionTitle}>Use Credits For</Text>

            <View style={styles.preferencesRow}>
              <TouchableOpacity
                style={styles.preferenceItem}
                onPress={() => togglePreference('email')}
                activeOpacity={0.7}>
                <View
                  style={[
                    styles.checkboxContainer,
                    creditPreferences.email && styles.checkedCheckbox,
                  ]}>
                  {creditPreferences.email && (
                    <Icon name="check" size={16} color={Colors.white} />
                  )}
                </View>
                <Text style={styles.preferenceText}>Email</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.preferenceItem}
                onPress={() => togglePreference('whatsapp')}
                activeOpacity={0.7}>
                <View
                  style={[
                    styles.checkboxContainer,
                    creditPreferences.whatsapp && styles.checkedCheckbox,
                  ]}>
                  {creditPreferences.whatsapp && (
                    <Icon name="check" size={16} color={Colors.white} />
                  )}
                </View>
                <Text style={styles.preferenceText}>WhatsApp</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.preferenceItem}
                onPress={() => togglePreference('sms')}
                activeOpacity={0.7}>
                <View
                  style={[
                    styles.checkboxContainer,
                    creditPreferences.sms && styles.checkedCheckbox,
                  ]}>
                  {creditPreferences.sms && (
                    <Icon name="check" size={16} color={Colors.white} />
                  )}
                </View>
                <Text style={styles.preferenceText}>SMS</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Buy Credit Modal */}
      <BuyCreditModal
        visible={isBuyCreditModalVisible}
        onClose={closeBuyCreditModal}
        selectedCreditOption={selectedCreditOption}
        onCreditOptionSelect={handleCreditOptionSelect}
        onBuyNow={handleBuyNow}
      />

      {/* Multi User Access Modal */}
      <MultiUserAccessModal
        visible={isMultiUserAccessModalVisible}
        onClose={() => setIsMultiUserAccessModalVisible(false)}
        onNotify={handleNotifyMe}
      />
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
  scrollContent: {
    padding: 12,
    paddingTop: 8,
  },
  outerContainer: {
    backgroundColor: Colors.white,
    padding: 12,
  },
  innerBox: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  image: {
    width: '100%',
    height: undefined,
    aspectRatio: 1.1, // Adjust this value based on your image's natural aspect ratio
    resizeMode: 'contain',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#667085',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111111',
  },
  seatContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#667085',
  },
  buyCreditContainer: {
    // paddingVertical: 10,
  },
  buyCreditButton: {
    backgroundColor: '#07624C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
    marginTop: 4,
  },
  buyCreditText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
  creditsSection: {
    marginTop: 10,
  },
  creditsSectionTitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#667085',
    marginBottom: 12,
    marginTop: 6,
  },
  preferencesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  preferenceItem: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
  },
  checkboxContainer: {
    marginRight: 12,
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedCheckbox: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  preferenceText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#111111',
  },
});

export default LicenseScreen;
