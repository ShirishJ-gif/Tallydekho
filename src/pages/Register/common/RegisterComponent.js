import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import Colors from '../../../utils/Colors';
import Feather from 'react-native-vector-icons/Feather';
import {SwipeRow} from 'react-native-swipe-list-view';

const RegisterComponent = ({
  title,
  data,
  searchQuery,
  setSearchQuery,
  selectedItems,
  onItemPress,
  onItemLongPress,
  onShareSelected,
  renderCard,
  filters,
  summaryCards,
  sectionTitle,
  shareButtonText = 'Share',
  shareButtonColor = '#10B981',
}) => {
  // Filter data based on search
  const filteredData = data.filter(item => {
    const searchLower = searchQuery.toLowerCase();
    return Object.values(item).some(
      value => value && value.toString().toLowerCase().includes(searchLower),
    );
  });

  return (
    <View style={styles.container}>
      {/* Top Section with Filters and Summary */}
      <View style={styles.topSection}>
        {/* Filters */}
        <View style={styles.filtersContainer}>
          {filters.map((filter, index) => (
            <TouchableOpacity key={index} style={styles.filterButton}>
              <Text style={styles.filterButtonText}>{filter}</Text>
              <Feather name="chevron-down" size={16} color="#6B7280" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Feather
              name="search"
              size={20}
              color="#6B7280"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryCardsContainer}>
          {summaryCards.map((card, index) => (
            <View key={index} style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>{card.label}</Text>
              <Text style={styles.summaryValue}>{card.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Section Title */}
      <View style={styles.sectionTitleContainer}>
        <Text style={styles.sectionTitle}>{sectionTitle}</Text>
      </View>

      {/* Data List */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {filteredData.map(renderCard)}
      </ScrollView>

      {/* Share Button */}
      {selectedItems.length > 0 && (
        <View style={styles.shareButtonContainer}>
          <TouchableOpacity
            style={[styles.shareButton, {backgroundColor: shareButtonColor}]}
            onPress={onShareSelected}>
            <Feather name="share-2" size={20} color="#fff" />
            <Text style={styles.shareButtonText}>{shareButtonText}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

// Common card renderer that can be customized
export const CommonCardRenderer = ({
  item,
  isSelected,
  onPress,
  onLongPress,
  statusConfig,
  iconConfig,
  renderHiddenRow,
  children,
}) => {
  return (
    <SwipeRow key={item.id} rightOpenValue={-100} disableRightSwipe>
      {/* Hidden row (swipe actions) */}
      {renderHiddenRow ? (
        renderHiddenRow(item)
      ) : (
        <View style={styles.rowBack}>
          <TouchableOpacity
            style={styles.editActionContainer}
            onPress={() =>
              console.log('Share PDF for:', item.reference || item.id)
            }>
            <View style={styles.editIconContainer}>
              <Feather name="share-2" size={20} color="#16C47F" />
            </View>
            <Text style={styles.editActionText}>Share PDF</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Visible row (card) */}
      <TouchableOpacity
        style={[styles.card, isSelected && styles.selectedCard]}
        onPress={() => onPress(item.id)}
        onLongPress={() => onLongPress(item.id)}
        activeOpacity={0.8}>
        {children}
      </TouchableOpacity>
    </SwipeRow>
  );
};

// Common status row component
export const StatusRow = ({status, reference, statusConfig}) => (
  <View style={styles.statusRow}>
    <View
      style={[
        styles.statusDot,
        {
          backgroundColor: statusConfig.getColor(status),
        },
      ]}
    />
    <Text style={[styles.statusText, {color: statusConfig.getColor(status)}]}>
      {status}
    </Text>
    <View style={styles.dotSeparator} />
    <Text style={styles.referenceText}>{reference}</Text>
  </View>
);

// Common icon container component
export const IconContainer = ({iconConfig, children}) => (
  <View
    style={[
      styles.iconContainer,
      {backgroundColor: iconConfig.backgroundColor},
    ]}>
    {children}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  topSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 8,
  },
  filtersContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 6,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F8FA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  searchContainer: {
    marginBottom: 10,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  summaryCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#494D58',
  },
  sectionTitleContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#494D58',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectedCard: {
    borderColor: '#10B981',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    marginRight: 8,
  },
  dotSeparator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#9CA3AF',
    marginHorizontal: 8,
  },
  referenceText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBack: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderRadius: 16,
  },
  editActionContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  editActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
  editIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButtonContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default RegisterComponent;
