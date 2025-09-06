import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../utils/Colors';

const MainContent = ({
  activeTab,
  setActiveTab,
  recentData,
  topData,
  renderTransactionItem,
  renderTopItem,
  tab1Name,
  tab2Name,
  tab2Value,
  onViewAllRecent,
  onViewAllTop,
}) => {
  return (
    <View style={[styles.mainContentSection]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContentContainer]}
        style={styles.scrollContainer}
        bounces={false}
        alwaysBounceVertical={false}>
        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'recent' && styles.activeTab]}
            onPress={() => setActiveTab('recent')}>
            <Text
              style={[
                styles.tabText,
                activeTab === 'recent' && styles.activeTabText,
              ]}>
              {tab1Name}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === tab2Value && styles.activeTab]}
            onPress={() => setActiveTab(tab2Value)}>
            <Text
              style={[
                styles.tabText,
                activeTab === tab2Value && styles.activeTabText,
              ]}>
              {tab2Name}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content based on active tab */}
        {activeTab === 'recent' ? (
          <>
            <View style={[styles.transactionsList]}>
              {recentData.map((item, index) => (
                <View key={item.id || index}>
                  {renderTransactionItem(item)}
                </View>
              ))}
            </View>

            {/* View All Recent Button */}
            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={onViewAllRecent}>
              <Text style={styles.viewAllText}>View All</Text>
              <Feather name="chevron-right" size={20} color="#6B7280" />
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={[styles.topList]}>
              {topData.map((item, index) => (
                <View key={item.id || index}>{renderTopItem(item)}</View>
              ))}
            </View>

            {/* View All Top Button */}
            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={onViewAllTop}>
              <Text style={styles.viewAllText}>View All</Text>
              <Feather name="chevron-right" size={20} color="#6B7280" />
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContentSection: {
    backgroundColor: '#fff',
    marginHorizontal: 8,
    borderRadius: 20,
    paddingTop: 12,
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  scrollContainer: {
    // No flex properties - let it size naturally
  },
  scrollContentContainer: {
    paddingBottom: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 4,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#fff',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#111827',
  },
  transactionsList: {
    marginBottom: 6,
  },
  topList: {
    gap: 12,
    marginBottom: 10,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    alignSelf: 'center',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
});

export default MainContent;
