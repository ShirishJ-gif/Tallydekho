import React, { useCallback, useEffect, useState } from "react";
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
  NativeModules,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import debounce from "lodash.debounce";
import {
  startListening,
  stopListening,
  addEventListener,
  destroy,
} from "@ascendtis/react-native-voice-to-text";
import type { EmitterSubscription } from "react-native";
 
interface SearchVoiceFieldProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  micStyle?: ViewStyle;
}
 
const SearchVoiceField: React.FC<SearchVoiceFieldProps> = ({
  onSearch,
  placeholder = "Search...",
  containerStyle,
  inputStyle,
  micStyle,
}) => {
  const [search, setSearch] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [voiceReady, setVoiceReady] = useState(
    () => NativeModules?.VoiceToText != null
  );
 
  const notifyVoiceUnavailable = useCallback(() => {
    Alert.alert(
      "Voice search unavailable",
      "The voice recognition module is not available. Please reinstall or relink @ascendtis/react-native-voice-to-text."
    );
  }, []);

  const ensureVoiceModule = useCallback(() => {
    if (NativeModules?.VoiceToText != null) {
      if (!voiceReady) {
        setVoiceReady(true);
      }
      return true;
    }
    setVoiceReady(false);
    notifyVoiceUnavailable();
    return false;
  }, [voiceReady, notifyVoiceUnavailable]);

  const safeOnSearch = useCallback(
    (text: string) => {
      if (typeof onSearch === "function") {
        onSearch(text);
      } else {
        console.warn(
          "[SearchVoiceField] onSearch prop is missing. Provide a handler to receive voice input."
        );
      }
    },
    [onSearch]
  );

  // 🔵 Debounce API calls (still emit empty string so parent can reset state)
  const debouncedSearch = useState(() =>
    debounce((text: string) => {
      const trimmed = text.trim();
      if (trimmed.length === 0) {
        safeOnSearch("");
        return;
      }
      safeOnSearch(trimmed);
    }, 500)
  )[0];
 
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);
 
  // 🔐 Request microphone permission (Android)
  const requestMicrophonePermission = useCallback(async () => {
    if (Platform.OS !== "android") {
      return true;
    }
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: "Microphone Permission",
        message: "We need your permission to access the microphone",
        buttonNegative: "Cancel",
        buttonPositive: "Allow",
      }
    );
    const isGranted = granted === PermissionsAndroid.RESULTS.GRANTED;
    if (!isGranted) {
      Alert.alert("Permission required", "Please enable microphone access to use voice search.");
    }
    return isGranted;
  }, []);
 
  // 🎧 Subscribe to native speech events
  useEffect(() => {
    if (voiceReady) {
      return;
    }

    const poll = setInterval(() => {
      if (NativeModules?.VoiceToText != null) {
        setVoiceReady(true);
      }
    }, 1000);

    return () => clearInterval(poll);
  }, [voiceReady]);

  useEffect(() => {
    if (!voiceReady) {
      console.warn(
        "[SearchVoiceField] Voice module not available. Skipping event subscriptions."
      );
      return;
    }

    const subs: EmitterSubscription[] = [];
 
    subs.push(
      addEventListener("onSpeechResults", (event: any) => {
        const finalText = event?.value ?? "";
        if (finalText) {
          const normalized =
            typeof finalText === "string"
              ? finalText
              : Array.isArray(finalText)
              ? finalText.join(" ")
              : "";
          if (normalized) {
            setSearch(normalized);
            debouncedSearch(normalized);
          }
        }
        setLoading(false);
        setIsRecording(false);
      })
    );
 
    subs.push(
      addEventListener("onSpeechPartialResults", (event: any) => {
        const partialValue =
          typeof event?.value === "string"
            ? event.value
            : Array.isArray(event?.value)
            ? event?.value.join(" ")
            : "";
        setSearch(partialValue);
      })
    );
 
    subs.push(
      addEventListener("onSpeechError", (event: any) => {
        console.log("Voice error:", event);
        setIsRecording(false);
        setLoading(false);
        Alert.alert("Voice recognition error", event?.message ?? "Please try again.");
      })
    );
 
    subs.push(
      addEventListener("onSpeechEnd", () => {
        setIsRecording(false);
        setLoading(false);
      })
    );
 
    return () => {
      subs.forEach((sub) => sub.remove());
    };
  }, [debouncedSearch, voiceReady]);

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
      if (voiceReady) {
        destroy().catch((err) =>
          console.warn("[SearchVoiceField] Failed to destroy voice module", err)
        );
      }
    };
  }, [debouncedSearch, voiceReady]);
 
  // 🎤 Start Listening
  const handleStart = async () => {
    try {
      if (!ensureVoiceModule()) {
        return;
      }
      const hasPermission = await requestMicrophonePermission();
      if (!hasPermission || isRecording) {
        return;
      }
      setLoading(false);
      setIsRecording(true);
      await startListening();
    } catch (e) {
      console.log("Voice start error:", e);
      Alert.alert(
        "Voice recognition error",
        "Unable to start the microphone. Please try again."
      );
      setIsRecording(false);
      setLoading(false);
    }
  };
 
  // 🛑 Stop Listening
  const handleStop = async () => {
    try {
      if (!ensureVoiceModule()) {
        return;
      }
      setLoading(true);
      await stopListening();
    } catch (e) {
      console.log("Voice stop error:", e);
      Alert.alert(
        "Voice recognition error",
        "Unable to stop the microphone. Please try again."
      );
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
        onChangeText={(txt) => {
          setSearch(txt);
          if (txt.trim().length === 0) {
            debouncedSearch.cancel();
            safeOnSearch("");
            return;
          }
          debouncedSearch(txt);
        }}
      />
 
      <TouchableOpacity
        style={[styles.micButton, micStyle]}
        onPress={isRecording ? handleStop : handleStart}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Icon name={isRecording ? "mic-off" : "mic"} size={22} color="#fff" />
        )}
      </TouchableOpacity>
    </View>
  );
};
 
export default SearchVoiceField;
 
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 12,
    borderRadius: 10,
    height: 48,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  micButton: {
    backgroundColor: "#CD0141",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
});