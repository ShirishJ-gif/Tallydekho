// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Modal,
//   ScrollView,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import Colors from '../../../../utils/Colors';
// import BillingDetailsModal from './BillingDetailsModal';

// const BuyCreditModal = ({
//   visible,
//   onClose,
//   selectedCreditOption,
//   onCreditOptionSelect,
//   onBuyNow,
// }) => {
//   const [showBillingModal, setShowBillingModal] = useState(false);

//   const creditOptionsData = [
//     {id: '200', credits: 200, price: 199},
//     {id: '500', credits: 500, price: 449},
//     {id: '1000', credits: 1000, price: 849},
//   ];

//   const purchaseHistoryData = [
//     {
//       invoice: 'INV-2025-0710-001',
//       date: '23 July 20',
//       amount: 0,
//       description: 'Single User',
//     },
//     {
//       invoice: 'INV-2025-0710-002',
//       date: '22 July 20',
//       amount: 2000,
//       description: '100 Credits',
//     },
//     {
//       invoice: 'INV-2025-0710-003',
//       date: '21 July 20',
//       amount: 0,
//       description: 'Single User',
//     },
//     {
//       invoice: 'INV-2025-0710-004',
//       date: '20 July 20',
//       amount: 2000,
//       description: '100 Credits',
//     },
//   ];

//   const handleBuyNow = () => {
//     setShowBillingModal(true);
//   };

//   const handleBillingClose = () => {
//     setShowBillingModal(false);
//   };

//   const handleBillingSubmit = () => {
//     // Handle billing submission
//     console.log('Billing submitted');
//   };

//   return (
//     <Modal
//       visible={visible}
//       transparent={true}
//       animationType="slide"
//       onRequestClose={onClose}>
//       <View style={styles.modalOverlay}>
//         <View style={styles.modalContent}>
//           {/* Header */}
//           <View style={styles.modalHeader}>
//             <View>
//               <Text style={styles.modalTitle}>Buy Credit</Text>
//               <Text style={styles.modalSubtitle}>
//                 Add credit to your account.
//               </Text>
//             </View>
//             <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//               <Icon name="x" size={24} color="#666" />
//             </TouchableOpacity>
//           </View>

//           <ScrollView
//             style={styles.content}
//             contentContainerStyle={styles.scrollContent}
//             showsVerticalScrollIndicator={false}
//             keyboardShouldPersistTaps="always"
//             bounces={false}>
//             {/* Choose Credit Section */}

//             <View style={styles.creditSection}>
//               <Text style={styles.sectionTitle}>Choose a credit</Text>

//               {creditOptionsData.map(option => (
//                 <TouchableOpacity
//                   key={option.id}
//                   style={[
//                     styles.creditOption,
//                     selectedCreditOption === option.id &&
//                       styles.selectedCreditOption,
//                   ]}
//                   onPress={() => onCreditOptionSelect(option.id)}>
//                   <View
//                     style={[
//                       styles.radioButton,
//                       selectedCreditOption === option.id &&
//                         styles.selectedRadioButton,
//                     ]}>
//                     {selectedCreditOption === option.id && (
//                       <View style={styles.radioButtonSelected} />
//                     )}
//                   </View>
//                   <View style={styles.creditOptionContent}>
//                     <Text style={styles.creditAmount}>
//                       {option.credits} Credits
//                     </Text>
//                     <Text style={styles.creditPrice}>₹{option.price}</Text>
//                   </View>
//                 </TouchableOpacity>
//               ))}
//             </View>

//             {/* Buy Now Button */}
//             <TouchableOpacity
//               style={styles.buyNowButton}
//               onPress={handleBuyNow}>
//               <Text style={styles.buyNowText}>Buy Now</Text>
//             </TouchableOpacity>

//             {/* Purchase History Section */}
//             <View style={styles.purchaseHistorySection}>
//               <Text style={styles.sectionTitle}>Purchase History</Text>

//               {purchaseHistoryData.map(item => (
//                 <View key={item.invoice} style={styles.purchaseItem}>
//                   <Icon name="file-text" size={20} color="#9CA3AF" />
//                   <View style={styles.purchaseInfo}>
//                     <Text style={styles.invoiceNumber}>{item.invoice}</Text>
//                     <Text style={styles.purchaseDate}>{item.date}</Text>
//                   </View>
//                   <View style={styles.purchaseAmount}>
//                     <Text style={styles.amount}>₹{item.amount.toFixed(2)}</Text>
//                     <Text style={styles.description}>{item.description}</Text>
//                   </View>
//                 </View>
//               ))}
//             </View>
//           </ScrollView>
//         </View>
//       </View>

//       {/* Billing Details Modal */}
//       <BillingDetailsModal
//         visible={showBillingModal}
//         onClose={handleBillingClose}
//         onSubmit={handleBillingSubmit}
//       />
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'flex-end',
//   },
//   modalContent: {
//     backgroundColor: '#F4F5FA',
//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//     maxHeight: '85%',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//     marginTop: 8,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   modalSubtitle: {
//     fontSize: 12,
//     color: '#8F939E',
//     marginTop: 2,
//   },
//   closeButton: {
//     padding: 4,
//   },
//   content: {
//     paddingHorizontal: 12,
//     paddingTop: 10,
//   },
//   scrollContent: {
//     paddingBottom: 10,
//   },
//   creditSection: {
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 12,
//   },
//   creditOption: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 8,
//     marginBottom: 8,
//     backgroundColor: '#fff',
//     paddingVertical: 16,
//   },
//   selectedCreditOption: {
//     borderColor: '#07624C',
//     borderWidth: 1,
//     backgroundColor: '#fff',
//   },
//   radioButton: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     borderWidth: 2,
//     borderColor: '#D1D5DB',
//     marginRight: 16,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   radioButtonSelected: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: '#34C759',
//   },
//   selectedRadioButton: {
//     borderColor: '#34C759',
//   },
//   creditOptionContent: {
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   creditAmount: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#111111',
//     marginBottom: 4,
//   },
//   creditPrice: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#111111',
//   },
//   buyNowButton: {
//     backgroundColor: '#07624C',
//     paddingVertical: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   buyNowText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFF',
//   },
//   purchaseHistorySection: {
//     marginBottom: 20,
//   },
//   purchaseItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 8,
//     marginBottom: 8,
//     backgroundColor: '#fff',
//   },
//   purchaseInfo: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   invoiceNumber: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: '#111111',
//     marginBottom: 2,
//   },
//   purchaseDate: {
//     fontSize: 10,
//     color: '#8F939E',
//   },
//   purchaseAmount: {
//     alignItems: 'flex-end',
//   },
//   amount: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#111111',
//     marginBottom: 2,
//   },
//   description: {
//     fontSize: 10,
//     color: '#8F939E',
//   },
// });

