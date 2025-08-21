import React, {useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Toast from 'react-native-toast-message';

// Screens
import LoginScreen from './src/pages/Login';
import OtpScreen from './src/pages/OtpScreen';
import Dashboard from './src/pages/Dashboard';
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
import ReceivablesDetail from './src/components/recievables/ReceivablesDetail';
import Profile from './src/components/settings/Profile';
import PayablesDetail from './src/components/payables/PayablesDetail';
import FilterScreen3 from './src/pages/Filter/FilterPerfect';
import FilterScreenNew from './src/pages/Filter/Filternew';
import CreditNote from './src/pages/Notes/CreditNote';
import DebitNote from './src/pages/Notes/DebitNote';
import DeliveryNote from './src/pages/Notes/DeliveryNote';
import PurchaseOrders from './src/pages/Order/PurchaseOrders';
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
import StockReports from './src/components/stocksManagement/StockReports/StockReport';
import StockSettings from './src/components/stocksManagement/StockSettings';
import FastSlowAnalysis from './src/components/stocksManagement/StockReports/FastandSlowMoving';
import ExpiryScheduleScreen from './src/components/stocksManagement/StockReports/ExpiryScheduleScreen';
import ValuationSummary from './src/components/stocksManagement/StockReports/ValuationSummary';
import TotalStockScreen from './src/components/stocksManagement/TotalStockScreen';
import ItemDetailScreen from './src/components/stocksManagement/ItemDetailScreen';
import AgingItemsScreen from './src/components/stocksManagement/AgingItemsScreen';
import ReorderQueueScreen from './src/components/stocksManagement/ReorderQueueScreen';
import WarehousesListScreen from './src/components/stocksManagement/WarehousesListScreen';
import WarehouseDetailScreen from './src/components/stocksManagement/WarehouseDetailScreen';
import MovementAnalyticsScreen from './src/components/stocksManagement/MovementAnalyticsScreen';
import Reports from './src/pages/Reports';
import StockBarcode from './src/components/stocksManagement/StockBarcode/StockBarcode';
import PrintScreen from './src/components/stocksManagement/StockBarcode/PrintScreen';
import TotalStock from './src/components/stocksManagement/TotalStock';
import OnHandStock from './src/components/stocksManagement/OnHandStock';
import OnHandStockItemDetail from './src/components/stocksManagement/OnHandStockItemDetail';
import StockLedgerScreen from './src/components/stocksManagement/StockReports/StockLedgerScreen';
import NegativeStockExceptionsScreen from './src/components/stocksManagement/StockReports/NegativeStockExceptionsScreen';
import StockSnapshotScreen from './src/components/stocksManagement/StockReports/StockSnapshotScreen';
import TransferHistoryScreen from './src/components/stocksManagement/StockReports/TransferHistoryScreen';
import Compliance from './src/components/compliance/Compliance';
import LicenseScreen from './src/components/settings/License';
import CompanyInformation from './src/components/settings/CompanyInformation';
import LanguageRegion from './src/components/settings/LanguageRegion';
import CurrencyNumberFormat from './src/components/settings/CurrencyNumberFormat';
import OtherTaxes from './src/components/reports/OtherTaxes';
import GST from './src/components/reports/GST';
import Financial from './src/components/reports/Financial';
import HelpCenter from './src/components/settings/HelpCenter';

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
          <Stack.Screen name="profile" component={Profile} />
          <Stack.Screen name="license" component={LicenseScreen} />
          <Stack.Screen
            name="companyInformation"
            component={CompanyInformation}
          />
          <Stack.Screen name="languageRegion" component={LanguageRegion} />
          <Stack.Screen
            name="currencyNumberFormat"
            component={CurrencyNumberFormat}
          />
          <Stack.Screen name="scanner" component={ScannerScreen} />
          <Stack.Screen name="invoice" component={InvoiceScreen} />
          <Stack.Screen name="invoice2" component={InvoiceScreen2} />
          <Stack.Screen name="voice" component={SimpleVoiceSearchScreen} />
          <Stack.Screen name="barcodeScanner" component={CameraScreen} />
          {/* ///////// */}

          <Stack.Screen name="valuationSummary" component={ValuationSummary} />
          <Stack.Screen name="fastandSlowMoving" component={FastSlowAnalysis} />
          <Stack.Screen
            name="expirySchedule"
            component={ExpiryScheduleScreen}
          />
          <Stack.Screen name="totalStock" component={TotalStockScreen} />
          <Stack.Screen name="onHandStock" component={OnHandStock} />
          <Stack.Screen name="itemDetail" component={ItemDetailScreen} />
          <Stack.Screen name="agingItems" component={AgingItemsScreen} />
          <Stack.Screen name="reorderQueue" component={ReorderQueueScreen} />
          <Stack.Screen
            name="warehousesList"
            component={WarehousesListScreen}
          />
          <Stack.Screen
            name="warehouseDetails"
            component={WarehouseDetailScreen}
          />
          <Stack.Screen name="stockReports" component={StockReports} />
          <Stack.Screen name="stockLedger" component={StockLedgerScreen} />
          <Stack.Screen
            name="negativeStockExceptions"
            component={NegativeStockExceptionsScreen}
          />
          <Stack.Screen name="stockSnapshot" component={StockSnapshotScreen} />
          <Stack.Screen
            name="TransferHistoryScreen"
            component={TransferHistoryScreen}
          />
          <Stack.Screen name="stockSettings" component={StockSettings} />
          <Stack.Screen name="stockBarcode" component={StockBarcode} />
          <Stack.Screen name="warehouseTotalStock" component={TotalStock} />
          <Stack.Screen name="warehouseOnHandStock" component={OnHandStock} />
          <Stack.Screen
            name="onHandStockItemDetail"
            component={OnHandStockItemDetail}
          />

          <Stack.Screen name="print" component={PrintScreen} />
          <Stack.Screen
            name="movementAnalytics"
            component={MovementAnalyticsScreen}
          />
          <Stack.Screen name="Compliance" component={Compliance} />
          <Stack.Screen name="otherTaxes" component={OtherTaxes} />
          <Stack.Screen name="gst" component={GST} />
          <Stack.Screen name="financial" component={Financial} />
          <Stack.Screen name="Support" component={HelpCenter} />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </>
  );
}
