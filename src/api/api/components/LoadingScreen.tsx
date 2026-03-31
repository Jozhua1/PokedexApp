import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function LoadingScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.pokeball}>⚪</Text>
        <Text style={styles.title}>Loading Pokédex...</Text>
        <ActivityIndicator
          size="large"
          color="#ef5350"
          style={styles.spinner}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
  },
  pokeball: {
    fontSize: 60,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    marginBottom: 20,
  },
  spinner: {
    marginTop: 8,
  },
});
