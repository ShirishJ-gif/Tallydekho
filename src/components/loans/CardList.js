import React from 'react';
import {View, Text, FlatList, Image, StyleSheet , TouchableOpacity} from 'react-native';
import Colors from '../../utils/Colors';
import {useNavigation} from '@react-navigation/native';


const data = [
  {
    id: '1',
    name: 'R7 Tatsumaki',
    maskedCard: '**** **** **** 0890',
    user: 'Rivaldi Fatah',
    date: '08/28',
    balance: '₹5,432.10',
    lastUpdated: '08/28',
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    color: '#00A86B',
  },
  {
    id: '2',
    name: 'L9 Samurai',
    maskedCard: '**** **** **** 4587',
    user: 'Aarav Patel',
    date: '09/15',
    balance: '₹7,890.00',
    lastUpdated: '09/15',
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
    color: '#6A5ACD',
  },
  {
    id: '3',
    name: 'X1 Ninja',
    maskedCard: '**** **** **** 1234',
    user: 'Elena Gomez',
    date: '10/05',
    balance: '₹9,120.75',
    lastUpdated: '10/05',
    image: 'https://randomuser.me/api/portraits/women/3.jpg',
    color: '#DC143C',
  },
];

const Card = ({item}) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate('bankStatements', {card: item})}>
      <View style={[styles.card, {backgroundColor: item.color}]}>
        <View style={styles.header}>
          <Image source={{uri: item.image}} style={styles.profileImage} />
          <View style={styles.textContainer}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.cardNumber}>{item.maskedCard}</Text>
          </View>
        </View>
        <Text style={styles.user}>
          {item.user} • {item.date}
        </Text>
        <Text style={styles.balance}>{item.balance}</Text>
        <Text style={styles.updatedText}>
          Last updated at {item.lastUpdated}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const CardList = () => {
  return (
    <FlatList
      data={data}
      removeClippedSubviews={false}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.list}
      renderItem={({item}) => <Card item={item} />}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 10,
  },
  card: {
    marginTop: 10,
    width: 242,
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    shadowColor: Colors.black,
    // shadowOpacity: 0.1,
    // shadowRadius: 10,
    // elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
  },
  cardNumber: {
    fontSize: 14,
    color: '#eee',
  },
  user: {
    fontSize: 14,
    color: Colors.white,
    marginTop: 5,
  },
  balance: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.white,
    marginTop: 10,
  },
  updatedText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 5,
  },
});

export default CardList;
