import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import {SplashScreen} from '../components/splash';
import LoginScreen from '../screens/auth/Login';
import OtpScreen from '../screens/auth/OtpScreen';
import Getstarted from '../screens/auth/GetStartedScreen';
import SyncTally from '../screens/SyncTally';
import PairTallywithPasskey from '../screens/PairTallywithPasskey';
import PairTallyNew from '../screens/PairTallyNew';
import SalesScreen from '../screens/SalesScreen';
import ExpensesScreen from '../screens/ExpensesScreen';
import PurchasesScreen from '../screens/PurchasesScreen';
import InvoiceScreen from '../screens/invoices/InvoiceScreen';
import InvoiceScreen2 from '../screens/invoices/InvoiceScreen2';
import Quotation from '../screens/Quotations/Quotation';
import CreditNote from '../screens/Notes/CreditNote';
import DebitNote from '../screens/Notes/DebitNote';
import DeliveryNote from '../screens/Notes/DeliveryNote';
import Voucher from '../screens/Vouchers/Voucher';
import PaymentVoucher from '../screens/Vouchers/PaymentVoucher';
import ReceiptVoucher from '../screens/Vouchers/ReceiptVoucher';
import ContraVoucher from '../screens/Vouchers/ContraVoucher';
import JournalVoucher from '../screens/Vouchers/JournalVoucher';
import SaleOrders from '../screens/Order/SalesOrders';
import PurchaseOrders from '../screens/Order/PurchaseOrders';
import {LedgerDetails} from '../components/ledger';
import Receivables from '../screens/SwipableCardsScreens/Receivables';
import Payables from '../screens/SwipableCardsScreens/Payables';
import Payments from '../screens/SwipableCardsScreens/Payments';
import Receipts from '../screens/SwipableCardsScreens/Receipts';
import LoansODs from '../screens/SwipableCardsScreens/LoansODs';
import CashInHand from '../screens/SwipableCardsScreens/CashInHand';
import CashRegister from '../screens/Register/CashRegister';
import SalesRegister from '../screens/Register/SalesRegister';
import ExpenseRegister from '../screens/Register/ExpenseRegister';
import PurchaseRegister from '../screens/Register/PurchaseRegister';
import {
  AgingItemsScreen,
  ExpiryScheduleScreen,
  FastVsSlowMovingScreen,
  ItemDetailScreen,
  MovementAnalyticsScreen,
  NegativeStockExceptionsScreen,
  OnHandStock,
  OnHandStockItemDetail,
  PrintScreen,
  ReorderQueueScreen,
  StockBarcode,
  StockLedgerScreen,
  StockReports,
  StockSettings,
  StockSnapshotScreen,
  TotalStock,
  TotalStockScreen,
  TransferHistoryScreen,
  ValuationSummary,
  WarehouseDetailScreen,
  WarehousesListScreen,
} from '../components/stocksManagement';
import TransferDetails from '../components/stocksManagement/StockActions/StockReports/TransferDetailsScreen';
import {
  AIInsights,
  AuditTrail,
  Compliance,
  ComplianceEInvoicing,
  ComplianceEWayBill,
  DayBook,
  Financial,
  OtherTaxes,
  UnmatchedList,
} from '../components/reports';
import SettingsScreen from '../screens/Settings';
import {
  AboutVersions,
  BankFeeds,
  ChannelsQuietHours,
  CompanyInformation,
  ComplianceReminders,
  CurrencyNumberFormat,
  DataSecurity,
  EInvoice,
  EWayBill,
  HelpCenter,
  LanguageRegion,
  LicenseScreen,
  LowStockExpiryAlerts,
  PaymentReminder,
  Profile,
  TallyERPSync,
  VoucherConfiguration,
} from '../components/settings';
import Quotations from '../screens/shared/VouchersNotesOrdersDisplay/Quotations';
import Orders from '../screens/shared/VouchersNotesOrdersDisplay/Orders';
import Notes from '../screens/shared/VouchersNotesOrdersDisplay/Notes';
import Vouchers from '../screens/shared/VouchersNotesOrdersDisplay/Vouchers';
import Invoices from '../screens/shared/VouchersNotesOrdersDisplay/Invoices';
import ScannerScreen from '../screens/Scanner';
import NotificationsScreen from '../screens/NotificationScreen';
import EInvoicesList from '../screens/invoices/EInvoiceList';
import EInvoices from '../screens/invoices/EInvoice';
import EWayBillList from '../screens/invoices/EWayBillList';
import EWayBillScreen from '../screens/invoices/EWayBill';
import PurchaseInvoice from '../screens/invoices/Invoice/PurchaseInvoice';
import CashDetailScreen from '../screens/CashDetailScreen';
import SalesInvoiceScreen from '../screens/invoices/Invoice/SalesInvoice';
import Dummy from '../screens/shared/VouchersNotesOrdersDisplay/Dummy';
import GSTScreen from '../components/reports/Compliance/components/GST';
import TallyDekhoWebView from '../components/common/Webview';

