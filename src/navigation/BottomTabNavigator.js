import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Dashboard from '../pages/Dashboard';
import StockManagement from '../pages/StocksManagement';
import Ledger from '../pages/Ledger';
import Reports from '../pages/Reports';
import BottomNav from '../components/common/NavBar';
import SalesScreen from '../pages/SalesScreen';
import ExpenseScreen from '../pages/ExpensesScreen';
import PurchasesScreen from '../pages/PurchasesScreen';


const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <>
      <Tab.Navigator
        screenOptions={{headerShown: false, animation:'fade' , tabBarStyle: {display: 'none'}}}>
        <Tab.Screen name="dashboard" component={Dashboard} />
        <Tab.Screen name="stocks" component={StockManagement} />
        <Tab.Screen name="ledger" component={Ledger} />
        <Tab.Screen name="report" component={Reports} />
        <Tab.Screen name="sales" component={SalesScreen} />
        <Tab.Screen name="expenses" component={ExpenseScreen} />
        <Tab.Screen name="purchases" component={PurchasesScreen} />
      </Tab.Navigator>
      <BottomNav />
    </>
  );
}
