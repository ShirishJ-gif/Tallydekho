import AsyncStorage from '@react-native-async-storage/async-storage';
import {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from './src/pages/Login';
import OtpScreen from './src/pages/OtpScreen';
import Getstarted from './src/pages/GetStartedScreen';
import SyncTally from './src/pages/SyncTally';
import PairTallywithPasskey from './src/pages/PairTallywithPasskey';
import PairTallynew from './src/pages/Pairtallynew';
import Dashboard from './src/pages/Dashboard';
import DashboardNew from './src/pages/DashboardWhiteBgcolor';
import SalesScreen from './src/pages/SalesScreen';
import ExpenseScreen from './src/pages/ExpensesScreen';
import PurchasesScreen from './src/pages/PurchasesScreen';
import NotificationsScreen from './src/pages/NotificationScreen';
import CreateSalesInvoice from './src/pages/Invoice/SalesInvoice';
import PurchaseInvoice from './src/pages/Invoice/PurchaseInvoice';
import SaleOrders from './src/pages/Order/SalesOrders';
import Paymentvoucher from './src/pages/Vouchers/PaymentVoucher';
import Recieptvoucher from './src/pages/Vouchers/RecieptVoucher';
import Contravoucher from './src/pages/Vouchers/ContraVoucher';
import InvoiceScreen from './src/pages/InvoiceScreen';
import Ledger from './src/pages/Ledger';
import SettingsScreen from './src/pages/Settings';
import StockManagement from './src/pages/StocksManagement';
import FilterScreen from './src/pages/Filter/Filter';
import ReceivablesScreen from './src/pages/Recievables';
import PaymentsScreen from './src/pages/Payments';
import PayableScreen from './src/pages/Payable';
import BankBalancesScreen from './src/pages/BankBalances';
import CashinHand from './src/pages/CashinHand';
import LoansScreen from './src/pages/Loans';
import PurchaseHistory from './src/components/settings/PurchaseHistory';
import SubscriptionScreen from './src/components/settings/Subscriptions';
import Reports from './src/pages/Reports';
import ReceivablesDetail from './src/components/recievables/ReceivablesDetail';
import Profile from './src/components/settings/Profile';
import InvoiceQuotations from './src/components/settings/Invoice&Quotations';
import PayablesDetail from './src/components/payables/PayablesDetail';
import FilterScreen3 from './src/pages/Filter/FilterPerfect';
import FilterScreenNew from './src/pages/Filter/Filternew';
import AccountDetails from './src/components/ledger/AccountDetails';

import TestScreen from './src/pages/Test';
import PaymentTest from './src/pages/PaymentTestComponent';
import SpeechToTextScreen from './src/pages/Voice';

import EditProfile from './src/components/settings/EditProfile';
import CreditNote from './src/pages/Notes/CreditNote';
import DebitNote from './src/pages/Notes/DebitNote';
import DeliveryNote from './src/pages/Notes/DeliveryNote';
import JournalVoucher from './src/pages/Vouchers/JournalVoucher';
import PurchaseOrders from './src/pages/Order/PurchaseOrders';
import Toast from 'react-native-toast-message';
import StockMovement from './src/components/stocksManagement/StockMovement';
import Warehouses from './src/pages/Warehouses';
import WarehouseDetail from './src/components/stocksManagement/WarehouseDetails';
import Parties from './src/pages/Parties';
import CreateParty from './src/components/parties/CreateParty';
import PartyDetails from './src/components/parties/PartyDetails';
import BankStatements from './src/components/bankBalance/BankStatements';
import AccountDetailsNew from './src/components/ledger/AccountDetailsNew';

const Stack = createNativeStackNavigator();

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const checkOnboardingStatus = async () => {
      const done = await AsyncStorage.getItem('onboardingDone');
      setInitialRoute(done === 'true' ? 'dashboard' : 'login');
    };
    checkOnboardingStatus();
  }, []);

  if (!initialRoute) return null; // or show a splash/loading indicator

  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{headerShown: false, animation: 'none'}}>
          <Stack.Screen name="login" component={LoginScreen} />
          <Stack.Screen name="otp" component={OtpScreen} />
          <Stack.Screen name="getStarted" component={Getstarted} />
          <Stack.Screen name="sync" component={SyncTally} />
          <Stack.Screen
            name="pairWithPassKey"
            component={PairTallywithPasskey}
          />
          <Stack.Screen name="pairNew" component={PairTallynew} />
          <Stack.Screen name="dashboard" component={Dashboard} />
          {/* <Stack.Screen name="dashboard" component={DashboardNew} /> */}
          <Stack.Screen name="notification" component={NotificationsScreen} />
          <Stack.Screen name="sales" component={SalesScreen} />
          <Stack.Screen name="expenses" component={ExpenseScreen} />
          <Stack.Screen name="purchases" component={PurchasesScreen} />
          <Stack.Screen name="salesInvoice" component={CreateSalesInvoice} />
          <Stack.Screen name="purchaseInvoice" component={PurchaseInvoice} />
          <Stack.Screen name="salesOrders" component={SaleOrders} />
          <Stack.Screen name="purchaseOrders" component={PurchaseOrders} />
          <Stack.Screen name="paymentVoucher" component={Paymentvoucher} />
          <Stack.Screen name="recieptVoucher" component={Recieptvoucher} />
          <Stack.Screen name="contraVoucher" component={Contravoucher} />
          <Stack.Screen name="journalVoucher" component={JournalVoucher} />
          <Stack.Screen name="creditNote" component={CreditNote} />
          <Stack.Screen name="debitNote" component={DebitNote} />
          <Stack.Screen name="deliveryNote" component={DeliveryNote} />
          <Stack.Screen name="invoice" component={InvoiceScreen} />
          <Stack.Screen name="settings" component={SettingsScreen} />
          <Stack.Screen name="stocks" component={StockManagement} />
          <Stack.Screen name="stockMovement" component={StockMovement} />
          <Stack.Screen name="warehouse" component={Warehouses} />
          <Stack.Screen name="warehouseDetail" component={WarehouseDetail} />
          <Stack.Screen name="parties" component={Parties} />
          <Stack.Screen name="createParty" component={CreateParty} />
          <Stack.Screen name="partyDetails" component={PartyDetails} />
          <Stack.Screen name="ledger" component={Ledger} />
          <Stack.Screen name="report" component={Reports} />
          {/* <Stack.Screen name="filter" component={FilterScreen} /> */}
          <Stack.Screen name="filter2" component={FilterScreenNew} />
          <Stack.Screen name="filter3" component={FilterScreen3} />
          <Stack.Screen name="receivable" component={ReceivablesScreen} />
          <Stack.Screen name="payment" component={PaymentsScreen} />
          <Stack.Screen name="payable" component={PayableScreen} />
          <Stack.Screen name="bankBalances" component={BankBalancesScreen} />
          <Stack.Screen name="bankStatements" component={BankStatements} />
          <Stack.Screen name="CashinHand" component={CashinHand} />
          <Stack.Screen name="loans" component={LoansScreen} />
          <Stack.Screen name="purchaseHistory" component={PurchaseHistory} />
          <Stack.Screen name="subscriptions" component={SubscriptionScreen} />
          <Stack.Screen name="profile" component={Profile} />
          <Stack.Screen name="editProfile" component={EditProfile} />
          <Stack.Screen
            name="Invoice&Quotation"
            component={InvoiceQuotations}
          />
          <Stack.Screen
            name="receivablesDetail"
            component={ReceivablesDetail}
          />
          <Stack.Screen name="payablesDetail" component={PayablesDetail} />
          <Stack.Screen name="accountDetails" component={AccountDetails} />
          <Stack.Screen
            name="accountdetailsNew"
            component={AccountDetailsNew}
          />
          {/* <Stack.Screen name="voice" component={SpeechToTextScreen} /> */}
          {/* 
        <Stack.Screen name="paymentTest" component={PaymentTest} /> */}
          {/* <Stack.Screen name="test" component={TestScreen} />  Sales Order test screen */}
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </>
  );
}

