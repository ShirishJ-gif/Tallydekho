import Voice from '@react-native-community/voice';
import {requestMicPermission} from '../../utils/micPermission';

const VoiceHandler = ({
  isListening,
  setIsListening,
  setSearchQuery,
  setIsSearching,
  validWords,
}) => {
  const voiceSetup = () => {
    Voice.onSpeechStart = () => console.log('🟢 Speech started');
    Voice.onSpeechEnd = () => console.log('🔴 Speech ended');
    Voice.onSpeechError = error => console.error('❗Speech error:', error);
    Voice.onSpeechResults = event => {
      const textArray = event.value || [];
      const normalizedValidWords = validWords.map(w => w.trim().toLowerCase());

      const match = textArray.find(text =>
        normalizedValidWords.includes(text.trim().toLowerCase()),
      );

      if (match) {
        console.log('✅ Valid match found:', match);
        setSearchQuery(match);
        setIsSearching(true);
      } else {
        console.log('❌ No valid match found');
      }
    };
  };

  const voiceCleanup = () => {
    Voice.destroy().then(Voice.removeAllListeners);
  };

  const toggleListening = async () => {
    if (isListening) {
      await Voice.stop();
      setIsListening(false);
    } else {
      const permission = await requestMicPermission();
      if (!permission) return;

      try {
        await Voice.start('en-US');
        setIsListening(true);
      } catch (error) {
        console.error('❌ Voice start error:', error);
      }
    }
  };

  return {toggleListening, handleVoiceInput: null, voiceSetup, voiceCleanup};
};

export default VoiceHandler;
