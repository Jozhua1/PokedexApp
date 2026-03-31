import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import StatsBar from "../components/StatsBar";
import TypeBadge from "../components/TypeBadge";
import {
  fetchEvolutionChain,
  fetchPokemonDetail,
  fetchPokemonSpecies,
} from "../pokeapi";

const screenWidth = Dimensions.get("window").width;

// Type colors for background gradient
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

export default function PokemonDetailScreen({ route }: any) {
  const { pokemon } = route.params;
  const [species, setSpecies] = useState<any>(null);
  const [funFact, setFunFact] = useState<string>("");
  const [evolutionChain, setEvolutionChain] = useState<any[]>([]);

  const primaryType = pokemon.types[0].type.name;
  const typeColor = typeColors[primaryType] || "#A8A878";

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchPokemonSpecies(pokemon.id);
        setSpecies(data);

        // Pokédex entry (cleaned)
        const flavorEntry = data.flavor_text_entries.find(
          (f: any) => f.language.name === "en",
        );
        const flavorText =
          flavorEntry?.flavor_text.replace(/\n|\f/g, " ") || "";
        setFunFact(flavorText);

        // Evolution chain
        const evoData = await fetchEvolutionChain(data.evolution_chain.url);
        const evoList: any[] = [];
        let evo = evoData.chain;

        // Recursive function to get all evolution stages
        const traverseEvo = async (node: any) => {
          const detail = await fetchPokemonDetail(node.species.name);
          evoList.push({
            name: node.species.name,
            sprite: detail.sprites.front_default,
            id: detail.id,
          });
          if (node.evolves_to.length > 0) {
            for (const nextEvo of node.evolves_to) {
              await traverseEvo(nextEvo);
            }
          }
        };
        await traverseEvo(evo);
        setEvolutionChain(evoList);
      } catch (error) {
        console.log(error);
      }
    };
    loadData();
  }, [pokemon.id]);

  if (!species)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={typeColor} />
      </View>
    );

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section with Pokemon Image */}
      <View style={[styles.heroSection, { backgroundColor: typeColor + "30" }]}>
        <View style={styles.heroHeader}>
          <Text style={styles.heroId}>
            #{String(pokemon.id).padStart(3, "0")}
          </Text>
        </View>
        <Image
          source={{
            uri: pokemon.sprites.other["official-artwork"].front_default,
          }}
          style={styles.heroImage}
          resizeMode="contain"
        />
      </View>

      {/* Pokemon Info Card */}
      <View style={styles.infoCard}>
        {/* Name */}
        <Text style={styles.name}>
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </Text>

        {/* Types */}
        <View style={styles.typesContainer}>
          {pokemon.types.map((t: any) => (
            <TypeBadge key={t.type.name} type={t.type.name} />
          ))}
        </View>

        {/* Physical Info */}
        <View style={styles.physicalInfo}>
          <View style={styles.physicalItem}>
            <Text style={styles.physicalLabel}>Height</Text>
            <Text style={styles.physicalValue}>
              {(pokemon.height / 10).toFixed(1)} m
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.physicalItem}>
            <Text style={styles.physicalLabel}>Weight</Text>
            <Text style={styles.physicalValue}>
              {(pokemon.weight / 10).toFixed(1)} kg
            </Text>
          </View>
        </View>
      </View>

      {/* Pokédex Entry */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIcon, { backgroundColor: typeColor }]} />
          <Text style={styles.sectionTitle}>About</Text>
        </View>
        <View style={styles.sectionContent}>
          <Text style={styles.description}>{funFact}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIcon, { backgroundColor: typeColor }]} />
          <Text style={styles.sectionTitle}>Base Stats</Text>
        </View>
        <View style={styles.sectionContent}>
          <StatsBar stats={pokemon.stats} primaryColor={typeColor} />
        </View>
      </View>

      {/* Abilities */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIcon, { backgroundColor: typeColor }]} />
          <Text style={styles.sectionTitle}>Abilities</Text>
        </View>
        <View style={styles.sectionContent}>
          <View style={styles.abilitiesGrid}>
            {pokemon.abilities.map((a: any, index: number) => (
              <View
                key={a.ability.name}
                style={[
                  styles.abilityChip,
                  { backgroundColor: typeColor + "20" },
                ]}
              >
                <Text style={styles.abilityText}>
                  {a.ability.name.replace("-", " ")}
                </Text>
                {a.is_hidden && (
                  <View style={styles.hiddenBadge}>
                    <Text style={styles.hiddenText}>Hidden</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Evolution Chain */}
      {evolutionChain.length > 1 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View
              style={[styles.sectionIcon, { backgroundColor: typeColor }]}
            />
            <Text style={styles.sectionTitle}>Evolution Chain</Text>
          </View>
          <View style={styles.sectionContent}>
            <FlatList
              data={evolutionChain}
              keyExtractor={(item) => item.name}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.evolutionList}
              ItemSeparatorComponent={() => (
                <View style={styles.evolutionArrow}>
                  <Text style={styles.arrowText}>→</Text>
                </View>
              )}
              renderItem={({ item }) => (
                <View style={styles.evolutionCard}>
                  <Image
                    source={{ uri: item.sprite }}
                    style={styles.evolutionImage}
                  />
                  <Text style={styles.evolutionName}>
                    {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                  </Text>
                  <Text style={styles.evolutionId}>
                    #{String(item.id).padStart(3, "0")}
                  </Text>
                </View>
              )}
            />
          </View>
        </View>
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  heroSection: {
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: "center",
  },
  heroHeader: {
    width: "100%",
    paddingHorizontal: 20,
    alignItems: "flex-end",
  },
  heroId: {
    fontSize: 20,
    fontWeight: "800",
    color: "#fff",
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  heroImage: {
    width: screenWidth * 0.6,
    height: screenWidth * 0.6,
    marginTop: 10,
  },
  infoCard: {
    backgroundColor: "#fff",
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  name: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1a1a1a",
    textAlign: "center",
    marginBottom: 12,
  },
  typesContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
    gap: 8,
  },
  physicalInfo: {
    flexDirection: "row",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
  },
  physicalItem: {
    flex: 1,
    alignItems: "center",
  },
  divider: {
    width: 1,
    backgroundColor: "#e0e0e0",
    marginHorizontal: 16,
  },
  physicalLabel: {
    fontSize: 13,
    color: "#666",
    fontWeight: "600",
    marginBottom: 4,
  },
  physicalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  section: {
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionIcon: {
    width: 4,
    height: 20,
    borderRadius: 2,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  sectionContent: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginHorizontal: 12,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#333",
  },
  abilitiesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  abilityChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
  },
  abilityText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    textTransform: "capitalize",
  },
  hiddenBadge: {
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  hiddenText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#666",
  },
  evolutionList: {
    paddingVertical: 8,
  },
  evolutionCard: {
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    padding: 12,
    borderRadius: 12,
    minWidth: 100,
  },
  evolutionImage: {
    width: 80,
    height: 80,
  },
  evolutionName: {
    marginTop: 8,
    fontWeight: "700",
    fontSize: 13,
    color: "#1a1a1a",
    textAlign: "center",
  },
  evolutionId: {
    marginTop: 2,
    fontSize: 11,
    color: "#666",
    fontWeight: "600",
  },
  evolutionArrow: {
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  arrowText: {
    fontSize: 24,
    color: "#999",
    fontWeight: "300",
  },
});
