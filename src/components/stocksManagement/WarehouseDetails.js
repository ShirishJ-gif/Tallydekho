import React, {useState , useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Colors from '../../utils/Colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import TransferStockModal from './TransferStockModal';

const WarehouseDetail = ({route}) => {
  const {warehouse} = route.params;
  const {
    name,
    location,
    category,
    stock,
    color,
    value = 12000,
    products = [],
  } = warehouse;
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    setFilteredProducts(filtered);
  }, [searchQuery, products]);

  return (
    <>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#8F939E" />
        </TouchableOpacity>
        <Text style={styles.title}>{name}</Text>
        <Ionicons name="document" size={24} color="#8F939E" />
      </View>

      <ScrollView style={styles.container}>
        <View
          style={{
            backgroundColor: Colors.white,
            paddingVertical: 12,
            paddingHorizontal: 10,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: Colors.border,
          }}>
          <View style={styles.infoRow}>
            {/* Category */}
            <View style={styles.infoBox}>
              <View style={{}}>
                <Icon
                  name="apps"
                  size={18}
                  color="#8F939E"
                  style={{marginRight: 4}}
                />
                <Text style={styles.label}>Category</Text>
              </View>

              <View style={[styles.badge, {backgroundColor: `${color}20`}]}>
                <View style={[styles.dot, {backgroundColor: color}]} />
                <Text style={[styles.badgeText, {color}]}>{category}</Text>
              </View>
            </View>

            {/* Location */}
            <View style={styles.infoBox}>
              <Icon
                name="map-marker"
                size={18}
                color="#8F939E"
                style={{marginRight: 4}}
              />
              <Text style={styles.label}>Location</Text>

              <Text style={styles.valueText}>{location}</Text>
            </View>

            {/* Stock Info */}
            <View style={styles.infoBox}>
              <Icon
                name="cube-outline"
                size={18}
                color="#8F939E"
                style={{marginRight: 4}}
              />

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Text
                  style={{color: '#16C47F', fontWeight: '400', fontSize: 12}}>
                  {stock}
                </Text>
                <Text style={{color: '#8F939E', fontSize: 12}}> in stocks</Text>
              </View>

              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <View>
                  <Text style={styles.value}>item(s) value</Text>
                  <Text style={[styles.amount, {marginTop: 2}]}>₹{value}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View
          style={{
            backgroundColor: '#FDFFFF',
            marginTop: 10,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: Colors.border,
          }}>
          <Text style={styles.productsHeader}>Products</Text>

          <View style={styles.searchBar}>
            <MaterialCommunityIcons name="magnify" size={20} color="#6F7C97" />
            <TextInput
              placeholder="Search for recent transactions..."
              placeholderTextColor={'#8F939E'}
              style={{flex: 1, marginLeft: 8, color: '#000'}}
              value={searchQuery}
              onChangeText={text => setSearchQuery(text)}
            />

            <MaterialCommunityIcons
              name="filter-variant"
              size={20}
              color="#6F7C97"
            />
          </View>
          <View
            style={{
              maxHeight: products.length > 4 ? 4 * 98 : 'auto', // Assuming 72px per product row
            }}>
            {/* <ScrollView
              scrollEnabled={products.length > 3}
              nestedScrollEnabled={true}
              showsVerticalScrollIndicator={false}>
              {filteredProducts.map((product, index) => (
                <View key={index} style={styles.productItem}>
                  <View
                    style={{
                      height: 30,
                      width: 30,
                      borderRadius: 16,
                      backgroundColor: '#8639EB',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <MaterialCommunityIcons
                      name="cube"
                      size={24}
                      color={index === 2 ? '#FFF1BE' : '#A78BFA'}
                    />
                  </View>
                  <View style={{flex: 1, marginLeft: 12}}>
                    <Text style={styles.productName} numberOfLines={1}>
                      {product.name}
                    </Text>
                    <Text style={styles.productDetails}>
                      Qty: {product.quantity} • Last move {product.lastMove}
                    </Text>
                  </View>
                  {index !== 2 ? (
                    <TouchableOpacity>
                      <Text style={styles.editBtn}>Edit</Text>
                    </TouchableOpacity>
                  ) : (
                    <Text style={{color: '#8F939E'}}>{stock} in stock</Text>
                  )}
                </View>
              ))}
            </ScrollView> */}
            <ScrollView
              scrollEnabled={products.length > 3}
              nestedScrollEnabled={true}
              showsVerticalScrollIndicator={false}>
              {filteredProducts.map((product, index) => (
                <View key={index} style={styles.productItem}>
                  <View
                    style={{
                      height: 30,
                      width: 30,
                      borderRadius: 16,
                      backgroundColor: '#8639EB',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <MaterialCommunityIcons
                      name="cube"
                      size={24}
                      color={index === 2 ? '#FFF1BE' : '#A78BFA'}
                    />
                  </View>
                  <View style={{flex: 1, marginLeft: 12}}>
                    <Text style={styles.productName} numberOfLines={2}>
                      {product.name}
                    </Text>
                    <Text style={styles.productDetails}>
                      Qty: {product.quantity} • Last move {product.lastMove}
                    </Text>
                  </View>
                  <Text style={{color: '#8F939E'}}>{stock} in stock</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={{borderTopWidth: 1, borderColor: Colors.border}}>
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.importBtn}>
                <MaterialCommunityIcons name="import" size={20} color="#555" />
                <Text style={styles.importText}>Import Product</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.transferBtn}
                onPress={() => setModalVisible(true)}>
                <MaterialCommunityIcons
                  name="swap-horizontal"
                  size={20}
                  color="#fff"
                />
                <Text style={styles.transferText}>Transfer Stock</Text>
              </TouchableOpacity>
            </View>
          </View>
          <TransferStockModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
          />
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  container: {padding: 10, backgroundColor: Colors.backgroundColorPrimary},
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
    color: '#494D58',
  },
  infoRow: {flexDirection: 'row', justifyContent: 'space-between'},
  infoBox: {
    width: '30%',
    padding: 10,
    backgroundColor: '#F7F9FC',
    borderRadius: 12,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  label: {fontSize: 12, color: '#8F939E', marginBottom: 6, fontWeight: '400'},
  valueText: {fontSize: 14, fontWeight: '400', color: '#494D58'},
  stock: {fontSize: 12, fontWeight: '400', color: '#8F939E'},
  value: {fontSize: 12, color: '#8F939E', marginTop: 6},
  amount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#494D58',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
    borderRadius: 6,
  },
  dot: {width: 6, height: 12, backgroundColor: '#000', marginRight: 6},
  badgeText: {fontSize: 12, fontWeight: '500'},
  productsHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#494D58',
    marginVertical: 8,
    marginLeft: 12,
  },
  searchBar: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#F7F9FC',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    margin:10
  },
  productItem: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 10,
    marginBottom: 12,
    borderColor: Colors.border,
    borderWidth: 1,
    marginLeft: 8,
    marginRight: 8,
  },
  productName: {fontSize: 14, fontWeight: '600'},
  productDetails: {fontSize: 12, color: '#999', marginTop: 4},
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  importBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDEDED',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  importText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
    color: '#333',
  },
  transferBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16C47F',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  transferText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
    color: '#fff',
  },
});

export default WarehouseDetail;
