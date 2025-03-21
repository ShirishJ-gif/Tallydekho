import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

const BalanceIndicator = ({ progress, amount, updatedTime }) => {
    return (
        <View style={styles.balanceContainer}>
            {/* Circular Progress Bar */}
            <AnimatedCircularProgress
                size={180}
                width={8}
                fill={progress} // Dynamic progress value (0 to 100)
                tintColor="#4CAF50"
                backgroundColor="#E0E0E0"
                rotation={0}
            />

            {/* Text inside the Circular Progress */}
            <View style={styles.innerTextContainer}>
                <Text style={styles.balanceLabel}>Net Realizable Balance</Text>
                <Text style={styles.balanceAmount}>₹{amount}</Text>
                <Text style={styles.updatedText}>Updated {updatedTime} ago</Text>
            </View>

            {/* Income and Outcome Indicator */}
            <View style={styles.legendContainer}>
                
                <View style={styles.legendItem}>
                    <View style={[styles.legendLine, { backgroundColor: "#E0E0E0" }]} />
                    <Text style={styles.legendText}>Outcome</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendLine, { backgroundColor: "#4CAF50" }]} />
                    <Text style={styles.legendText}>Income</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    balanceContainer: {
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    innerTextContainer: {
        position: "absolute",
        alignItems: "center",
        justifyContent: "center",
        top: "38%", // Adjusted to shift content slightly upward within the circle
    },
    balanceLabel: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#555",
        marginBottom: 2, // Slightly reducing the gap to the amount
    },
    balanceAmount: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#333",
    },
    updatedText: {
        fontSize: 10,
        color: "gray",
        marginTop: 2, // Reduced spacing to keep it compact
    },
    legendContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 20,
        width: 200,
    },
    legendItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    legendLine: {
        width: 20,
        height: 5,
        borderRadius: 5,
        marginRight: 5,
    },
    legendText: {
        fontSize: 12,
        color: "#333",
    },
});

export default BalanceIndicator;
