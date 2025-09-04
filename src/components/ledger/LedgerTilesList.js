import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Colors from '../../utils/Colors';

const tilesData = [
  {
    month: 'May 2025',
    tiles: [
      {
        type: 'Sales',
        voucher: 'VN-20250714-0010',
        amountType: 'Dr',
        amount: '54000.00',
        bal: '21000.00',
        date: 'Jul 14, 2025',
      },
      {
        type: 'Sales',
        voucher: 'VN-20250719-0012',
        amountType: 'Cr',
        amount: '54000.00',
        bal: '21000.00',
        date: 'Jul 14, 2025',
      },
      {
        type: 'Sales',
        voucher: 'VN-20255714-0012',
        amountType: 'Cr',
        amount: '54000.00',
        bal: '21000.00',
        date: 'Jul 14, 2025',
      },
    ],
  },
  {
    month: 'June 2025',
    tiles: [
      {
        type: 'Sales',
        voucher: 'VN-20240714-0012',
        amountType: 'Cr',
        amount: '54000.00',
        bal: '21000.00',
        date: 'Jul 14, 2025',
      },
      {
        type: 'Sales',
        voucher: 'VN-10250714-0012',
        amountType: 'Dr',
        amount: '54000.00',
        bal: '21000.00',
        date: 'Jul 14, 2025',
      },
    ],
  },
  {
    month: 'July 2025',
    tiles: [
      {
        type: 'Sales',
        voucher: 'VN-28250714-0012',
        amountType: 'Dr',
        amount: '54000.00',
        bal: '21000.00',
        date: 'Jul 14, 2025',
      },
      {
        type: 'Sales',
        voucher: 'VN-20250714-0015',
        amountType: 'Cr',
        amount: '54000.00',
        bal: '21000.00',
        date: 'Jul 14, 2025',
      },
    ],
  },
];

const LedgerTilesList = () => {
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [openMonths, setOpenMonths] = useState(['May 2025', 'June 2025', 'July 2025']);

  const handleToggleMonth = month => {
    setOpenMonths(prev =>
      prev.includes(month) ? prev.filter(m => m !== month) : [...prev, month],
    );
  };

  const filteredData = tilesData
    .map(monthData => ({
      ...monthData,
      tiles: monthData.tiles.filter(tile => {
        let matchesType = true;
        if (selectedType === 'Cr') matchesType = tile.amountType === 'Cr';
        else if (selectedType === 'Dr') matchesType = tile.amountType === 'Dr';
        // 'All' shows all
        const matchesSearch =
          tile.type.toLowerCase().includes(search.toLowerCase()) ||
          tile.voucher.toLowerCase().includes(search.toLowerCase());
        return matchesType && matchesSearch;
      }),
    }))
    .filter(monthData => monthData.tiles.length > 0);

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <MaterialIcons
          name="search"
          size={20}
          color="#8F939E"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Vouchers"
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#8F939E"
        />
        {search.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearch('')}
            style={styles.clearIcon}>
            <MaterialIcons name="close" size={20} color="#8F939E" />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.toggleRow}>
        {[
          {label: 'All', value: 'All'},
          {label: 'Credit', value: 'Cr'},
          {label: 'Debit', value: 'Dr'},
        ].map(({label, value}) => (
          <TouchableOpacity
            key={label}
            style={[
              styles.toggleButton,
              selectedType === value && styles.toggleButtonActive,
            ]}
            onPress={() => setSelectedType(value)}>
            <Text
              style={[
                styles.toggleButtonText,
                selectedType === value && styles.toggleButtonTextActive,
              ]}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {filteredData.length === 0 && (
        <View style={styles.noVouchersContainer}>
          <Text style={styles.noVouchersText}>No vouchers found</Text>
        </View>
      )}
      {filteredData.map(monthData => {
        const isMonthOpen = openMonths.includes(monthData.month);
        return (
          <View key={monthData.month} style={styles.monthSection}>
            <TouchableOpacity
              style={[
                styles.monthHeader,
                isMonthOpen &&
                  monthData.tiles.length > 0 &&
                  styles.monthHeaderOpen,
              ]}
              onPress={() => handleToggleMonth(monthData.month)}>
              <Text style={styles.monthHeaderText}>{monthData.month}</Text>
              <MaterialIcons
                name={isMonthOpen ? 'expand-less' : 'expand-more'}
                size={22}
                color="#8F939E"
              />
            </TouchableOpacity>
            {isMonthOpen && monthData.tiles.length > 0 && (
              <View style={styles.tilesContainer}>
                {monthData.tiles.map((tile, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.tileRow,
                      idx !== monthData.tiles.length - 1 &&
                        styles.tileRowBorder,
                    ]}>
                    <View style={styles.tileInfo}>
                      <Text style={styles.tileType}>
                        {tile.type}
                        {'   '}
                        <Text style={styles.tileVoucher}>{tile.voucher}</Text>
                      </Text>
                      <View style={styles.amountBalRow}>
                        <Text style={styles.tileAmount}>
                          {tile.amountType} {tile.amount}
                        </Text>
                        <Text style={styles.tileBal}>Bal {tile.bal}</Text>
                      </View>
                    </View>
                    <Text style={styles.tileDate}>{tile.date}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );
      })}
      <TouchableOpacity style={styles.shareButton}>
        <Text style={styles.shareButtonText}>Share PDF/XLSX</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#222',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  toggleButton: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: 'transparent',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  toggleButtonActive: {
    backgroundColor: '#fff', // Changed
    borderColor: Colors.border, // Changed
  },
  toggleButtonText: {
    color: '#222',
    fontWeight: 'bold',
  },
  toggleButtonTextActive: {
    color: '#222', // Changed
  },
  monthSection: {
    // This is now the main bordered container for each month
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden', // Ensures children conform to rounded corners
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  monthHeaderOpen: {
    // Style for the separator line when open
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  monthHeaderText: {
    flex: 1,
    fontWeight: '500',
    color: '#838F9A',
  },
  tilesContainer: {
    // New style for the area holding the tiles
    paddingHorizontal: 10, // Aligns tile content with header padding
    paddingBottom: 4, // Adds a little space at the bottom
  },
  tileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  tileRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tileInfo: {
    flex: 1,
  },
  tileType: {
    fontWeight: '500',
    color: '#111',
  },
  tileVoucher: {
    fontWeight: '500',
    color: '#111',
  },
  tileAmount: {
    color: '#838F9A',
    fontWeight: '400',
    fontSize: 13,
  },
  tileBal: {
    color: '#888',
    fontSize: 13,
  },
  tileDate: {
    color: '#888',
    fontSize: 13,
    marginRight: 8,
  },
  amountBalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 16,
  },
  shareButton: {
    backgroundColor: '#07624C',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  shareButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  clearIcon: {
    marginLeft: 4,
    padding: 4,
  },
  noVouchersContainer: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noVouchersText: {
    color: '#8F939E',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default LedgerTilesList;