//Common Bottom Nav but problems when one transitions from the one having bottom nav and the one dont

// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {useEffect, useState} from 'react';
// import {View} from 'react-native';
// import {NavigationContainer} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import LoginScreen from './src/pages/Login';
// import OtpScreen from './src/pages/OtpScreen';
// import Getstarted from './src/pages/GetStartedScreen';
// import SyncTally from './src/pages/SyncTally';
// import PairTallywithPasskey from './src/pages/PairTallywithPasskey';
// import PairTallynew from './src/pages/Pairtallynew';
// import Dashboard from './src/pages/Dashboard';
// import DashboardNew from './src/pages/DashboardWhiteBgcolor';
// import SalesScreen from './src/pages/SalesScreen';
// import ExpenseScreen from './src/pages/ExpensesScreen';
// import PurchasesScreen from './src/pages/PurchasesScreen';
// import NotificationsScreen from './src/pages/NotificationScreen';
// import CreateSalesInvoice from './src/pages/Invoice/SalesInvoice';
// import PurchaseInvoice from './src/pages/Invoice/PurchaseInvoice';
// import SaleOrders from './src/pages/Order/SalesOrders';
// import Paymentvoucher from './src/pages/Vouchers/PaymentVoucher';
// import Recieptvoucher from './src/pages/Vouchers/RecieptVoucher';
// import Contravoucher from './src/pages/Vouchers/ContraVoucher';
// import InvoiceScreen from './src/pages/InvoiceScreen';
// import Ledger from './src/pages/Ledger';
// import SettingsScreen from './src/pages/Settings';
// import StockManagement from './src/pages/StocksManagement';
// import FilterScreen from './src/pages/Filter/Filter';
// import ReceivablesScreen from './src/pages/Recievables';
// import PaymentsScreen from './src/pages/Payments';
// import PayableScreen from './src/pages/Payable';
// import BankBalancesScreen from './src/pages/BankBalances';
// import CashinHand from './src/pages/CashinHand';
// import LoansScreen from './src/pages/Loans';
// import PurchaseHistory from './src/components/settings/PurchaseHistory';
// import SubscriptionScreen from './src/components/settings/Subscriptions';
// import Reports from './src/pages/Reports';
// import ReceivablesDetail from './src/components/recievables/ReceivablesDetail';
// import Profile from './src/components/settings/Profile';
// import InvoiceQuotations from './src/components/settings/Invoice&Quotations';
// import PayablesDetail from './src/components/payables/PayablesDetail';
// import FilterScreen3 from './src/pages/Filter/FilterPerfect';
// import FilterScreenNew from './src/pages/Filter/Filternew';
// import AccountDetails from './src/components/ledger/AccountDetails';

