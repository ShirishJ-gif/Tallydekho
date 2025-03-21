import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

const Logolight = ({ }) => {
    return (
        <View style={styles.logoRow}>
            <Image
                source={require("../../assets/logo.png")}
                style={styles.logo}
            />
            <Text style={styles.tallyDekhoText}>Tallydekho</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    logoRow: {
        marginTop: 80,
        paddingTop: 20,
        flexDirection: "row",
        marginBottom: 20,
    },
    logo: {
        width: 32,
        height: 32,
        resizeMode: "contain",
    },
    tallyDekhoText: {
        marginLeft: 15,
        fontSize: 24,
        fontWeight: "500",
        color: "#fff",
    },
});

export default Logolight;