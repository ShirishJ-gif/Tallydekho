import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';

const LogisticsType = ({
  subHeading = 'Logistics type',
  LogisticsList = ['Packing', 'Delivery', 'Round Off', 'Tally '],
  onCustomerSelect,
  showAddNew = true,
  onAddNewCustomer,
}) => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedLogistics, setSelectedLogistics] = useState([]);

  const toggleDropdown = () => setDropdownVisible(!dropdownVisible);

  const handleSelect = name => {
    let updatedSelection = [];
    if (selectedLogistics.includes(name)) {
      updatedSelection = selectedLogistics.filter(item => item !== name);
    } else {
      updatedSelection = [...selectedLogistics, name];
    }
    setSelectedLogistics(updatedSelection);
    onCustomerSelect?.(updatedSelection); // Send array of selected items
  };

  const handleRemove = name => {
    const updated = selectedLogistics.filter(item => item !== name);
    setSelectedLogistics(updated);
    onCustomerSelect?.(updated);
  };

  const filteredLogistics = LogisticsList.filter(c =>
    c.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.subHeading}>{subHeading}</Text>
      <View style={styles.addLogisticsBox}>
        <View style={styles.logisticBoxContent}>
          {selectedLogistics.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={{flexDirection: 'row', gap: 6}}>
                {selectedLogistics.map((item, index) => (
                  <View key={index} style={styles.chip}>
                    <Text>{item}</Text>
                    <TouchableOpacity onPress={() => handleRemove(item)}>
                      <Ionicons
                        name="close"
                        size={14}
                        style={{marginLeft: 4}}
                      />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </ScrollView>
          ) : (
            <Text style={{color: '#666', flex: 1}}>Select Logistics</Text>
          )}

          <TouchableOpacity onPress={toggleDropdown}>
            <Ionicons
              name={dropdownVisible ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={Colors.IconColor}
              style={{marginLeft: 8}}
            />
          </TouchableOpacity>
        </View>
      </View>

      {dropdownVisible && (
        <View style={styles.dropdown}>
          <View style={styles.searchBox}>
            <Ionicons
              name="search"
              size={18}
              color="#8F939E"
              style={{marginRight: 6}}
            />
            <TextInput
              placeholder="Search for Logistics..."
              style={styles.input}
              value={search}
              onChangeText={setSearch}
              placeholderTextColor={Colors.secondaryText}
            />
          </View>

          <View style={styles.dropdownListSection}>
            {showAddNew && (
              <TouchableOpacity
                style={styles.addNew}
                onPress={onAddNewCustomer}>
                <Ionicons name="add" size={22} color={Colors.IconColor} />
                <Text style={styles.addNewText}> Add New Logistics</Text>
              </TouchableOpacity>
            )}

            <FlatList
              data={filteredLogistics}
              keyExtractor={item => item}
              removeClippedSubviews={false}
              scrollEnabled={false}
              renderItem={({item}) => (
                <View style={styles.customerItem}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flex: 1,
                    }}>
                    {/* Touchable left side (checkbox + text) */}
                    <TouchableOpacity
                      style={{flexDirection: 'row', alignItems: 'center'}}
                      onPress={() => handleSelect(item)}>
                      <Ionicons
                        name={
                          selectedLogistics.includes(item)
                            ? 'checkbox'
                            : 'square-outline'
                        }
                        size={20}
                        color={'#34C759'}
                        style={{marginRight: 8}}
                      />
                      <Text style={styles.customerText}>{item}</Text>
                    </TouchableOpacity>

                    {/* Non-touchable right side */}
                    <Text style={{color: '#4CAF50', fontSize: 12}}>
                      Available
                    </Text>
                  </View>
                </View>
              )}
            />
          </View>
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  subHeading: {
    fontWeight: '500',
    marginBottom: 6,
    color: Colors.secondaryText,
    fontSize: 12,
  },
  logisticBoxContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchBox: {
    borderRadius: 10,
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FB',
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 8,
    marginLeft: 4,
    marginRight: 4,
  },
  addLogisticsBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 12,
    width: '100%',
    backgroundColor: Colors.white,
    minHeight: 48,
  },
  chip: {
    flexDirection: 'row',
    backgroundColor: '#F0F2F9',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  dropdownListSection: {
    backgroundColor: Colors.white,
    padding: 8,
  },
  dropdown: {
    marginTop: 12,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 14,
    color: Colors.black,
  },
  addNew: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    borderRadius: 6,
  },
  addNewText: {
    marginLeft: 6,
    color: Colors.secondaryText,
  },
  customerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  customerText: {
    marginLeft: 8,
  },
});

export default LogisticsType;
