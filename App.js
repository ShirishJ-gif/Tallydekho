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
import {BottomNav} from './src/components/common';
import StockManagement from '././src/pages/StocksDashboard';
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
import {Profile} from './src/components/settings';
import FilterScreen3 from './src/pages/Filter/FilterPerfect';
import FilterScreenNew from './src/pages/Filter/Filternew';
import CreditNote from './src/pages/Notes/CreditNote';
import DebitNote from './src/pages/Notes/DebitNote';
import DeliveryNote from './src/pages/Notes/DeliveryNote';
import PurchaseOrders from './src/pages/Order/PurchaseOrders';
import ScannerScreen from './src/pages/Scanner';
import BarcodeScannerScreen from './src/pages/Camera';
import CameraScreen from './src/pages/Camera';
import Quotation from './src/pages/Quotations/Quotation';
import {VoiceSearch as SimpleVoiceSearchScreen} from './src/components/common';
import InvoiceScreen2 from './src/pages/InvoiceScreen2';
import CashDetailScreen from './src/pages/CashDetailScreen';
import Receivables from './src/pages/SwipableCardsScreens/Receivables';
import Payables from './src/pages/SwipableCardsScreens/Payables';
import Payments from './src/pages/SwipableCardsScreens/Payments';
import Receipts from './src/pages/SwipableCardsScreens/Receipts';
import LoansODs from './src/pages/SwipableCardsScreens/LoansODs';
import CashInHand from './src/pages/SwipableCardsScreens/CashInHand';
import CashRegister from './src/pages/Register/CashRegister';
import {LedgerDetails} from './src/components/ledger';
import {SplashScreen} from './src/components/SplashSceen';
import Reports from './src/pages/Reports';
// import Compliance from './src/components/compliance/Compliance';
import {
  LicenseScreen,
  CompanyInformation,
  LanguageRegion,
  CurrencyNumberFormat,
} from './src/components/settings';
import {
  OtherTaxes,
  GST,
  UnmatchedList,
  Financial,
} from './src/components/reports';
import {
  HelpCenter,
  ChannelsQuietHours,
  LowStockExpiryAlerts,
  ComplianceReminders,
  PaymentReminder,
  TallyERPSync,
  BankFeeds,
  EWayBill,
  EInvoice,
  AboutVersions,
  DataSecurity,
  VoucherConfiguration,
} from './src/components/settings';
import EWayBillScreen from './src/pages/EWayBill';
import {
  ValuationSummary,
  TotalStockScreen,
  OnHandStock,
  ItemDetailScreen,
  AgingItemsScreen,
  ReorderQueueScreen,
  WarehousesListScreen,
  WarehouseDetailScreen,
  ExpiryScheduleScreen,
  MovementAnalyticsScreen,
  PrintScreen,
  OnHandStockItemDetail,
  StockBarcode,
  StockSettings,
  NegativeStockExceptionsScreen,
  StockSnapshotScreen,
  TransferHistoryScreen,
  StockLedgerScreen,
  TotalStock,
  StockReports,
  FastVsSlowMovingScreen,
} from './src/components/stocksManagement';
import SalesRegister from './src/pages/Register/SalesRegister';
import ExpenseRegister from './src/pages/Register/ExpenseRegister';
import PurchaseRegister from './src/pages/Register/PurchaseRegister';
import DummyVoucherScreen from './src/pages/Vouchers-notes-orders-display/Dummy';
import Invoices from './src/pages/Vouchers-notes-orders-display/Invoices';
import DummyTestScreen from './src/pages/Vouchers-notes-orders-display/Dummy';
import Vouchers from './src/pages/Vouchers-notes-orders-display/Vouchers';
import Notes from './src/pages/Vouchers-notes-orders-display/Notes';
import Orders from './src/pages/Vouchers-notes-orders-display/Orders';
import Quotations from './src/pages/Vouchers-notes-orders-display/Quotations';
import EInvoices from './src/pages/EInvoice';
import {
  Compliance,
  ComplianceEWayBill,
  ComplianceEInvoicing,
  AuditTrail,
  AIInsights,
  DayBook,
} from './src/components/reports';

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
          <Stack.Screen name="salesRegister" component={SalesRegister} />
          <Stack.Screen name="expenseRegister" component={ExpenseRegister} />
          <Stack.Screen name="purchaseRegister" component={PurchaseRegister} />
          {/* <Stack.Screen name="AllTopParties" component={AllTopPartiesScreen} /> */}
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
          <Stack.Screen name="receivables" component={Receivables} />
          <Stack.Screen name="payables" component={Payables} />
          <Stack.Screen name="payments" component={Payments} />
          <Stack.Screen name="receipts" component={Receipts} />
          <Stack.Screen name="loansODs" component={LoansODs} />
          <Stack.Screen name="cashinHand" component={CashInHand} />
          <Stack.Screen name="cashRegister" component={CashRegister} />
          <Stack.Screen name="filter" component={FilterScreen} />
          <Stack.Screen name="filter2" component={FilterScreenNew} />
          <Stack.Screen name="filter3" component={FilterScreen3} />
          {/* <Stack.Screen name="bankStatements" component={BankStatements} /> */}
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
          <Stack.Screen
            name="fastandSlowMoving"
            component={FastVsSlowMovingScreen}
          />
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
          <Stack.Screen name="UnmatchedList" component={UnmatchedList} />
          <Stack.Screen name="financial" component={Financial} />
          <Stack.Screen name="Support" component={HelpCenter} />
          <Stack.Screen
            name="NotificationChannels"
            component={ChannelsQuietHours}
          />
          <Stack.Screen name="StockAlerts" component={LowStockExpiryAlerts} />
          <Stack.Screen
            name="ComplianceReminders"
            component={ComplianceReminders}
          />
          <Stack.Screen name="PaymentReminders" component={PaymentReminder} />
          <Stack.Screen name="tallyerp" component={TallyERPSync} />
          <Stack.Screen name="BankFeeds" component={BankFeeds} />
          <Stack.Screen name="eWayBill" component={EWayBill} />
          <Stack.Screen name="EWayBill" component={EWayBillScreen} />
          <Stack.Screen name="EInvoice" component={EInvoice} />
          <Stack.Screen name="eInvoices" component={EInvoices} />
          <Stack.Screen
            name="complianceewaybill"
            component={ComplianceEWayBill}
          />
          <Stack.Screen
            name="complianceeinvoicing"
            component={ComplianceEInvoicing}
          />
          <Stack.Screen name="audittrail" component={AuditTrail} />
          <Stack.Screen name="daybook" component={DayBook} />
          <Stack.Screen name="aiinsights" component={AIInsights} />
          <Stack.Screen name="AboutVersions" component={AboutVersions} />
          <Stack.Screen name="DataSecurity" component={DataSecurity} />
          <Stack.Screen name="VoucherConfig" component={VoucherConfiguration} />
          <Stack.Screen name="dummyscreen" component={DummyTestScreen} />
          <Stack.Screen name="invoices" component={Invoices} />
          <Stack.Screen name="vouchers" component={Vouchers} />
          <Stack.Screen name="notes" component={Notes} />
          <Stack.Screen name="orders" component={Orders} />
          <Stack.Screen name="quotations" component={Quotations} />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </>
  );
}
