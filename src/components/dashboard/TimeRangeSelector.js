import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TimeRangeSelector = ({ onRangeChange }) => {
    const [selectedRange, setSelectedRange] = useState('7D');

    const ranges = ['7D', '1M', '3M', '6M'];

    const handleSelect = (range) => {
        setSelectedRange(range);
        onRangeChange(range);
    };

    return (
        <View style={styles.container}>
            {ranges.map((range) => (
                <TouchableOpacity
                    key={range}
                    onPress={() => handleSelect(range)}
                    style={[
                        styles.button,
                        selectedRange === range ? styles.selectedButton : styles.unselectedButton,
                    ]}
                >
                    <Text style={[styles.text, selectedRange === range ? styles.selectedText : styles.unselectedText]}>
                        {range}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 10,
        backgroundColor: '#F5F5F5', // Assume container background
        padding: 0,
        borderRadius: 8,
    },
    button: {
        paddingVertical: 8,
        paddingHorizontal: 30,
        borderRadius: 6,
    },
    selectedButton: {
        backgroundColor: '#FFFFFF', // Only highlight selected button
        borderColor: '#000000', // Subtle black outline for selection
    },
    unselectedButton: {
        backgroundColor: 'transparent',
    },
    text: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    selectedText: {
        color: '#000000', // Black text for selected button
    },
    unselectedText: {
        color: '#000000', // Black text for unselected buttons
    },
});

export default TimeRangeSelector;
