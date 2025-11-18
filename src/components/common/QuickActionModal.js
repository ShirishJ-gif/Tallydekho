import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import {quickActions} from '../../utils/Constants';
import Colors from '../../utils/Colors';
import CustomAnimatedModal from './CustomAnimatedModal';

const QuickActionsModal = ({visible, onClose}) => {
  const navigation = useNavigation();
  const [expandedItem, setExpandedItem] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);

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

  const toggleExpand = id => {
    setExpandedItem(expandedItem === id ? null : id);
    setSelectedAction(expandedItem === id ? null : id);
  };

  return (
    <CustomAnimatedModal
      visible={visible}
      onClose={onClose}
      title="Quick Actions"
      overlayColor="rgba(0, 0, 0, 0.2)">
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
                selectedAction === item.id ? modalStyles.selectedAction : null,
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
                      expandedItem === item.id ? 'chevron-up' : 'chevron-down'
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
      <TouchableOpacity style={modalStyles.closeButton} onPress={onClose}>
        <Icon name="x" size={24} color="#fff" />
      </TouchableOpacity>
    </CustomAnimatedModal>
  );
};

const modalStyles = StyleSheet.create({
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
