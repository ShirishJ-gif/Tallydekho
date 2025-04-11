// import React, { useState, useEffect } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';

// const QuickActionsModal = ({ visible, onClose }) => {
//     const [expandedItem, setExpandedItem] = useState(null);
//     const [selectedAction, setSelectedAction] = useState(null);

//     const quickActions = [
//         { id: '1', name: 'Invoice', icon: 'file-text', iconBg: '#C8E6C9', subOptions: ['Sales Invoice', 'Purchase Invoice'] },
//         { id: '2', name: 'Quotations', icon: 'file', iconBg: '#FF9800', subOptions: ['Sales Invoice', 'Purchase Invoice'] },
//         { id: '3', name: 'Order', icon: 'shopping-cart', iconBg: '#2196F3', subOptions: ['Sales Invoice', 'Purchase Invoice'] },
//         { id: '4', name: 'Voucher', icon: 'credit-card', iconBg: '#FF9800', subOptions: ['Sales Invoice', 'Purchase Invoice'] },
//         { id: '5', name: 'Notes', icon: 'clipboard', iconBg: '#673AB7', subOptions: ['Sales Invoice', 'Purchase Invoice'] },
//     ];

//     useEffect(() => {
//         if (!visible) {
//             setExpandedItem(null);
//             setSelectedAction(null);
//         }
//     }, [visible]);

//     const toggleExpand = (id) => {
//         setExpandedItem(expandedItem === id ? null : id);
//         setSelectedAction(expandedItem === id ? null : id);
//     };

//     return (
//         <Modal visible={visible} animationType="slide" transparent>
//             <View style={styles.modalContainer}>
//                 <View style={styles.modalContent}>
//                     <Text style={styles.headerText}>Quick Actions</Text>
//                     <FlatList
//                         data={quickActions}
//                         keyExtractor={(item) => item.id}
//                         renderItem={({ item }) => (
//                             <>
//                                 {/* Parent Container */}
//                                 <View
//                                     style={[
//                                         styles.actionContainer,
//                                         selectedAction === item.id ? styles.selectedAction : null,
//                                     ]}
//                                 >
//                                     <TouchableOpacity
//                                         style={styles.actionItem}
//                                         onPress={() => toggleExpand(item.id)}
//                                     >
//                                         <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
//                                             <Icon name={item.icon} size={20} color="#fff" />
//                                         </View>
//                                         <Text style={styles.actionText}>{item.name}</Text>
//                                         <Icon name={expandedItem === item.id ? 'chevron-up' : 'chevron-down'} size={20} color="#666" />
//                                     </TouchableOpacity>
//                                 </View>

//                                 {/* Separate Child Container */}
//                                 {expandedItem === item.id && (
//                                     <View style={styles.subOptionsContainer}>
//                                         {item.subOptions.map((sub, index) => (
//                                             <TouchableOpacity key={index} style={styles.subOptionItem}>
//                                                 <Text style={styles.subOptionText}>{sub}</Text>
//                                             </TouchableOpacity>
//                                         ))}
//                                     </View>
//                                 )}
//                             </>
//                         )}
//                     />
//                     <TouchableOpacity style={styles.closeButton} onPress={onClose}>
//                         <Icon name="x" size={24} color="#fff" />
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </Modal>
//     );
// };

// const BottomNav = () => {
//     const [modalVisible, setModalVisible] = useState(false);

//     return (
//         <View style={styles.container}>
//             <QuickActionsModal visible={modalVisible} onClose={() => setModalVisible(false)} />

