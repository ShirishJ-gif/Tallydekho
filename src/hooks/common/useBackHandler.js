/**
 * Custom hook for handling hardware back button
 * Extracted from 20+ screens to reduce duplication
 */

import {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';

/**
 * Hook to handle hardware back button press
 * @param {Function} onBackPress - Custom handler function (optional)
 * @param {Object} options - Configuration options
 * @param {boolean} options.preventDefault - Whether to prevent default back behavior (default: true)
 * @param {string} options.fallbackRoute - Route to navigate to if can't go back (default: 'MainTabs')
 * @param {string} options.fallbackScreen - Screen within fallback route (default: 'dashboard')
 */
export const useBackHandler = (
  onBackPress = null,
  options = {},
) => {
  const navigation = useNavigation();
  const {
    preventDefault = true,
    fallbackRoute = 'MainTabs',
    fallbackScreen = 'dashboard',
  } = options;

  useFocusEffect(
    useCallback(() => {
      const onBackButtonPress = () => {
        // If custom handler provided, use it
        if (onBackPress) {
          const result = onBackPress();
          return result !== false; // Return true to prevent default if handler doesn't return false
        }

        // Default behavior
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          // Navigate to fallback route
          try {
            navigation.navigate(fallbackRoute, {screen: fallbackScreen});
          } catch (error) {
            // Fallback navigation failed, allow default behavior
            return false;
          }
        }

        return preventDefault; // Prevent default back behavior
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackButtonPress,
      );

      return () => backHandler.remove();
    }, [navigation, onBackPress, preventDefault, fallbackRoute, fallbackScreen]),
  );
};