// export default BuyCreditModal;

import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import BillingDetailsModal from './BillingDetailsModal';

const BuyCreditModal = ({
  visible,
  onClose,
  selectedCreditOption,
  onCreditOptionSelect,
  onBuyNow,
}) => {
  const [showBillingModal, setShowBillingModal] = useState(false);

  const creditOptionsData = [
    {id: '200', credits: 200, price: 199},
    {id: '500', credits: 500, price: 449},
    {id: '1000', credits: 1000, price: 849},
  ];

  const purchaseHistoryData = [
    {
      invoice: 'INV-2025-0710-001',
      date: '23 July 20',
      amount: 0,
      description: 'Single User',
    },
    {
      invoice: 'INV-2025-0710-002',
      date: '22 July 20',
      amount: 2000,
      description: '100 Credits',
    },
    {
      invoice: 'INV-2025-0710-003',
      date: '21 July 20',
      amount: 0,
      description: 'Single User',
    },
    {
      invoice: 'INV-2025-0710-004',
      date: '20 July 20',
      amount: 2000,
      description: '100 Credits',
    },
  ];

  const handleBuyNow = () => {
    setShowBillingModal(true);
  };

  const handleBillingClose = () => {
    setShowBillingModal(false);
  };

  const handleBillingSubmit = () => {
    // Handle billing submission
    console.log('Billing submitted');
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Buy Credit</Text>
              <Text style={styles.modalSubtitle}>
                Add credit to your account.
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="x" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <View
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            bounces={false}>
            {/* Choose Credit Section */}

            <View style={styles.creditSection}>
              <Text style={styles.sectionTitle}>Choose a credit</Text>

              {creditOptionsData.map(option => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.creditOption,
                    selectedCreditOption === option.id &&
                      styles.selectedCreditOption,
                  ]}
                  onPress={() => onCreditOptionSelect(option.id)}>
                  <View
                    style={[
                      styles.radioButton,
                      selectedCreditOption === option.id &&
                        styles.selectedRadioButton,
                    ]}>
                    {selectedCreditOption === option.id && (
                      <View style={styles.radioButtonSelected} />
                    )}
                  </View>
                  <View style={styles.creditOptionContent}>
                    <Text style={styles.creditAmount}>
                      {option.credits} Credits
                    </Text>
                    <Text style={styles.creditPrice}>₹{option.price}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Buy Now Button */}
          <View style={{paddingHorizontal: 12, marginTop: 4}}>
            <TouchableOpacity
              style={styles.buyNowButton}
              onPress={handleBuyNow}>
              <Text style={styles.buyNowText}>Buy Now</Text>
            </TouchableOpacity>
          </View>

          {/* Purchase History Section */}
          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            bounces={false}>
            <View style={styles.purchaseHistorySection}>
              <Text style={styles.sectionTitle}>Purchase History</Text>

              {purchaseHistoryData.map(item => (
                <View key={item.invoice} style={styles.purchaseItem}>
                  <Icon name="file-text" size={20} color="#9CA3AF" />
                  <View style={styles.purchaseInfo}>
                    <Text style={styles.invoiceNumber}>{item.invoice}</Text>
                    <Text style={styles.purchaseDate}>{item.date}</Text>
                  </View>
                  <View style={styles.purchaseAmount}>
                    <Text style={styles.amount}>₹{item.amount.toFixed(2)}</Text>
                    <Text style={styles.description}>{item.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>

      {/* Billing Details Modal */}
      <BillingDetailsModal
        visible={showBillingModal}
        onClose={handleBillingClose}
        onSubmit={handleBillingSubmit}
      />
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    marginTop: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#8F939E',
    marginTop: 2,
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  scrollContent: {
    paddingBottom: 10,
  },
  creditSection: {
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  creditOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
    paddingVertical: 16,
  },
  selectedCreditOption: {
    borderColor: '#07624C',
    borderWidth: 1,
    backgroundColor: '#fff',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#34C759',
  },
  selectedRadioButton: {
    borderColor: '#34C759',
  },
  creditOptionContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  creditAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111111',
    marginBottom: 4,
  },
  creditPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111111',
  },
  buyNowButton: {
    backgroundColor: '#07624C',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 10,
  },
  buyNowText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  purchaseHistorySection: {
    marginBottom: 20,
  },
  purchaseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  purchaseInfo: {
    flex: 1,
    marginLeft: 12,
  },
  invoiceNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 2,
  },
  purchaseDate: {
    fontSize: 10,
    color: '#8F939E',
  },
  purchaseAmount: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 2,
  },
  description: {
    fontSize: 10,
    color: '#8F939E',
  },
});

export default BuyCreditModal;
