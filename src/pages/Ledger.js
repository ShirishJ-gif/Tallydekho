import React, {useState, useCallback} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import Header from '../components/common/Header';
import LedgerBody from '../components/ledger/LedgerBody';
import LedgerCreationModal from '../components/ledger/LedgerCreationModal';
import LedgerFilterModal from '../components/ledger/LedgerFilterModal';
import Colors from '../utils/Colors';


const Ledger = ({navigation, route}) => {
  const [showCreation, setShowCreation] = React.useState(false);
  const [showFilter, setShowFilter] = React.useState(false);
  const [filterData, setFilterData] = React.useState(null);
  const [resetKey, setResetKey] = React.useState(0);
  const initialFilterType = route?.params?.filterType || null;

  // Reset filters when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      setFilterData(null);
      setResetKey(prev => prev + 1);
    }, []),
  );

  return (
    <>
      <Header
        title="Ledgers"
        rightIconType="Ionicons"
        rightIcon={'add'}
        rightIcon2Type="Ionicons"
        rightIcon2={'filter'}
        rightIcon2Size={18}
        onRightPress={() => setShowCreation(true)}
        onRightPress2={() => setShowFilter(true)}
        showBackgroundContainer
      />
      <View style={styles.container}>
        <LedgerBody 
          key={resetKey}
          filterData={filterData} 
          filterType={initialFilterType} 
        />
      </View>

    
      <LedgerCreationModal
        visible={showCreation}
        onClose={() => setShowCreation(false)}
      />
      <LedgerFilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={setFilterData}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    paddingTop: 10,
    paddingHorizontal: 8,
    paddingBottom: 6,
  },
});

export default Ledger;
