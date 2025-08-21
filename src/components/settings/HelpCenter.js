import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {TextSemibold} from '../../utils/CustomText';
import Colors from '../../utils/Colors';
import Header from '../common/Header';

const HelpCenter = ({navigation}) => {
  const [expandedSections, setExpandedSections] = useState({
    pairTally: false,
    purchaseCredits: false,
    changeGSTIN: true,
  });
  const [chatInput, setChatInput] = useState('');

  const toggleSection = sectionId => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      console.log('Sending message:', chatInput);
      setChatInput('');
      // Handle AI chatbot logic here
    }
  };

  const renderFAQSection = (id, title, content) => (
    <View style={styles.faqItem}>
      <TouchableOpacity
        style={styles.faqHeader}
        onPress={() => toggleSection(id)}>
        <Text style={styles.faqTitle}>{title}</Text>
        <Ionicons
          name={expandedSections[id] ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#6B7280"
        />
      </TouchableOpacity>
      {expandedSections[id] && (
        <View style={styles.faqContent}>
          <Text style={styles.faqText}>{content}</Text>
        </View>
      )}
    </View>
  );

  return (
    <>
      <Header
        title="Help Center"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}>
          {/* AI Chatbot Section */}
          <View style={styles.chatbotSection}>
            <View style={styles.tallyDekhoBanner}>
              <View style={styles.bannerHeader}>
                <View style={styles.tallyIcon}>
                  <Ionicons name="sparkles" size={20} color="#10B981" />
                </View>
                <Text style={styles.tallyDekhoText}>Tally Dekho</Text>
              </View>
              <Text style={styles.bannerDescription}>
                Ask me anything about TallyDekho in your own language.
              </Text>
            </View>

            <View style={styles.chatInputContainer}>
              <TextInput
                style={styles.chatInput}
                placeholder="Ask anything"
                value={chatInput}
                onChangeText={setChatInput}
                placeholderTextColor={'#8F939E'}
                multiline
              />

              <View style={styles.bottomRow}>
                <View style={styles.iconOptions}>
                  <TouchableOpacity style={styles.iconOption}>
                    <Ionicons name="add" size={20} color="#6B7280" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.iconOption}>
                    <Ionicons
                      name="ellipsis-horizontal"
                      size={20}
                      color="#6B7280"
                    />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={styles.sendButton}
                  onPress={handleSendMessage}>
                  <Text style={styles.sendButtonText}>Send</Text>
                  <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* FAQ Section */}
          <View style={styles.faqSection}>
            <Text style={styles.faqSectionTitle}>
              Frequently Asked Questions
            </Text>

            {renderFAQSection(
              'pairTally',
              'How do I pair with Tally?',
              'To pair with Tally, ensure both devices are on the same network. Go to Settings > Tally Sync and follow the pairing instructions.',
            )}

            {renderFAQSection(
              'purchaseCredits',
              'Purchase credits?',
              'You can purchase credits through the License section in Settings. Choose from various credit packages based on your needs.',
            )}

            {renderFAQSection(
              'changeGSTIN',
              'How to change GSTIN?',
              'To update your GSTIN, go to Settings > Tax Information, then click Edit GSTIN. Enter your new GSTIN and upload the required proof. Changes will reflect after verification.',
            )}
          </View>
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FA',
  },
  scrollView: {
    flex: 1,
    padding: 12,
  },
  chatbotSection: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tallyDekhoBanner: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    // Adding subtle gradient effect with shadow
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    justifyContent: 'center',
  },
  tallyIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  tallyDekhoText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bannerDescription: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    opacity: 0.95,
  },
  chatInputContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: Colors.white,
  },
  chatInput: {
    minHeight: 80,
    maxHeight: 120,
    fontSize: 14,
    color: '#111827',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 8,
    textAlignVertical: 'top',
    lineHeight: 20,
  },
  sendButton: {
    backgroundColor: '#07624C',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 19,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginRight: 4,
  },
  faqSection: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  faqSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  faqItem: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  faqTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    flex: 1,
  },
  faqContent: {
    padding: 12,
    backgroundColor: Colors.white,
  },
  faqText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6B7280',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#F4F5FA',
  },
  iconOptions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconOption: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
});

export default HelpCenter;