//             <View style={styles.navContainer}>
//                 <TouchableOpacity style={styles.navItem}>
//                     <Icon name="home" size={24} color="#000" />
//                     <Text style={styles.navText}>Home</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.navItem}>
//                     <Icon name="bar-chart-2" size={24} color="#000" />
//                     <Text style={styles.navText}>Stocks</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.plusButton} onPress={() => setModalVisible(true)}>
//                     <View style={styles.plusIconContainer}>
//                         <Icon name="plus" size={24} color="#fff" />
//                     </View>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.navItem}>
//                     <Icon name="settings" size={24} color="#000" />
//                     <Text style={styles.navText}>Ledger</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.navItem}>
//                     <Icon name="settings" size={24} color="#000" />
//                     <Text style={styles.navText}>Reports</Text>
//                 </TouchableOpacity>
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     navContainer: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         alignItems: 'center',
//         backgroundColor: Colors.white,
//         paddingVertical: 10,
//         borderColor: '#ddd',
//     },
//     navItem: { alignItems: 'center' },
//     navText: { fontSize: 12, color: Colors.black },
//     plusButton: { justifyContent: 'center', alignItems: 'center' },
//     plusIconContainer: {
//         backgroundColor: '#009688',
//         width: 50,
//         height: 50,
//         borderRadius: 25,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     modalContainer: {
//         flex: 1,
//         justifyContent: 'flex-end',
//         backgroundColor: 'rgba(0, 0, 0, 0.7)',
//     },
//     modalContent: {
//         backgroundColor: '#f8f9fa',
//         padding: 20,
//         borderTopLeftRadius: 20,
//         borderTopRightRadius: 20,
//     },
//     headerText: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
//     actionContainer: {
//         backgroundColor: Colors.white,
//         borderRadius: 10,
//         marginVertical: 5,
//         overflow: 'hidden',
//     },
//     selectedAction: {
//         backgroundColor: '#C8E6C9',
//         borderWidth: 1,
//         borderColor: 'green',
//     },
//     actionItem: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         padding: 15,
//     },
//     iconContainer: {
//         width: 40,
//         height: 40,
//         borderRadius: 20,
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginRight: 10,
//     },
//     actionText: { fontSize: 16, color: Colors.black, flex: 1 },

//     // Child Container (Sub-options)
//     subOptionsContainer: {
//         backgroundColor: Colors.white,
//         marginBottom: 5,
//         borderRadius: 10,
//         overflow: 'hidden',
//         paddingVertical: 5,
//     },
//     subOptionItem: {
//         paddingVertical: 10,
//         paddingLeft: 30,
//     },
//     subOptionText: { fontSize: 14, color: Colors.black },

//     closeButton: {
//         alignSelf: 'center',
//         marginTop: 15,
//         backgroundColor: '#009688',
//         padding: 10,
//         borderRadius: 50,
//     },
// });

