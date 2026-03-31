import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  type: string;
}

// Complete type colors for all 18 Pokémon types
const typeColors: Record<string, string> = {
  normal: "#A8A878",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  grass: "#78C850",
  ice: "#98D8D8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#E0C068",
  flying: "#A890F0",
  psychic: "#F85888",
  bug: "#A8B820",
  rock: "#B8A038",
  ghost: "#705898",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  fairy: "#EE99AC",
};

const TypeBadge: React.FC<Props> = ({ type }) => {
  const bgColor = typeColors[type] || "#A8A878";

  // Determine if text should be white or black based on background brightness
  const isLightBackground = ["electric", "ice", "fairy", "steel"].includes(
    type,
  );
  const textColor = isLightBackground ? "#333" : "#fff";

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }]}>
      <Text style={[styles.text, { color: textColor }]}>
        {type.toUpperCase()}
      </Text>
    </View>
  );
};

export default TypeBadge;

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginHorizontal: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  text: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
