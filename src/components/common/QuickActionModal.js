import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
  StyleSheet,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import {quickActions} from '../../utils/Constants';
import Colors from '../../utils/Colors';

const QuickActionsModal = ({visible, onClose}) => {
  const navigation = useNavigation();
  const [expandedItem, setExpandedItem] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);

  // Internal state to control actual Modal visibility
  const [isModalVisible, setIsModalVisible] = useState(visible);

  const [fadeAnim] = useState(new Animated.Value(0)); // background opacity
  const [slideAnim] = useState(new Animated.Value(300)); // modal translateY

  const handleDirectNavigation = routeName => {
    // reset states right away
    setExpandedItem(null);
    setSelectedAction(null);

    // close modal
    onClose();

    // navigate after animation
    setTimeout(() => {
      navigation.navigate(routeName);
    }, 300);
  };

  const navigationMap = {
    'Sales Invoice': 'salesInvoice',
    'Purchase Invoice': 'purchaseInvoice',
    'Sales Orders': 'salesOrders',
    'Purchase Orders': 'purchaseOrders',
    'Credit Note': 'creditNote',
    'Debit Note': 'debitNote',
    'Delivery Note': 'deliveryNote',
    'Payment Voucher': 'paymentVoucher',
    'Receipt Voucher': 'receiptVoucher',
    'Contra Voucher': 'contraVoucher',
    'Journal Voucher': 'journalVoucher',
  };

  useEffect(() => {
    if (visible) {
      setIsModalVisible(true); // show modal first
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 10,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // animate out first
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 300,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsModalVisible(false); // hide modal after animation
        setExpandedItem(null);
        setSelectedAction(null);
      });
    }
  }, [visible]);

  const toggleExpand = id => {
    setExpandedItem(expandedItem === id ? null : id);
    setSelectedAction(expandedItem === id ? null : id);
  };

  return (
    <Modal visible={isModalVisible} animationType="none" transparent>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View
          style={[modalStyles.modalContainer, {opacity: fadeAnim}]}>
          <TouchableWithoutFeedback>
            <Animated.View
              style={[
                modalStyles.modalContent,
                {transform: [{translateY: slideAnim}]},
              ]}>
              <Text style={modalStyles.headerText}>Quick Actions</Text>
              <FlatList
                data={quickActions}
                removeClippedSubviews={false}
                keyExtractor={item => item.id}
                keyboardShouldPersistTaps="handled"
                renderItem={({item}) => (
                  <>
                    <View
                      style={[
                        modalStyles.actionContainer,
                        selectedAction === item.id
                          ? modalStyles.selectedAction
                          : null,
                      ]}>
                      <TouchableOpacity
                        style={modalStyles.actionItem}
                        onPress={() => {
                          const itemName = item.name.trim();

                          if (itemName === 'Quotations') {
                            handleDirectNavigation('quotation');
                            return;
                          }

                          if (itemName === 'Voucher') {
                            toggleExpand(item.id);
                            return;
                          }

                          toggleExpand(item.id);
                        }}>
                        <View
                          style={[
                            modalStyles.iconContainer,
                            {
                              backgroundColor: item.iconBg,
                              borderColor: item.iconBorderColor,
                            },
                          ]}>
                          <Icon name={item.icon} size={20} color="#fff" />
                        </View>
                        <Text style={modalStyles.actionText}>{item.name}</Text>
                        {item.name !== 'Quotations' && (
                          <Icon
                            name={
                              expandedItem === item.id
                                ? 'chevron-up'
                                : 'chevron-down'
                            }
                            size={20}
                            color="#666"
                          />
                        )}
                      </TouchableOpacity>
                    </View>

                    {expandedItem === item.id && item.name !== 'Quotations' && (
                      <View style={modalStyles.subOptionsContainer}>
                        {item.subOptions.map((sub, index) => (
                          <TouchableOpacity
                            key={index}
                            style={modalStyles.subOptionItem}
                            onPress={() => {
                              onClose();
                              const routeName = navigationMap[sub];
                              if (routeName) {
                                setTimeout(() => {
                                  navigation.navigate(routeName);
                                }, 300);
                              }
                            }}>
                            <Text style={modalStyles.subOptionText}>{sub}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </>
                )}
              />
              <TouchableOpacity
                style={modalStyles.closeButton}
                onPress={onClose}>
                <Icon name="x" size={24} color="#fff" />
              </TouchableOpacity>
            </Animated.View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const modalStyles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  modalContent: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden', // <- prevents flicker at corners
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1F2736',
  },
  actionContainer: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginVertical: 5,
    overflow: 'hidden',
  },
  selectedAction: {
    backgroundColor: '#C8E6C9',
    borderWidth: 1,
    borderColor: 'green',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
  },
  actionText: {fontSize: 16, color: Colors.black, flex: 1},
  subOptionsContainer: {
    backgroundColor: Colors.white,
    marginBottom: 5,
    borderRadius: 10,
    overflow: 'hidden',
    paddingVertical: 5,
  },
  subOptionItem: {
    paddingVertical: 10,
    paddingLeft: 30,
  },
  subOptionText: {fontSize: 14, color: Colors.secondaryText},
  closeButton: {
    alignSelf: 'center',
    marginTop: 15,
    backgroundColor: '#07624C',
    borderWidth: 1,
    borderColor: '#00503D',
    padding: 10,
    borderRadius: 50,
  },
});

export default QuickActionsModal;
