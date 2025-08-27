import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const {width} = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_SPACING = 18;

const SwipeableCards = ({
  cards,
  onCardPress,
  showPercentage = true,
  removeHorizontalPadding = false,
}) => {
  const navigation = useNavigation();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef(null);

  // Use provided cards or fallback to default cards
  const displayCards = cards || [
    {
      id: 1,
      title: 'Receivables',
      value: '₹10,00,000',
      icon: 'credit-card',
      iconColor: '#8B5CF6',
      screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹10,00,000',
      change: '+15%',
    },
    {
      id: 2,
      title: 'Payments',
      value: '₹25,50,000',
      icon: 'home',
      iconColor: '#10B981',
      screen: 'CashDetailScreen',
      label: 'Payments',
      amount: '₹25,50,000',
      change: '+8%',
    },
    {
      id: 3,
      title: 'Receipts',
      value: '₹18,75,000',
      icon: 'trending-up',
      iconColor: '#F59E0B',
      screen: 'CashDetailScreen',
      label: 'Receipts',
      amount: '₹18,75,000',
      change: '+12%',
    },
    {
      id: 4,
      title: 'Payables',
      value: '₹12,30,000',
      icon: 'trending-down',
      iconColor: '#EF4444',
      screen: 'CashDetailScreen',
      label: 'Payables',
      amount: '₹12,30,000',
      change: '-5%',
    },
    {
      id: 5,
      title: 'Bank Balances',
      value: '₹45,20,000',
      icon: 'package',
      iconColor: '#06B6D4',
      screen: 'CashDetailScreen',
      label: 'Bank Balances',
      amount: '₹45,20,000',
      change: '+22%',
    },
    {
      id: 6,
      title: 'Cash in Hand',
      value: '₹85,00,000',
      icon: 'sunset',
      iconColor: '#8B5CF6',
      screen: 'CashDetailScreen',
      label: 'Cash in Hand',
      amount: '₹85,00,000',
      change: '+18%',
    },
    {
      id: 7,
      title: 'Loans/ODs',
      value: '₹2,15,00,000',
      icon: 'dollar-sign',
      iconColor: '#10B981',
      screen: 'CashDetailScreen',
      label: 'Loans/ODs',
      amount: '₹2,15,00,000',
      change: '+3%',
    },
  ];

  const handleCardPress = card => {
    console.log(`Navigating to ${card.screen} with label: ${card.label}`);

    if (onCardPress) {
      // Use custom onCardPress if provided
      onCardPress(card);
    } else if (card.screen === 'CashDetailScreen') {
      // Default navigation behavior
      navigation.navigate(card.screen, {
        label: card.label,
        amount: card.amount,
        change: card.change,
      });
    } else {
      // Fallback for other screens
      navigation.navigate(card.screen);
    }
  };

  const handleScroll = event => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / (CARD_WIDTH + CARD_SPACING));
    setActiveIndex(index);
  };

  const scrollToIndex = index => {
    const x = index * (CARD_WIDTH + CARD_SPACING);
    scrollViewRef.current?.scrollTo({x, animated: true});
  };

  return (
    <View style={styles.container}>
      {/* Cards Container */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {paddingHorizontal: removeHorizontalPadding ? 0 : 12},
        ]}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        snapToInterval={CARD_WIDTH + CARD_SPACING}
        decelerationRate="fast"
        snapToAlignment="center">
        {displayCards.map((card, index) => (
          <TouchableOpacity
            key={card.id}
            style={[styles.card, index === activeIndex && styles.activeCard]}
            onPress={() => handleCardPress(card)}
            activeOpacity={0.8}>
            {/* Card Icon */}
            <View
              style={[styles.iconContainer, {backgroundColor: card.iconColor}]}>
              <Feather name={card.icon} size={24} color={Colors.white} />
            </View>

            {/* Card Content */}
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <View style={styles.valueSection}>
                <Text style={styles.cardValue}>{card.value}</Text>
                {showPercentage && card.change && (
                  <View
                    style={[
                      styles.changeIndicator,
                      {
                        backgroundColor: card.change.startsWith('+')
                          ? '#10B981'
                          : '#EF4444',
                      },
                    ]}>
                    <Feather
                      name={
                        card.change.startsWith('+')
                          ? 'trending-up'
                          : 'trending-down'
                      }
                      size={10}
                      color={Colors.white}
                    />
                    <Text style={styles.changeText}>{card.change}</Text>
                  </View>
                )}
              </View>
            </View>

            {/* Arrow Indicator */}
            {/* <View style={styles.arrowContainer}>
              <Feather name="chevron-right" size={20} color="#9CA3AF" />
            </View> */}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Pagination Dots */}
      <View style={styles.paginationContainer}>
        {displayCards.map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.paginationDot,
              index === activeIndex && styles.activePaginationDot,
            ]}
            onPress={() => scrollToIndex(index)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 0,
  },
  scrollContent: {
    // Base styles for scrollContent
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 12,
    marginRight: CARD_SPACING,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  activeCard: {
    borderColor: Colors.border,
    borderWidth: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#494D58',
  },
  cardValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  valueSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 12,
    marginLeft: 8,
  },
  changeText: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.white,
    marginLeft: 2,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
    gap: 8,
    marginBottom: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
  },
  activePaginationDot: {
    backgroundColor: '#10B981',
    width: 8,
  },
});

export default SwipeableCards;
