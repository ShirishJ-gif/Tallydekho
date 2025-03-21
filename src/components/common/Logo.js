import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

const Logo = ({ }) => {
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
        marginTop: 100,
        paddingTop: 20,
        flexDirection: "row",
        alignItems: "center", // Ensures vertical alignment
        marginBottom: 40,
    },
    logo: {
        width: 30,
        height: 30,
        resizeMode: "contain",
    },
    tallyDekhoText: {
        marginLeft: 15,
        fontSize: 24,
        fontWeight: "500",
        color: "#07624c",
    },
});

export default Logo;