const Stack = createNativeStackNavigator();

export default function AppNavigator({initialRoute}) {
  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="login" component={LoginScreen} />
      <Stack.Screen name="otp" component={OtpScreen} />
      <Stack.Screen name="getStarted" component={Getstarted} />
      <Stack.Screen name="sync" component={SyncTally} />
      <Stack.Screen name="pairWithPassKey" component={PairTallywithPasskey} />
      <Stack.Screen name="pairNew" component={PairTallyNew} />
      <Stack.Screen name="MainTabs" component={TabNavigator} />

      {/* ===== MAIN BUSINESS SCREENS ===== */}
      <Stack.Screen name="sales" component={SalesScreen} />
      <Stack.Screen name="expenses" component={ExpensesScreen} />
      <Stack.Screen name="purchases" component={PurchasesScreen} />
      <Stack.Screen name="CashDetailScreen" component={CashDetailScreen} />

      {/* ===== INVOICES & DOCUMENTS ===== */}
      <Stack.Screen name="salesInvoice" component={SalesInvoiceScreen} />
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
      <Stack.Screen name="expirySchedule" component={ExpiryScheduleScreen} />
      <Stack.Screen name="totalStock" component={TotalStockScreen} />
      <Stack.Screen name="onHandStock" component={OnHandStock} />
      <Stack.Screen name="itemDetail" component={ItemDetailScreen} />
      <Stack.Screen name="agingItems" component={AgingItemsScreen} />
      <Stack.Screen name="reorderQueue" component={ReorderQueueScreen} />
      <Stack.Screen name="warehousesList" component={WarehousesListScreen} />
      <Stack.Screen name="warehouseDetails" component={WarehouseDetailScreen} />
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
      <Stack.Screen name="gst" component={GSTScreen} />
      <Stack.Screen name="UnmatchedList" component={UnmatchedList} />
      <Stack.Screen name="financial" component={Financial} />
      <Stack.Screen name="audittrail" component={AuditTrail} />
      <Stack.Screen name="daybook" component={DayBook} />
      <Stack.Screen name="aiinsights" component={AIInsights} />

      {/* ===== SETTINGS & CONFIGURATION ===== */}
      <Stack.Screen name="settings" component={SettingsScreen} />
      <Stack.Screen name="profile" component={Profile} />
      <Stack.Screen name="license" component={LicenseScreen} />
      <Stack.Screen name="companyInformation" component={CompanyInformation} />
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
      <Stack.Screen name="complianceewaybill" component={ComplianceEWayBill} />
      <Stack.Screen
        name="complianceeinvoicing"
        component={ComplianceEInvoicing}
      />

      {/* ===== UTILITIES & TOOLS ===== */}
      <Stack.Screen name="notification" component={NotificationsScreen} />
      <Stack.Screen name="scanner" component={ScannerScreen} />
      {/* ===== DISPLAY & VIEW SCREENS ===== */}
      <Stack.Screen name="dummyscreen" component={Dummy} />
      <Stack.Screen name="invoices" component={Invoices} />
      <Stack.Screen name="vouchers" component={Vouchers} />
      <Stack.Screen name="notes" component={Notes} />
      <Stack.Screen name="orders" component={Orders} />
      <Stack.Screen name="quotations" component={Quotations} />
      <Stack.Screen
        name="TallyDekhoWebView"
        component={TallyDekhoWebView}
        options={{title: 'TallyDekho'}}
      />
    </Stack.Navigator>
  );
}
