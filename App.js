
import React, {useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Toast from 'react-native-toast-message';

// Screens
import LoginScreen from './src/pages/Login';
import OtpScreen from './src/pages/OtpScreen';
import GetStarted from './src/pages/GetStartedScreen';
import Dashboard from './src/pages/Dashboard';
import Reports from './src/pages/Reports';
import Settings from './src/pages/Settings';
import BottomNav from './src/components/common/NavBar';
import StockManagement from './src/pages/StocksManagement';
import Ledger from './src/pages/Ledger';
import Getstarted from './src/pages/GetStartedScreen';
import SyncTally from './src/pages/SyncTally';
import PairTallywithPasskey from './src/pages/PairTallywithPasskey';
import PairTallynew from './src/pages/Pairtallynew';
import NotificationsScreen from './src/pages/NotificationScreen';
import SalesScreen from './src/pages/SalesScreen';
import ExpenseScreen from './src/pages/ExpensesScreen';
import PurchasesScreen from './src/pages/PurchasesScreen';
import CreateSalesInvoice from './src/pages/Invoice/SalesInvoice';
import PurchaseInvoice from './src/pages/Invoice/PurchaseInvoice';
import SaleOrders from './src/pages/Order/SalesOrders';
import Voucher from './src/pages/Vouchers/Voucher';
import InvoiceScreen from './src/pages/InvoiceScreen';
import SettingsScreen from './src/pages/Settings';
import FilterScreen from './src/pages/Filter/Filter';
import ReceivablesScreen from './src/pages/Recievables';
import PaymentsScreen from './src/pages/Payments';
import PayableScreen from './src/pages/Payable';
import BankBalancesScreen from './src/pages/BankBalances';
import CashinHand from './src/pages/CashinHand';
import LoansScreen from './src/pages/Loans';
import PurchaseHistory from './src/components/settings/PurchaseHistory';
import SubscriptionScreen from './src/components/settings/Subscriptions';
import ReceivablesDetail from './src/components/recievables/ReceivablesDetail';
import Profile from './src/components/settings/Profile';
import InvoiceQuotations from './src/components/settings/Invoice&Quotations';
import PayablesDetail from './src/components/payables/PayablesDetail';
import FilterScreen3 from './src/pages/Filter/FilterPerfect';
import FilterScreenNew from './src/pages/Filter/Filternew';
import AccountDetails from './src/components/ledger/AccountDetails';
import EditProfile from './src/components/settings/EditProfile';
import CreditNote from './src/pages/Notes/CreditNote';
import DebitNote from './src/pages/Notes/DebitNote';
import DeliveryNote from './src/pages/Notes/DeliveryNote';
import PurchaseOrders from './src/pages/Order/PurchaseOrders';
import StockMovement from './src/components/stocksManagement/StockMovement';
import Warehouses from './src/pages/Warehouses';
import WarehouseDetail from './src/components/stocksManagement/WarehouseDetails';
import Parties from './src/pages/Parties';
import CreateParty from './src/components/parties/CreateParty';
import PartyDetails from './src/components/parties/PartyDetails';
import BankStatements from './src/components/bankBalance/BankStatements';
import AccountDetailsNew from './src/components/ledger/AccountDetailsNew';
import ScannerScreen from './src/pages/Scanner';
import BarcodeScannerScreen from './src/pages/Camera';
import CameraScreen from './src/pages/Camera';
import Quotation from './src/pages/Quotation';
import SimpleVoiceSearchScreen from './src/components/common/VoiceSearch';
import InvoiceScreen2 from './src/pages/InvoiceScreen2';
import Receipts from './src/pages/Receipts';


// Custom Bottom Nav

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Screens with Bottom Navigation
function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="dashboard"
      tabBar={props => <BottomNav {...props} />}
      screenOptions={{headerShown: false, animation: 'shift'}}>
      <Tab.Screen name="dashboard" component={Dashboard} />
      <Tab.Screen name="report" component={Reports} />
      <Tab.Screen name="stocks" component={StockManagement} />
      <Tab.Screen name="ledger" component={Ledger} />
      {/* <Tab.Screen name="sales" component={SalesScreen} />
      <Tab.Screen name="expenses" component={ExpenseScreen} />
      <Tab.Screen name="purchases" component={PurchasesScreen} /> */}
      {/* <Stack.Screen name="receivable" component={ReceivablesScreen} />
      <Stack.Screen name="payment" component={PaymentsScreen} />
      <Stack.Screen name="payable" component={PayableScreen} />
      <Stack.Screen name="bankBalances" component={BankBalancesScreen} />
      <Stack.Screen name="CashinHand" component={CashinHand} />
      <Stack.Screen name="loans" component={LoansScreen} />
      <Stack.Screen name="receivablesDetail" component={ReceivablesDetail} /> */}
      {/* <Stack.Screen name="accountdetailsNew" component={AccountDetailsNew} /> */}
      {/* <Stack.Screen name="payablesDetail" component={PayablesDetail} /> */}
      {/* <Stack.Screen name="warehouse" component={Warehouses} />
      <Stack.Screen name="warehouseDetail" component={WarehouseDetail} />
      <Stack.Screen name="parties" component={Parties} />
      <Stack.Screen name="createParty" component={CreateParty} />
      <Stack.Screen name="partyDetails" component={PartyDetails} /> */}
    </Tab.Navigator>
  );
}

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const check = async () => {
      const onboarded = await AsyncStorage.getItem('onboardingDone');
      setInitialRoute(onboarded === 'true' ? 'MainTabs' : 'login');
    };
    check();
  }, []);

  if (!initialRoute) return null;

  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{headerShown: false}}>
          <Stack.Screen name="login" component={LoginScreen} />
          <Stack.Screen name="otp" component={OtpScreen} />
          <Stack.Screen name="getStarted" component={Getstarted} />
          <Stack.Screen name="sync" component={SyncTally} />
          <Stack.Screen
            name="pairWithPassKey"
            component={PairTallywithPasskey}
          />
          <Stack.Screen name="pairNew" component={PairTallynew} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="settings" component={SettingsScreen} />
          <Stack.Screen name="notification" component={NotificationsScreen} />
          {/* <Stack.Screen name="ledger" component={Ledger} />
          <Stack.Screen name="stocks" component={StockManagement} /> */}
          {/* <Stack.Screen name="notification" component={NotificationsScreen} /> */}
          {/* <Stack.Screen name="report" component={Reports} /> */}
          <Stack.Screen name="sales" component={SalesScreen} />
          <Stack.Screen name="expenses" component={ExpenseScreen} />
          <Stack.Screen name="purchases" component={PurchasesScreen} />
          <Stack.Screen name="salesInvoice" component={CreateSalesInvoice} />
          <Stack.Screen name="purchaseInvoice" component={PurchaseInvoice} />
          <Stack.Screen name="salesOrders" component={SaleOrders} />
          <Stack.Screen name="purchaseOrders" component={PurchaseOrders} />
          <Stack.Screen name="voucher" component={Voucher} />
          <Stack.Screen name="quotation" component={Quotation} />
          <Stack.Screen name="creditNote" component={CreditNote} />
          <Stack.Screen name="debitNote" component={DebitNote} />
          <Stack.Screen name="deliveryNote" component={DeliveryNote} />
          <Stack.Screen name="stockMovement" component={StockMovement} />
          <Stack.Screen name="warehouse" component={Warehouses} />
          <Stack.Screen name="warehouseDetail" component={WarehouseDetail} />
          <Stack.Screen name="parties" component={Parties} />
          <Stack.Screen name="createParty" component={CreateParty} />
          <Stack.Screen name="partyDetails" component={PartyDetails} />
          <Stack.Screen name="receivable" component={ReceivablesScreen} />
          <Stack.Screen name="payment" component={PaymentsScreen} />
          <Stack.Screen name="payable" component={PayableScreen} />
          <Stack.Screen name="receipt" component={Receipts} />
          <Stack.Screen name="bankBalances" component={BankBalancesScreen} />
          <Stack.Screen name="CashinHand" component={CashinHand} />
          <Stack.Screen name="loans" component={LoansScreen} />
          <Stack.Screen
            name="receivablesDetail"
            component={ReceivablesDetail}
          />
          <Stack.Screen name="payablesDetail" component={PayablesDetail} />
          <Stack.Screen name="filter" component={FilterScreen} />
          <Stack.Screen name="filter2" component={FilterScreenNew} />
          <Stack.Screen name="filter3" component={FilterScreen3} />
          <Stack.Screen name="bankStatements" component={BankStatements} />
          <Stack.Screen name="purchaseHistory" component={PurchaseHistory} />
          <Stack.Screen name="subscriptions" component={SubscriptionScreen} />
          <Stack.Screen name="profile" component={Profile} />
          <Stack.Screen name="editProfile" component={EditProfile} />
          <Stack.Screen name="scanner" component={ScannerScreen} />
          <Stack.Screen name="invoice" component={InvoiceScreen} />
          <Stack.Screen name="invoice2" component={InvoiceScreen2} />
          <Stack.Screen
            name="Invoice&Quotation"
            component={InvoiceQuotations}
          />
          <Stack.Screen name="voice" component={SimpleVoiceSearchScreen} />
          <Stack.Screen name="barcodeScanner" component={CameraScreen} />
          <Stack.Screen
            name="accountdetailsNew"
            component={AccountDetailsNew}
          />
          {/* <Stack.Screen name="payablesDetail" component={PayablesDetail} /> */}
          {/* <Stack.Screen name="accountDetails" component={AccountDetails} /> */}
          {/* <Stack.Screen
            name="accountdetailsNew"
            component={AccountDetailsNew}
          /> */}
          {/* <Stack.Screen name="dashboard" component={Dashboard} /> */}
          {/* <Stack.Screen name="notification" component={NotificationsScreen} />
          /> */}
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </>
  );
}
