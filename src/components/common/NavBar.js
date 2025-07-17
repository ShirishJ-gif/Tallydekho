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
import {quickActions} from '../../utils/Constants';
import Colors from '../../utils/Colors';

const QuickActionsModal = ({visible, onClose}) => {
  const navigation = useNavigation();
  const [expandedItem, setExpandedItem] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);

  const navigationMap = {
    // Quotation: 'quotation',
    'Sales Invoice': 'salesInvoice',
    'Purchase Invoice': 'purchaseInvoice',
    'Sales Orders': 'salesOrders',
    'Purchase Orders': 'purchaseOrders',
    Voucher: 'voucher',
    'Credit Note': 'creditNote',
    'Debit Note': 'debitNote',
    'Delivery Note': 'deliveryNote',
  };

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
                        onPress={() => {
                          const itemName = item.name.trim();

                          if (itemName === 'Quotations') {
                            onClose();
                            navigation.navigate('quotation'); // No delay
                            return;
                          }

                          if (itemName === 'Voucher') {
                            onClose();
                            navigation.navigate('voucher'); // No delay
                            return;
                          }

                          toggleExpand(item.id); // Expand others
                        }}>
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

                    {expandedItem === item.id &&
                      item.name !== 'Quotations' &&
                      item.name !== 'Voucher' && (
                        <View style={styles.subOptionsContainer}>
                          {item.subOptions.map((sub, index) => (
                            <TouchableOpacity
                              key={index}
                              style={styles.subOptionItem}
                              onPress={() => {
                                onClose();
                                const routeName = navigationMap[sub];
                                if (routeName) {
                                  setTimeout(() => {
                                    navigation.navigate(routeName);
                                  }, 300);
                                }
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

// const BottomNav = () => {
//   const [modalVisible, setModalVisible] = useState(false);
//   const navigation = useNavigation();
//   const currentRoute = useNavigationState(
//     state => state.routes[state.index].name,
//   );

//   return (
//     <View style={styles.container}>
//       <QuickActionsModal
//         visible={modalVisible}
//         onClose={() => setModalVisible(false)}
//       />

//       <View style={styles.navContainer}>
//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() =>
//             navigation.navigate('MainTabs', {screen: 'dashboard'})
//           }>
//           <Icon name="home" size={24} color="#000" />
//           <Text style={styles.navText}>Home</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() => navigation.navigate('MainTabs', {screen: 'stocks'})}>
//           <Icon name="bar-chart-2" size={24} color="#000" />
//           <Text style={styles.navText}>Stocks</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={styles.plusButton}
//           onPress={() => setModalVisible(true)}>
//           <View style={styles.plusIconContainer}>
//             <Icon name="plus" size={24} color="#fff" />
//           </View>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() => navigation.navigate('MainTabs', {screen: 'ledger'})}>
//           <Icon name="settings" size={24} color="#000" />
//           <Text style={styles.navText}>Ledger</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() => navigation.navigate('MainTabs', {screen: 'report'})}>
//           <Icon name="file" size={24} color="#000" />
//           <Text style={styles.navText}>Reports</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const BottomNav = () => {
//   const [modalVisible, setModalVisible] = useState(false);
//   const navigation = useNavigation();

//   const currentRoute = useNavigationState(state => {
//     const mainTabRoute = state.routes[state.index];
//     const nestedState = mainTabRoute.state;
//     if (nestedState) {
//       return nestedState.routes[nestedState.index].name;
//     }
//     return mainTabRoute.name;
//   });

//   const isActive = routeName => currentRoute === routeName;
//   const activeColor = '#000';
//   const inactiveColor = '#888';

//   return (
//     <View style={styles.container}>
//       <QuickActionsModal
//         visible={modalVisible}
//         onClose={() => setModalVisible(false)}
//       />

//       <View style={styles.navContainer}>
//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() =>
//             navigation.navigate('MainTabs', {screen: 'dashboard'})
//           }>
//           <Icon
//             name="home"
//             size={24}
//             color={isActive('dashboard') ? activeColor : inactiveColor}
//           />
//           <Text
//             style={[
//               styles.navText,
//               {color: isActive('dashboard') ? activeColor : inactiveColor},
//             ]}>
//             Home
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() => navigation.navigate('MainTabs', {screen: 'stocks'})}>
//           <Icon
//             name="bar-chart-2"
//             size={24}
//             color={isActive('stocks') ? activeColor : inactiveColor}
//           />
//           <Text
//             style={[
//               styles.navText,
//               {color: isActive('stocks') ? activeColor : inactiveColor},
//             ]}>
//             Stocks
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.plusButton}
//           onPress={() => setModalVisible(true)}>
//           <View style={styles.plusIconContainer}>
//             <Icon name="plus" size={24} color="#fff" />
//           </View>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() => navigation.navigate('MainTabs', {screen: 'ledger'})}>
//           <Icon
//             name="settings"
//             size={24}
//             color={isActive('ledger') ? activeColor : inactiveColor}
//           />
//           <Text
//             style={[
//               styles.navText,
//               {color: isActive('ledger') ? activeColor : inactiveColor},
//             ]}>
//             Ledger
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.navItem}
//           onPress={() => navigation.navigate('MainTabs', {screen: 'report'})}>
//           <Icon
//             name="file"
//             size={24}
//             color={isActive('report') ? activeColor : inactiveColor}
//           />
//           <Text
//             style={[
//               styles.navText,
//               {color: isActive('report') ? activeColor : inactiveColor},
//             ]}>
//             Reports
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

const BottomNav = () => {
  const [modalVisible, setModalVisible] = useState(false);
  // const [activeTab, setActiveTab] = useState('dashboard'); // ✅ Default active tab
  const navigation = useNavigation();
  const currentRoute = useNavigationState(state => {
    const tabRoute = state.routes.find(r => r.name === 'MainTabs');
    if (!tabRoute) return null;

    const nestedState = tabRoute.state || {};
    const index = nestedState.index || 0;
    const nestedRoute = nestedState.routes?.[index];

    return nestedRoute?.name;
  });

  // useEffect(() => {
  //   if (currentRoute) {
  //     setActiveTab(currentRoute);
  //   }
  // }, [currentRoute]);

  const getColor = tabName => (currentRoute === tabName ? '#000' : '#888');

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
            // setActiveTab('dashboard');
            navigation.navigate('MainTabs', {screen: 'dashboard'});
          }}>
          <Icon name="home" size={24} color={getColor('dashboard')} />
          <Text style={[styles.navText, {color: getColor('dashboard')}]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            // setActiveTab('ledger');
            navigation.navigate('MainTabs', {screen: 'ledger'});
          }}>
          <Icon name="settings" size={24} color={getColor('ledger')} />
          <Text style={[styles.navText, {color: getColor('ledger')}]}>
            Ledger
          </Text>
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
          onPress={() => {
            // setActiveTab('stocks');
            navigation.navigate('MainTabs', {screen: 'stocks'});
          }}>
          <Icon name="bar-chart-2" size={24} color={getColor('stocks')} />
          <Text style={[styles.navText, {color: getColor('stocks')}]}>
            Stocks
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            // setActiveTab('report');
            navigation.navigate('MainTabs', {screen: 'report'});
          }}>
          <Icon name="file" size={24} color={getColor('report')} />
          <Text style={[styles.navText, {color: getColor('report')}]}>
            Reports
          </Text>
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
    borderWidth: 1,
    borderColor: '#FFF',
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