// import TestScreen from './src/pages/Test';
// import PaymentTest from './src/pages/PaymentTestComponent';
// import SpeechToTextScreen from './src/pages/Voice';

// import EditProfile from './src/components/settings/EditProfile';
// import CreditNote from './src/pages/Notes/CreditNote';
// import DebitNote from './src/pages/Notes/DebitNote';
// import DeliveryNote from './src/pages/Notes/DeliveryNote';
// import JournalVoucher from './src/pages/Vouchers/JournalVoucher';
// import PurchaseOrders from './src/pages/Order/PurchaseOrders';
// import Toast from 'react-native-toast-message';
// import StockMovement from './src/components/stocksManagement/StockMovement';
// import Warehouses from './src/pages/Warehouses';
// import WarehouseDetail from './src/components/stocksManagement/WarehouseDetails';
// import Parties from './src/pages/Parties';
// import CreateParty from './src/components/parties/CreateParty';
// import PartyDetails from './src/components/parties/PartyDetails';
// import BankStatements from './src/components/bankBalance/BankStatements';
// import AccountDetailsNew from './src/components/ledger/AccountDetailsNew';
// import BottomNav from './src/components/common/NavBar';

// const Stack = createNativeStackNavigator();

// export default function App() {
//   const [initialRoute, setInitialRoute] = useState(null);
//   const [currentRoute, setCurrentRoute] = useState('');

//   const showBottomNavScreens = [
//     'dashboard',
//     'sales',
//     'expenses',
//     'purchases',
//     'stocks',
//     'report',
//     'parties',
//     'ledger',
//     'loans',
//     'CashinHand',
//     'bankBalances',
//     'payable',
//     'payablesDetail',
//     'payment',
//     'receivable',
//     'receivablesDetail',
//     'accountDetails',
//     'accountdetailsNew',
//     'warehouse',
//     'warehouseDetail',
//     'partyDetails'
//   ];

//   useEffect(() => {
//     const checkOnboardingStatus = async () => {
//       const done = await AsyncStorage.getItem('onboardingDone');
//       setInitialRoute(done === 'true' ? 'dashboard' : 'login');
//     };
//     checkOnboardingStatus();
//   }, []);

//   if (!initialRoute) return null;