// export default BottomNav;

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation, useNavigationState} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const QuickActionsModal = ({visible, onClose}) => {
  const navigation = useNavigation();
  const [expandedItem, setExpandedItem] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);

  const quickActions = [
    {
      id: '1',
      name: 'Quotations',
      icon: 'file',
      iconBg: '#F35613',
      iconBorderColor: '#B93800',
      subOptions: [],
    },
    {
      id: '2',
      name: 'Invoice',
      icon: 'file-text',
      iconBg: '#07624C',
      iconBorderColor: '#00503D',
      subOptions: ['Sales Invoice', 'Purchase Invoice'],
    },
    {
      id: '3',
      name: 'Order',
      icon: 'shopping-cart',
      iconBg: '#15439D',
      iconBorderColor: '#001B52',
      subOptions: ['Sales Orders', 'Purchase Orders'],
    },
    {
      id: '4',
      name: 'Voucher',
      icon: 'credit-card',
      iconBg: '#FF9900',
      iconBorderColor: '#B05400',
      subOptions: [
        'Payment Voucher',
        'Reciept Voucher',
        'Contra Voucher',
        'Journal Voucher',
      ],
    },
    {
      id: '5',
      name: 'Notes',
      icon: 'clipboard',
      iconBg: '#7818C3',
      iconBorderColor: '#3D006D',
      subOptions: ['Credit Note', 'Debit Note', 'Delivery Note'],
    },
  ];

  useEffect(() => {
    if (!visible) {
      setExpandedItem(null);
      setSelectedAction(null);
    }
  }, [visible]);

  const toggleExpand = id => {
    setExpandedItem(expandedItem === id ? null : id);
    setSelectedAction(expandedItem === id ? null : id);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalContainer}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContent}>
              <Text style={styles.headerText}>Quick Actions</Text>
              <FlatList
                data={quickActions}
                removeClippedSubviews={false}
                keyExtractor={item => item.id}
                keyboardShouldPersistTaps="handled"
                renderItem={({item}) => (
                  <>
                    <View
                      style={[
                        styles.actionContainer,
                        selectedAction === item.id
                          ? styles.selectedAction
                          : null,
                      ]}>
                      <TouchableOpacity
                        style={styles.actionItem}
                        onPress={() => toggleExpand(item.id)}>
                        <View
                          style={[
                            styles.iconContainer,
                            {
                              backgroundColor: item.iconBg,
                              borderColor: item.iconBorderColor,
                            },
                          ]}>
                          <Icon name={item.icon} size={20} color="#fff" />
                        </View>
                        <Text style={styles.actionText}>{item.name}</Text>
                        <Icon
                          name={
                            expandedItem === item.id
                              ? 'chevron-up'
                              : 'chevron-down'
                          }
                          size={20}
                          color="#666"
                        />
                      </TouchableOpacity>
                    </View>

                    {expandedItem === item.id && (
                      <View style={styles.subOptionsContainer}>
                        {item.subOptions.map((sub, index) => (
                          <TouchableOpacity
                            key={index}
                            style={styles.subOptionItem}
                            onPress={() => {
                              onClose(); // Close the modal before navigation
                              setTimeout(() => {
                                if (sub === 'Sales Invoice') {
                                  navigation.navigate('salesInvoice');
                                } else if (sub === 'Purchase Invoice') {
                                  navigation.navigate('purchaseInvoice');
                                } else if (sub === 'Sales Orders') {
                                  navigation.navigate('salesOrders');
                                } else if (sub === 'Purchase Orders') {
                                  navigation.navigate('purchaseOrders');
                                } else if (sub === 'Payment Voucher') {
                                  navigation.navigate('paymentVoucher');
                                } else if (sub === 'Reciept Voucher') {
                                  navigation.navigate('recieptVoucher');
                                } else if (sub === 'Contra Voucher') {
                                  navigation.navigate('contraVoucher');
                                } else if (sub === 'Journal Voucher') {
                                  navigation.navigate('journalVoucher');
                                } else if (sub === 'Credit Note') {
                                  navigation.navigate('creditNote');
                                } else if (sub === 'Debit Note') {
                                  navigation.navigate('debitNote');
                                } else if (sub === 'Delivery Note') {
                                  navigation.navigate('deliveryNote');
                                }
                              }, 300); // Small delay to ensure modal closes first
                            }}>
                            <Text style={styles.subOptionText}>{sub}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </>
                )}
              />
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Icon name="x" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const BottomNav = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();
  const currentRoute = useNavigationState(
    state => state.routes[state.index].name,
  );

  return (
    <View style={styles.container}>
      <QuickActionsModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />

      <View style={styles.navContainer}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            if (currentRoute !== 'dashboard') {
              navigation.reset({
                index: 0,
                routes: [{name: 'dashboard'}],
              });
            }
          }}>
          <Icon name="home" size={24} color="#000" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('stocks')}>
          <Icon name="bar-chart-2" size={24} color="#000" />
          <Text style={styles.navText}>Stocks</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.plusButton}
          onPress={() => setModalVisible(true)}>
          <View style={styles.plusIconContainer}>
            <Icon name="plus" size={24} color="#fff" />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('ledger')}>
          <Icon name="settings" size={24} color="#000" />
          <Text style={styles.navText}>Ledger</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('report')}>
          <Icon name="file" size={24} color="#000" />
          <Text style={styles.navText}>Reports</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // navContainer: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-around',
  //   alignItems: 'center',
  //   backgroundColor: Colors.white,
  //   paddingVertical: 10,
  //   borderColor: '#ddd',
  // },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 10,
    borderColor: '#ddd',
    shadowColor: Colors.black, // Black color for shadow
    shadowOffset: {width: 0, height: -4}, // Matches 0px -4px
    shadowOpacity: 0.05, // Approximation of #0000000D (which is ~5% opacity)
    shadowRadius: 12, // Matches blur radius 12px
    elevation: 4, // Android shadow equivalent
  },
  navItem: {alignItems: 'center'},
  navText: {fontSize: 12, color: Colors.black},
  plusButton: {justifyContent: 'center', alignItems: 'center'},
  plusIconContainer: {
    backgroundColor: '#009688',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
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

  // Child Container (Sub-options)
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

export default BottomNav;

// export default React.memo(BottomNav);
