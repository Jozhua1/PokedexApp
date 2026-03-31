import { FavoritesContext } from "@/src/context/FavoritesContext";
import React, { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function FavoritesScreen() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favorites</Text>
      <Text style={styles.text}>
        {favorites.length > 0
          ? `Saved Pokémon IDs: ${favorites.join(", ")}`
          : "No favorites selected yet."}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
  },
});
