import AsyncStorage from '@react-native-async-storage/async-storage';

// Centralized app flow navigation. Aligns with AppNavigator route names and existing storage keys.
// Storage keys used elsewhere:
// - 'splashShownOnce': set in Splash screen after video ends
// - 'onboardingDone': set to 'true' when onboarding is completed

export const navigateNext = async (navigation, step, extra = {}) => {
  const splashShownOnce = await AsyncStorage.getItem('splashShownOnce');
  const onboardingDone = await AsyncStorage.getItem('onboardingDone');
  const authToken = await AsyncStorage.getItem('authToken');
  const loggedOut = await AsyncStorage.getItem('loggedOut');

  switch (step) {
    case 'APP_START': {
      if (!splashShownOnce) {
        return navigation.replace('Splash');
      }
      if (loggedOut === 'true') {
        return navigation.replace('login');
      }
      // If onboarding is done AND token exists → MainTabs, else login
      if (onboardingDone === 'true' && authToken) {
        return navigation.replace('MainTabs');
      }
      return navigation.replace('login');
    }

    case 'AFTER_SPLASH': {
      await AsyncStorage.setItem('splashShownOnce', 'true');
      const authTokenAfterSplash = await AsyncStorage.getItem('authToken');
      const loggedOutAfterSplash = await AsyncStorage.getItem('loggedOut');
      const onboardingAfterSplash = await AsyncStorage.getItem('onboardingDone');

      if (loggedOutAfterSplash === 'true' || !authTokenAfterSplash) {
        return navigation.replace('login');
      }

      if (onboardingAfterSplash === 'true') {
        return navigation.replace('MainTabs');
      }

      return navigation.replace('getStarted');
    }

    case 'AFTER_LOGIN':
      return navigation.replace('otp', extra);

    case 'AFTER_OTP': {
      const {isPairedFromAPI} = extra;

      // First time installation → show Get Started
      if (onboardingDone !== 'true') {
        return navigation.replace('getStarted');
      }

      // If backend says paired → go directly to dashboard
      if (isPairedFromAPI === true) {
        return navigation.replace('MainTabs');
      }

      // Otherwise continue pairing process
      return navigation.replace('sync');
    }

    case 'AFTER_GET_STARTED': {
      await AsyncStorage.setItem('onboardingDone', 'true');
      return navigation.replace('sync');
    }

    case 'AFTER_SYNC':
      return navigation.replace('pairWithPassKey');

    case 'AFTER_PAIR_WITH_PASSKEY':
      return navigation.replace('pairNew');

    case 'AFTER_PAIR_NEW':
      return navigation.replace('MainTabs');

    case 'LOGOUT':
      return navigation.replace('login');

    default:
      return navigation.replace('login');
  }
};
