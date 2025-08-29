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
import Profile from './src/components/settings/AccountAndOrganizations/Profile';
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
import SimpleVoiceSearchScreen from './src/components/common/VoiceSearch';
import InvoiceScreen2 from './src/pages/InvoiceScreen2';
import CashDetailScreen from './src/pages/CashDetailScreen';
import Receivables from './src/pages/SwipableCardsScreens/Receivables';
import Payables from './src/pages/SwipableCardsScreens/Payables';
import Payments from './src/pages/SwipableCardsScreens/Payments';
import Receipts from './src/pages/SwipableCardsScreens/Receipts';
import LoansODs from './src/pages/SwipableCardsScreens/LoansODs';
import CashInHand from './src/pages/SwipableCardsScreens/CashInHand';
import CashRegister from './src/pages/Register/CashRegister';
import LedgerDetails from './src/components/ledger/LedgerDetails';
import SplashScreen from './src/components/SplashSceen/SplashScreen';
import Reports from './src/pages/Reports';
import Compliance from './src/components/compliance/Compliance';
import LicenseScreen from './src/components/settings/AccountAndOrganizations/License';
import CompanyInformation from './src/components/settings/AccountAndOrganizations/CompanyInformation';
import LanguageRegion from './src/components/settings/Preferences/LanguageRegion';
import CurrencyNumberFormat from './src/components/settings/Preferences/CurrencyNumberFormat';
import OtherTaxes from './src/components/reports/OtherTaxes';
import GST from './src/components/reports/GST';
import Financial from './src/components/reports/Financial';
import HelpCenter from './src/components/settings/ContactAndInformations/HelpCenter';
import ChannelsQuietHours from './src/components/settings/Notifications/ChannelsQuietHours';
import LowStockExpiryAlerts from './src/components/settings/Notifications/LowStockExpiryAlerts';
import ComplianceReminders from './src/components/settings/Notifications/ComplianceReminders';
import PaymentReminder from './src/components/settings/Notifications/PaymentReminder';
import TallyERPSync from './src/components/settings/Integrations/TallyERPSync';
import BankFeeds from './src/components/settings/Integrations/BankFeeds';
import EWayBill from './src/components/settings/Integrations/EWayBill';
import EInvoice from './src/components/settings/Integrations/EInvoice';
import AboutVersions from './src/components/settings/ContactAndInformations/AboutVersions';
import DataSecurity from './src/components/settings/ContactAndInformations/DataSecurity';
import VoucherConfiguration from './src/components/settings/Preferences/VoucherConfiguration';
import ValuationSummary from './src/components/stocksManagement/StockActions/StockReports/ValuationSummary';
import TotalStockScreen from './src/components/stocksManagement/StockOverview/TotalStock/TotalStockScreen';
import OnHandStock from './src/components/stocksManagement/StockOverview/Warehouses/OnHandStock';
import ItemDetailScreen from './src/components/stocksManagement/StockOverview/TotalStock/ItemDetailScreen';
import AgingItemsScreen from './src/components/stocksManagement/StockOverview/AgedInventory/AgingItemsScreen';
import ReorderQueueScreen from './src/components/stocksManagement/StockOverview/LowStockItems/ReorderQueueScreen';
import WarehousesListScreen from './src/components/stocksManagement/StockOverview/Warehouses/WarehousesListScreen';
import WarehouseDetailScreen from './src/components/stocksManagement/StockOverview/Warehouses/WarehouseDetailScreen';
import ExpiryScheduleScreen from './src/components/stocksManagement/StockActions/StockReports/ExpiryScheduleScreen';
import MovementAnalyticsScreen from './src/components/stocksManagement/StockOverview/FastMovingItems/MovementAnalyticsScreen';
import PrintScreen from './src/components/stocksManagement/StockActions/StockBarcode/PrintScreen';
import OnHandStockItemDetail from './src/components/stocksManagement/StockOverview/Warehouses/OnHandStockItemDetail';
import StockBarcode from './src/components/stocksManagement/StockActions/StockBarcode/StockBarcode';
import StockSettings from './src/components/stocksManagement/StockActions/StockSettings';
import NegativeStockExceptionsScreen from './src/components/stocksManagement/StockActions/StockReports/NegativeStockExceptionsScreen';
import StockSnapshotScreen from './src/components/stocksManagement/StockActions/StockReports/StockSnapshotScreen';
import TransferHistoryScreen from './src/components/stocksManagement/StockActions/StockReports/TransferHistoryScreen';
import StockLedgerScreen from './src/components/stocksManagement/StockActions/StockReports/StockLedgerScreen';
import TotalStock from './src/components/stocksManagement/StockOverview/Warehouses/TotalStock';
import StockReports from './src/components/stocksManagement/StockActions/StockReports/StockReport';
import FastVsSlowMovingScreen from './src/components/stocksManagement/StockActions/StockReports/FastandSlowMoving';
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
          <Stack.Screen name="EInvoice" component={EInvoice} />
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
