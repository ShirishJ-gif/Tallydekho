import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Header from '../components/common/Header';
import LedgerBody from '../components/ledger/LedgerBody';
import LedgerCreationModal from '../components/ledger/LedgerCreationModal';
import LedgerFilterModal from '../components/ledger/LedgerFilterModal';

const Ledger = ({navigation}) => {
  const [showCreation, setShowCreation] = React.useState(false);
  const [showFilter, setShowFilter] = React.useState(false);

  return (
    <>
      <Header
        title="Ledgers"
        rightIconType="Ionicons"
        rightIcon={'add'}
        rightIcon2Type="Ionicons"
        rightIcon2={'filter'}
        onRightPress={() => setShowCreation(true)}
        onRightPress2={() => setShowFilter(true)}
      />
      <View style={styles.container}>
        <LedgerBody />
      </View>
      <LedgerCreationModal
        visible={showCreation}
        onClose={() => setShowCreation(false)}
      />
      <LedgerFilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    marginTop: 10,
    paddingHorizontal: 8,
    marginBottom: 6,
  },
});

export default Ledger;
