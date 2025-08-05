import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  SafeAreaView,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Dummy data for matching
const DUMMY_WORDS = [
  'apple',
  'banana',
  'orange',
  'grape',
  'strawberry',
  'blueberry',
  'car',
  'truck',
  'motorcycle',
  'bicycle',
  'bus',
  'train',
  'book',
  'pen',
  'paper',
  'computer',
  'phone',
  'tablet',
  'dog',
  'cat',
  'bird',
  'fish',
  'rabbit',
  'hamster',
  'house',
  'apartment',
  'office',
  'school',
  'hospital',
  'restaurant',
  'music',
  'movie',
  'game',
  'sport',
  'art',
  'dance',
  'coffee',
  'tea',
  'water',
  'juice',
  'milk',
  'soda',
  'pizza',
  'burger',
  'pasta',
  'salad',
  'sandwich',
  'soup',
  'red',
  'blue',
  'green',
  'yellow',
  'black',
  'white',
  'run',
  'walk',
  'jump',
  'swim',
  'dance',
  'sing',
  'happy',
  'sad',
  'angry',
  'excited',
  'calm',
  'tired',
  'morning',
  'afternoon',
  'evening',
  'night',
  'today',
  'tomorrow',
];

const SimpleVoiceSearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Simulate voice recognition with a modal
  const simulateVoiceRecognition = () => {
    setShowVoiceModal(true);
    setIsListening(true);

    // Simulate voice input after 3 seconds
    setTimeout(() => {
      const randomWord =
        DUMMY_WORDS[Math.floor(Math.random() * DUMMY_WORDS.length)];
      setSearchQuery(randomWord);
      searchWords(randomWord);
      setIsListening(false);
      setShowVoiceModal(false);
    }, 3000);
  };

  // Search function
  const searchWords = query => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const filteredResults = DUMMY_WORDS.filter(word =>
      word.toLowerCase().includes(query.toLowerCase()),
    );

    setResults(filteredResults);
  };

  // Handle text input search
  const handleTextSearch = text => {
    setSearchQuery(text);
    searchWords(text);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setResults([]);
  };

  // Cancel voice recognition
  const cancelVoiceRecognition = () => {
    setShowVoiceModal(false);
    setIsListening(false);
  };

  // Render result item
  const renderResultItem = ({item}) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => {
        setSearchQuery(item);
        searchWords(item);
      }}>
      <Icon name="search" size={20} color="#667eea" style={styles.resultIcon} />
      <Text style={styles.resultText}>{item}</Text>
      <Text style={styles.resultCategory}>{getCategoryForWord(item)}</Text>
    </TouchableOpacity>
  );

  // Get category for word
  const getCategoryForWord = word => {
    const categories = {
      fruits: ['apple', 'banana', 'orange', 'grape', 'strawberry', 'blueberry'],
      vehicles: ['car', 'truck', 'motorcycle', 'bicycle', 'bus', 'train'],
      objects: ['book', 'pen', 'paper', 'computer', 'phone', 'tablet'],
      animals: ['dog', 'cat', 'bird', 'fish', 'rabbit', 'hamster'],
      places: [
        'house',
        'apartment',
        'office',
        'school',
        'hospital',
        'restaurant',
      ],
      activities: [
        'music',
        'movie',
        'game',
        'sport',
        'art',
        'dance',
        'run',
        'walk',
        'jump',
        'swim',
        'sing',
      ],
      drinks: ['coffee', 'tea', 'water', 'juice', 'milk', 'soda'],
      food: ['pizza', 'burger', 'pasta', 'salad', 'sandwich', 'soup'],
      colors: ['red', 'blue', 'green', 'yellow', 'black', 'white'],
      emotions: ['happy', 'sad', 'angry', 'excited', 'calm', 'tired'],
      time: ['morning', 'afternoon', 'evening', 'night', 'today', 'tomorrow'],
    };

    for (const [category, words] of Object.entries(categories)) {
      if (words.includes(word.toLowerCase())) {
        return category;
      }
    }
    return 'general';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Voice Search</Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Icon
              name="search"
              size={24}
              color="#999"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search or speak..."
              value={searchQuery}
              onChangeText={handleTextSearch}
              placeholderTextColor="#999"
            />
            {searchQuery ? (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearSearch}>
                <Icon name="clear" size={20} color="#999" />
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity
              style={styles.micButton}
              onPress={simulateVoiceRecognition}>
              <Icon name="mic-none" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Results */}
        <View style={styles.resultsContainer}>
          {results.length > 0 ? (
            <>
              <Text style={styles.resultsTitle}>
                Results ({results.length} found)
              </Text>
              <FlatList
                data={results}
                renderItem={renderResultItem}
                removeClippedSubviews={false}
                keyExtractor={(item, index) => index.toString()}
                showsVerticalScrollIndicator={false}
                style={styles.resultsList}
              />
            </>
          ) : searchQuery ? (
            <View style={styles.noResults}>
              <Icon name="search-off" size={48} color="#ccc" />
              <Text style={styles.noResultsText}>No results found</Text>
              <Text style={styles.noResultsSubtext}>
                Try searching for: {DUMMY_WORDS.slice(0, 3).join(', ')}...
              </Text>
            </View>
          ) : (
            <View style={styles.placeholder}>
              <Icon
                name="mic"
                size={64}
                color="#667eea"
                style={styles.placeholderIcon}
              />
              <Text style={styles.placeholderText}>
                Tap the microphone to start voice search
              </Text>
              <Text style={styles.placeholderSubtext}>
                or type in the search box above
              </Text>
              <View style={styles.exampleWords}>
                <Text style={styles.exampleTitle}>Try saying:</Text>
                <Text style={styles.exampleText}>
                  {DUMMY_WORDS.slice(0, 8).join(' • ')}
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>

      {/* Voice Recognition Modal */}
      <Modal
        visible={showVoiceModal}
        transparent={true}
        animationType="fade"
        onRequestClose={cancelVoiceRecognition}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.micContainer}>
              <Icon
                name="mic"
                size={80}
                color="#667eea"
                style={[styles.micIcon, isListening && styles.micIconListening]}
              />
            </View>
            <Text style={styles.modalTitle}>Listening...</Text>
            <Text style={styles.modalSubtitle}>Say something</Text>

            <View style={styles.soundWaves}>
              <View style={[styles.soundWave, styles.wave1]} />
              <View style={[styles.soundWave, styles.wave2]} />
              <View style={[styles.soundWave, styles.wave3]} />
              <View style={[styles.soundWave, styles.wave4]} />
              <View style={[styles.soundWave, styles.wave5]} />
            </View>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={cancelVoiceRecognition}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 0,
  },
  clearButton: {
    padding: 5,
    marginRight: 5,
  },
  micButton: {
    backgroundColor: '#667eea',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  resultsContainer: {
    flex: 1,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  resultsList: {
    flex: 1,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  resultIcon: {
    marginRight: 12,
  },
  resultText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    fontWeight: '500',
  },
  resultCategory: {
    fontSize: 12,
    color: '#999',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    textTransform: 'capitalize',
  },
  noResults: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 18,
    color: '#999',
    marginTop: 15,
    fontWeight: '500',
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
    textAlign: 'center',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  placeholderIcon: {
    opacity: 0.3,
  },
  placeholderText: {
    fontSize: 18,
    color: '#999',
    marginTop: 20,
    fontWeight: '500',
    textAlign: 'center',
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
    textAlign: 'center',
  },
  exampleWords: {
    marginTop: 30,
    alignItems: 'center',
  },
  exampleTitle: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '600',
    marginBottom: 8,
  },
  exampleText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    width: '80%',
  },
  micContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f0f8ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  micIcon: {
    opacity: 0.8,
  },
  micIconListening: {
    opacity: 1,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  soundWaves: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    height: 30,
  },
  soundWave: {
    width: 4,
    backgroundColor: '#667eea',
    marginHorizontal: 2,
    borderRadius: 2,
  },
  wave1: {
    height: 10,
    animationDelay: '0s',
  },
  wave2: {
    height: 20,
    animationDelay: '0.1s',
  },
  wave3: {
    height: 30,
    animationDelay: '0.2s',
  },
  wave4: {
    height: 20,
    animationDelay: '0.3s',
  },
  wave5: {
    height: 10,
    animationDelay: '0.4s',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default SimpleVoiceSearchScreen;
