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
import PaymentVoucher from './src/pages/Vouchers/PaymentVoucher';
import ReceiptVoucher from './src/pages/Vouchers/ReceiptVoucher';
import ContraVoucher from './src/pages/Vouchers/ContraVoucher';
import JournalVoucher from './src/pages/Vouchers/JournalVoucher';
import InvoiceScreen from './src/pages/InvoiceScreen';
import SettingsScreen from './src/pages/Settings';
import {Profile} from './src/components/settings';
import CreditNote from './src/pages/Notes/CreditNote';
import DebitNote from './src/pages/Notes/DebitNote';
import DeliveryNote from './src/pages/Notes/DeliveryNote';
import PurchaseOrders from './src/pages/Order/PurchaseOrders';
import ScannerScreen from './src/pages/Scanner';
import Quotation from './src/pages/Quotations/Quotation';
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
import TransferDetails from './src/components/stocksManagement/StockActions/StockReports/TransferDetailsScreen';
import EWayBillList from './src/pages/EWayBillList';
import EWayBillScreen from './src/pages/EWayBill';
import EInvoicesList from './src/pages/EInvoiceList';
import {setGlobalFont} from './src/utils/GlobalFont';

// Custom Bottom Nav

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// setGlobalFont({});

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
          {/* ===== AUTHENTICATION & ONBOARDING ===== */}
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

          {/* ===== MAIN BUSINESS SCREENS ===== */}
          <Stack.Screen name="sales" component={SalesScreen} />
          <Stack.Screen name="expenses" component={ExpenseScreen} />
          <Stack.Screen name="purchases" component={PurchasesScreen} />
          <Stack.Screen name="CashDetailScreen" component={CashDetailScreen} />

          {/* ===== INVOICES & DOCUMENTS ===== */}
          <Stack.Screen name="salesInvoice" component={CreateSalesInvoice} />
          <Stack.Screen name="purchaseInvoice" component={PurchaseInvoice} />
          <Stack.Screen name="invoice" component={InvoiceScreen} />
          <Stack.Screen name="invoice2" component={InvoiceScreen2} />
          <Stack.Screen name="quotation" component={Quotation} />
          <Stack.Screen name="creditNote" component={CreditNote} />
          <Stack.Screen name="debitNote" component={DebitNote} />
          <Stack.Screen name="deliveryNote" component={DeliveryNote} />
          <Stack.Screen name="voucher" component={Voucher} />
          <Stack.Screen name="paymentVoucher" component={PaymentVoucher} />
          <Stack.Screen name="receiptVoucher" component={ReceiptVoucher} />
          <Stack.Screen name="contraVoucher" component={ContraVoucher} />
          <Stack.Screen name="journalVoucher" component={JournalVoucher} />

          {/* ===== ORDERS ===== */}
          <Stack.Screen name="salesOrders" component={SaleOrders} />
          <Stack.Screen name="purchaseOrders" component={PurchaseOrders} />

          {/* ===== FINANCIAL MANAGEMENT ===== */}
          <Stack.Screen name="ledgerDetails" component={LedgerDetails} />
          <Stack.Screen name="receivables" component={Receivables} />
          <Stack.Screen name="payables" component={Payables} />
          <Stack.Screen name="payments" component={Payments} />
          <Stack.Screen name="receipts" component={Receipts} />
          <Stack.Screen name="loansODs" component={LoansODs} />
          <Stack.Screen name="cashinHand" component={CashInHand} />
          <Stack.Screen name="cashRegister" component={CashRegister} />

          {/* ===== REGISTERS ===== */}
          <Stack.Screen name="salesRegister" component={SalesRegister} />
          <Stack.Screen name="expenseRegister" component={ExpenseRegister} />
          <Stack.Screen name="purchaseRegister" component={PurchaseRegister} />

          {/* ===== STOCK MANAGEMENT ===== */}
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
          <Stack.Screen name="TransferDetails" component={TransferDetails} />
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

          {/* ===== REPORTS & ANALYTICS ===== */}
          <Stack.Screen name="Compliance" component={Compliance} />
          <Stack.Screen name="otherTaxes" component={OtherTaxes} />
          <Stack.Screen name="gst" component={GST} />
          <Stack.Screen name="UnmatchedList" component={UnmatchedList} />
          <Stack.Screen name="financial" component={Financial} />
          <Stack.Screen name="audittrail" component={AuditTrail} />
          <Stack.Screen name="daybook" component={DayBook} />
          <Stack.Screen name="aiinsights" component={AIInsights} />

          {/* ===== SETTINGS & CONFIGURATION ===== */}
          <Stack.Screen name="settings" component={SettingsScreen} />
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
          <Stack.Screen name="AboutVersions" component={AboutVersions} />
          <Stack.Screen name="DataSecurity" component={DataSecurity} />
          <Stack.Screen name="VoucherConfig" component={VoucherConfiguration} />

          {/* ===== INTEGRATIONS & E-SERVICES ===== */}
          <Stack.Screen name="eWayBill" component={EWayBill} />
          <Stack.Screen name="EWayBill" component={EWayBillScreen} />
          <Stack.Screen name="EWayBillList" component={EWayBillList} />
          <Stack.Screen name="EInvoice" component={EInvoice} />
          <Stack.Screen name="eInvoices" component={EInvoices} />
          <Stack.Screen name="EInvoicesList" component={EInvoicesList} />
          <Stack.Screen
            name="complianceewaybill"
            component={ComplianceEWayBill}
          />
          <Stack.Screen
            name="complianceeinvoicing"
            component={ComplianceEInvoicing}
          />

          {/* ===== UTILITIES & TOOLS ===== */}
          <Stack.Screen name="notification" component={NotificationsScreen} />
          <Stack.Screen name="scanner" component={ScannerScreen} />
          {/* ===== DISPLAY & VIEW SCREENS ===== */}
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
