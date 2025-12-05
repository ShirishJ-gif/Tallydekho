import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import debounce from 'lodash.debounce';
import {
  startListening,
  stopListening,
  addEventListener,
} from '@ascendtis/react-native-voice-to-text';
import type {EmitterSubscription} from 'react-native';

interface SearchVoiceFieldProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  micStyle?: ViewStyle;
}

const SearchVoiceField: React.FC<SearchVoiceFieldProps> = ({
  onSearch,
  placeholder = 'Search...',
  containerStyle,
  inputStyle,
  micStyle,
}) => {
  const [search, setSearch] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔵 Debounce API calls
  const debouncedSearch = useCallback(
    debounce((text: string) => {
      if (text.trim().length > 0) {
        onSearch(text);
      }
    }, 500),
    [onSearch],
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  // 🔐 Request microphone permission (Android)
  const requestMicrophonePermission = useCallback(async () => {
    if (Platform.OS !== 'android') {
      return true;
    }
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: 'Microphone Permission',
        message: 'We need your permission to access the microphone',
        buttonNegative: 'Cancel',
        buttonPositive: 'Allow',
      },
    );
    const isGranted = granted === PermissionsAndroid.RESULTS.GRANTED;
    if (!isGranted) {
      Alert.alert(
        'Permission required',
        'Please enable microphone access to use voice search.',
      );
    }
    return isGranted;
  }, []);

  // 🎧 Subscribe to native speech events
  useEffect(() => {
    const subs: EmitterSubscription[] = [];

    subs.push(
      addEventListener('onSpeechResults', (event: any) => {
        const finalText = event?.value ?? '';
        if (finalText) {
          setSearch(finalText);
          debouncedSearch(finalText);
        }
        setLoading(false);
        setIsRecording(false);
      }),
    );

    subs.push(
      addEventListener('onSpeechPartialResults', (event: any) => {
        const partial = event?.value ?? '';
        if (partial) {
          setSearch(partial);
        }
      }),
    );

    subs.push(
      addEventListener('onSpeechError', (event: any) => {
        console.log('Voice error:', event);
        setIsRecording(false);
        setLoading(false);
        Alert.alert(
          'Voice recognition error',
          event?.message ?? 'Please try again.',
        );
      }),
    );

    subs.push(
      addEventListener('onSpeechEnd', () => {
        setIsRecording(false);
        setLoading(false);
      }),
    );

    return () => {
      subs.forEach(sub => sub.remove());
    };
  }, [debouncedSearch]);

  // 🎤 Start Listening
  const handleStart = async () => {
    console.log(startListening);
    try {
      const hasPermission = await requestMicrophonePermission();
      if (!hasPermission || isRecording) {
        return;
      }
      setLoading(false);
      setIsRecording(true);
      await startListening();
    } catch (e) {
      console.log('Voice start error:', e);
      setIsRecording(false);
    }
  };

  // 🛑 Stop Listening
  const handleStop = async () => {
    try {
      setLoading(true);
      await stopListening();
    } catch (e) {
      console.log('Voice stop error:', e);
      setLoading(false);
      setIsRecording(false);
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        value={search}
        placeholder={placeholder}
        style={[styles.input, inputStyle]}
        onChangeText={txt => {
          setSearch(txt);
          debouncedSearch(txt);
        }}
      />

      <TouchableOpacity
        style={[styles.micButton, micStyle]}
        onPress={isRecording ? handleStop : handleStart}>
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
         <></>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default SearchVoiceField;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 12,
    borderRadius: 10,
    height: Platform.OS === 'ios' ? 56 : 48,
    minHeight: Platform.OS === 'ios' ? 56 : 48,
  },
  input: {
    flex: 1,
    fontSize: Platform.OS === 'ios' ? 16 : 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    fontSize: 16,
    color: '#000',
  },
  micButton: {
    backgroundColor: '#CD0141',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});
