import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import StatsBar from "../components/StatsBar";
import TypeBadge from "../components/TypeBadge";

export default function CompareScreen({ route }: any) {
  const [firstPokemon, setFirstPokemon] = useState<any>(null);
  const [secondPokemon, setSecondPokemon] = useState<any>(null);

  // For now, user can pick by pressing buttons (extendable)
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Compare Pokémon</Text>
      <View style={styles.row}>
        <View style={styles.card}>
          {firstPokemon ? (
            <>
              <Text style={styles.name}>{firstPokemon.name}</Text>
              <StatsBar stats={firstPokemon.stats} />
              <View style={styles.types}>
                {firstPokemon.types.map((t: any) => (
                  <TypeBadge key={t.type.name} type={t.type.name} />
                ))}
              </View>
            </>
          ) : (
            <Text>Select First Pokémon</Text>
          )}
        </View>

        <View style={styles.card}>
          {secondPokemon ? (
            <>
              <Text style={styles.name}>{secondPokemon.name}</Text>
              <StatsBar stats={secondPokemon.stats} />
              <View style={styles.types}>
                {secondPokemon.types.map((t: any) => (
                  <TypeBadge key={t.type.name} type={t.type.name} />
                ))}
              </View>
            </>
          ) : (
            <Text>Select Second Pokémon</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8f8f8" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 4,
    borderRadius: 12,
    padding: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 4,
  },
  types: { flexDirection: "row", justifyContent: "center", marginVertical: 4 },
});
