import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import TypeBadge from "./TypeBadge";

interface Props {
  pokemon: any;
}

// Type colors for gradient backgrounds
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

const PokemonCard: React.FC<Props> = ({ pokemon }) => {
  const primaryType = pokemon.types[0].type.name;
  const typeColor = typeColors[primaryType] || "#A8A878";

  return (
    <View style={styles.card}>
      {/* Header with ID and gradient background */}
      <View style={[styles.header, { backgroundColor: typeColor + "20" }]}>
        <Text style={styles.id}>#{String(pokemon.id).padStart(3, "0")}</Text>
      </View>

      {/* Pokemon Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: pokemon.sprites.other["official-artwork"].front_default,
          }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Pokemon Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={1}>
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </Text>

        {/* Type Badges */}
        <View style={styles.types}>
          {pokemon.types.map((t: any) => (
            <TypeBadge key={t.type.name} type={t.type.name} />
          ))}
        </View>
      </View>
    </View>
  );
};

export default PokemonCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
  },
  header: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: "flex-end",
  },
  id: {
    fontSize: 12,
    fontWeight: "700",
    color: "#666",
    letterSpacing: 0.5,
  },
  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    minHeight: 120,
  },
  image: {
    width: 100,
    height: 100,
  },
  infoContainer: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 6,
    textAlign: "center",
  },
  types: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
});
