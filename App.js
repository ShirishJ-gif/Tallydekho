import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import BottomTabNavigator from './src/navigation/BottomTabNavigator';
import LoginScreen from './src/pages/Login';
import OtpScreen from './src/pages/OtpScreen';
import Getstarted from './src/pages/GetStartedScreen';
import SyncTally from './src/pages/SyncTally';
import PairTallywithPasskey from './src/pages/PairTallywithPasskey';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="login"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="login" component={LoginScreen} />
        <Stack.Screen name="otp" component={OtpScreen} />
        <Stack.Screen name="getStarted" component={Getstarted} />
        <Stack.Screen name="sync" component={SyncTally} />
        <Stack.Screen name="pairWithPassKey" component={PairTallywithPasskey} />
        <Stack.Screen name="main" component={BottomTabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
