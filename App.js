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
import Reports from './src/pages/Reports/Reports';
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
import PurchaseHistory from './src/components/settings/PurchaseHistory';
import SubscriptionScreen from './src/components/settings/Subscriptions';
import ReceivablesDetail from './src/components/recievables/ReceivablesDetail';
import Profile from './src/components/settings/Profile';
import InvoiceQuotations from './src/components/settings/Invoice&Quotations';
import PayablesDetail from './src/components/payables/PayablesDetail';
import FilterScreen3 from './src/pages/Filter/FilterPerfect';
import FilterScreenNew from './src/pages/Filter/Filternew';
import EditProfile from './src/components/settings/EditProfile';
import CreditNote from './src/pages/Notes/CreditNote';
import DebitNote from './src/pages/Notes/DebitNote';
import DeliveryNote from './src/pages/Notes/DeliveryNote';
import PurchaseOrders from './src/pages/Order/PurchaseOrders';
import StockMovement from './src/components/stocksManagement/StockMovement';
import Warehouses from './src/pages/Warehouses';
import WarehouseDetail from './src/components/stocksManagement/WarehouseDetails';
import BankStatements from './src/components/bankBalance/BankStatements';
import ScannerScreen from './src/pages/Scanner';
import BarcodeScannerScreen from './src/pages/Camera';
import CameraScreen from './src/pages/Camera';
import Quotation from './src/pages/Quotations/Quotation';
import SimpleVoiceSearchScreen from './src/components/common/VoiceSearch';
import InvoiceScreen2 from './src/pages/InvoiceScreen2';
import CashDetailScreen from './src/pages/CashDetailScreen';
import LedgerDetails from './src/components/ledger/LedgerDetails';
import SplashScreen from './src/components/SplashSceen/SplashScreen';
import FastSlowAnalysis from './src/pages/Reports/FastandSlowMoving';
import ProductExpiryCards from './src/pages/Reports/ExpirySchedule';
import ValuationSummary from './src/pages/Reports/ValuationSummary';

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
      const splashShown = await AsyncStorage.getItem('splashShownOnce');
      const onboarded = await AsyncStorage.getItem('onboardingDone');
      if (!splashShown) {
        // First launch → show SplashScreen
        setInitialRoute('Splash');
      } else {
        // Skip Splash next time
        setInitialRoute(onboarded === 'true' ? 'MainTabs' : 'login');
      }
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
          <Stack.Screen name="Splash" component={SplashScreen} />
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
          <Stack.Screen name="ledgerDetails" component={LedgerDetails} />
          <Stack.Screen name="CashDetailScreen" component={CashDetailScreen} />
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
          {/* ///////// */}

          <Stack.Screen name="valuationSummary" component={ValuationSummary} />
          <Stack.Screen name="fastandSlowMoving" component={FastSlowAnalysis} />
          <Stack.Screen name="expirySchedule" component={ProductExpiryCards} />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </>
  );
}


