import {useState, useEffect} from 'react';
import {Keyboard} from 'react-native';

/**
 * Custom hook to track keyboard visibility state
 * @returns {boolean} isKeyboardVisible - true when keyboard is visible, false otherwise
 */
const useKeyboardVisibility = () => {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidHideListener?.remove();
      keyboardDidShowListener?.remove();
    };
  }, []);

  return isKeyboardVisible;
};

export default useKeyboardVisibility;


