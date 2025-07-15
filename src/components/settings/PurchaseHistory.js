import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';
import Header from '../common/Header';

const PurchaseHistory = ({navigation}) => {
  const [search, setSearch] = useState('');

  const historyData = [
    {id: '1', title: 'ITune+', date: 'Renew 10 January', amount: '₹200,000'},
    {id: '2', title: 'ICloud+', date: 'Renew 12 Febuary', amount: '₹500,000'},
    {id: '3', title: 'ITune+', date: 'Renew 22 March', amount: '₹100,000'},
    {
      id: '4',
      title: 'Spotify Premium',
      date: 'Renew 05 April',
      amount: '₹300,000',
    },
    {id: '5', title: 'Netflix', date: 'Renew 18 May', amount: '₹150,000'},
    {id: '6', title: 'Amazon Prime', date: 'Renew 25 June', amount: '₹80,000'},
    {
      id: '7',
      title: 'Disney+ Hotstar',
      date: 'Renew 30 July',
      amount: '₹120,000',
    },
    {
      id: '8',
      title: 'YouTube Premium',
      date: 'Renew 02 August',
      amount: '₹90,000',
    },
    {
      id: '9',
      title: 'Apple One',
      date: 'Renew 15 September',
      amount: '₹250,000',
    },
    {
      id: '10',
      title: 'Google Drive',
      date: 'Renew 10 October',
      amount: '₹60,000',
    },
    {id: '11', title: 'Dropbox', date: 'Renew 01 November', amount: '₹110,000'},
    {
      id: '12',
      title: 'Notion Plus',
      date: 'Renew 20 December',
      amount: '₹70,000',
    },
  ];
  const filteredData = historyData.filter(item => {
    const searchLower = search.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchLower) ||
      item.date.toLowerCase().includes(searchLower) ||
      item.amount.toLowerCase().includes(searchLower)
    );
  });

  return (
    <>
      <Header title="Purchase history" leftIcon="chevron-left" />
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon
          name="search"
          size={18}
          color="#6F7C97"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search history"
          placeholderTextColor={Colors.secondaryText}
          value={search}
          onChangeText={setSearch}
        />
        <Icon name="menu" size={20} color="#999" style={styles.micIcon} />
      </View>

      {/* Credit Consumption History Section */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.historyContainer}>
          <Text style={styles.sectionTitle}>Credit consumption history</Text>
          <FlatList
            data={filteredData}
            scrollEnabled={false}
            removeClippedSubviews={false}
            keyExtractor={item => item.id}
            renderItem={({item, index}) => (
              <View>
                <View style={styles.card}>
                  <View style={styles.cardLeft}>
                    <View style={styles.iconContainer}>
                      <Icon name="file-text" size={20} color="#6F7C97" />
                    </View>
                    <View style={styles.cardTextContainer}>
                      <Text style={styles.cardTitle}>{item.title}</Text>
                      <Text style={styles.cardSubtitle}>
                        {item.date} • {item.amount}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity>
                    <Icon name="file" size={20} color="#6F7C97" />
                  </TouchableOpacity>
                </View>
                {index < filteredData.length - 1 && (
                  <View style={styles.divider} />
                )}
              </View>
            )}
          />
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  // wrapperContainer: {
  //   backgroundColor: Colors.backgroundColorPrimary,
  // },
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 12,
    margin: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  historyContainer: {
    backgroundColor: Colors.white,
    marginHorizontal: 12,
    marginBottom: 12,
    padding: 12,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
    marginBottom: 10,
    marginLeft: 5,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 5,
    borderRadius: 8,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F4F5FA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EFF6',
  },
  cardTextContainer: {
    marginLeft: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6F7C97',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 8,
  },
});

export default PurchaseHistory;