//   return (
//     <NavigationContainer
//       onStateChange={state => {
//         const route = state.routes[state.index];
//         setCurrentRoute(route.name);
//       }}>
//       <View style={{flex: 1}}>
//         <Stack.Navigator
//           initialRouteName={initialRoute}
//           screenOptions={{headerShown: false, animation: 'slide_from_right'}}>
//           <Stack.Screen name="login" component={LoginScreen} />
//           <Stack.Screen name="otp" component={OtpScreen} />
//           <Stack.Screen name="dashboard" component={Dashboard} />
//           <Stack.Screen name="sales" component={SalesScreen} />
//           <Stack.Screen name="expenses" component={ExpenseScreen} />
//           <Stack.Screen name="purchases" component={PurchasesScreen} />
//           <Stack.Screen name="notification" component={NotificationsScreen} />
//           <Stack.Screen name="stocks" component={StockManagement} />
//           <Stack.Screen name="report" component={Reports} />
//           <Stack.Screen name="parties" component={Parties} />
//           <Stack.Screen name="settings" component={SettingsScreen} />
//           <Stack.Screen name="profile" component={Profile} />
//           <Stack.Screen name="editProfile" component={EditProfile} />
//           <Stack.Screen name="ledger" component={Ledger} />
//           <Stack.Screen name="invoice" component={InvoiceScreen} />
//           <Stack.Screen name="getStarted" component={Getstarted} />
//           <Stack.Screen name="sync" component={SyncTally} />
//           <Stack.Screen
//             name="pairWithPassKey"
//             component={PairTallywithPasskey}
//           />
//           <Stack.Screen name="pairNew" component={PairTallynew} />
//           <Stack.Screen name="salesInvoice" component={CreateSalesInvoice} />
//           <Stack.Screen name="purchaseInvoice" component={PurchaseInvoice} />
//           <Stack.Screen name="salesOrders" component={SaleOrders} />
//           <Stack.Screen name="purchaseOrders" component={PurchaseOrders} />
//           <Stack.Screen name="paymentVoucher" component={Paymentvoucher} />
//           <Stack.Screen name="recieptVoucher" component={Recieptvoucher} />
//           <Stack.Screen name="contraVoucher" component={Contravoucher} />
//           <Stack.Screen name="journalVoucher" component={JournalVoucher} />
//           <Stack.Screen name="creditNote" component={CreditNote} />
//           <Stack.Screen name="debitNote" component={DebitNote} />
//           <Stack.Screen name="deliveryNote" component={DeliveryNote} />
//           <Stack.Screen name="warehouse" component={Warehouses} />
//           <Stack.Screen name="warehouseDetail" component={WarehouseDetail} />
//           <Stack.Screen name="createParty" component={CreateParty} />
//           <Stack.Screen name="partyDetails" component={PartyDetails} />
//           <Stack.Screen name="filter2" component={FilterScreenNew} />
//           <Stack.Screen name="filter3" component={FilterScreen3} />
//           <Stack.Screen name="receivable" component={ReceivablesScreen} />
//           <Stack.Screen name="payment" component={PaymentsScreen} />
//           <Stack.Screen name="payable" component={PayableScreen} />
//           <Stack.Screen name="bankBalances" component={BankBalancesScreen} />
//           <Stack.Screen name="bankStatements" component={BankStatements} />
//           <Stack.Screen name="CashinHand" component={CashinHand} />
//           <Stack.Screen name="loans" component={LoansScreen} />
//           <Stack.Screen name="purchaseHistory" component={PurchaseHistory} />
//           <Stack.Screen name="subscriptions" component={SubscriptionScreen} />
//           <Stack.Screen
//             name="Invoice&Quotation"
//             component={InvoiceQuotations}
//           />
//           <Stack.Screen
//             name="receivablesDetail"
//             component={ReceivablesDetail}
//           />
//           <Stack.Screen name="payablesDetail" component={PayablesDetail} />
//           <Stack.Screen name="accountDetails" component={AccountDetails} />
//           <Stack.Screen
//             name="accountdetailsNew"
//             component={AccountDetailsNew}
//           />
//         </Stack.Navigator>

//         {/* Show BottomNav only on selected screens */}
//         {showBottomNavScreens.includes(currentRoute) && <BottomNav />}
//       </View>
//       <Toast />
//     </NavigationContainer>
//   );
// }
