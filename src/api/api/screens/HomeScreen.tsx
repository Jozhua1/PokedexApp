import React, { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LoadingScreen from "../components/LoadingScreen";
import PokemonCard from "../components/PokemonCard";
import SearchBar from "../components/SearchBar";
import { fetchPokemonDetail, fetchPokemonList } from "../pokeapi";

const numColumns = 2;
const screenWidth = Dimensions.get("window").width;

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

// Generation ranges
const generations = [
  { name: "Gen I", range: [1, 151] },
  { name: "Gen II", range: [152, 251] },
  { name: "Gen III", range: [252, 386] },
  { name: "Gen IV", range: [387, 493] },
  { name: "Gen V", range: [494, 649] },
  { name: "Gen VI", range: [650, 721] },
  { name: "Gen VII", range: [722, 809] },
  { name: "Gen VIII", range: [810, 905] },
];

export default function HomeScreen({ navigation }: any) {
  const [pokemonList, setPokemonList] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedGen, setSelectedGen] = useState<number | null>(null);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const loadPokemon = async () => {
      // Load first 151 Pokemon (Gen I) by default, can be expanded
      const list = await fetchPokemonList(151);
      const details = await Promise.all(
        list.map((p: any) => fetchPokemonDetail(p.name)),
      );
      setPokemonList(details);
      setFiltered(details);
      setLoading(false);
    };
    loadPokemon();
  }, []);

  // Apply all filters
  const applyFilters = (
    search: string,
    type: string | null,
    gen: number | null,
  ) => {
    let result = [...pokemonList];

    // Search filter
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Type filter
    if (type) {
      result = result.filter((p) =>
        p.types.some((t: any) => t.type.name === type),
      );
    }

    // Generation filter
    if (gen !== null && generations[gen]) {
      const [min, max] = generations[gen].range;
      result = result.filter((p) => p.id >= min && p.id <= max);
    }

    setFiltered(result);
  };

  const handleSearch = (text: string) => {
    setSearchText(text);
    applyFilters(text, selectedType, selectedGen);
  };

  const filterByType = (type: string) => {
    const newType = selectedType === type ? null : type;
    setSelectedType(newType);
    applyFilters(searchText, newType, selectedGen);
  };

  const filterByGeneration = (genIndex: number) => {
    const newGen = selectedGen === genIndex ? null : genIndex;
    setSelectedGen(newGen);
    applyFilters(searchText, selectedType, newGen);
  };

  const clearAllFilters = () => {
    setSelectedType(null);
    setSelectedGen(null);
    setSearchText("");
    setFiltered(pokemonList);
  };

  if (loading) return <LoadingScreen />;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pokédex</Text>
        <Text style={styles.headerSubtitle}>
          {filtered.length} Pokémon found
        </Text>
      </View>

      {/* Search */}
      <SearchBar onSearch={handleSearch} value={searchText} />

      {/* Filters Section */}
      <View style={styles.filtersSection}>
        {/* Generation Filters */}
        <View style={styles.filterGroup}>
          <Text style={styles.filterLabel}>Generation</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScroll}
          >
            {generations.map((gen, index) => (
              <TouchableOpacity
                key={gen.name}
                style={[
                  styles.genButton,
                  selectedGen === index && styles.genButtonActive,
                ]}
                onPress={() => filterByGeneration(index)}
              >
                <Text
                  style={[
                    styles.genButtonText,
                    selectedGen === index && styles.genButtonTextActive,
                  ]}
                >
                  {gen.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Type Filters */}
        <View style={styles.filterGroup}>
          <Text style={styles.filterLabel}>Type</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScroll}
          >
            {Object.keys(typeColors).map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.typeButton,
                  {
                    backgroundColor:
                      selectedType === type ? typeColors[type] : "#f5f5f5",
                    borderWidth: selectedType === type ? 0 : 1,
                    borderColor: "#e0e0e0",
                  },
                ]}
                onPress={() => filterByType(type)}
              >
                <Text
                  style={[
                    styles.typeButtonText,
                    { color: selectedType === type ? "#fff" : "#666" },
                  ]}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Clear Filters */}
        {(selectedType || selectedGen !== null || searchText) && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearAllFilters}
          >
            <Text style={styles.clearButtonText}>✕ Clear All Filters</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Pokémon Grid */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.cardContainer,
              {
                width: screenWidth / numColumns - 20,
              },
            ]}
            onPress={() => navigation.navigate("Details", { pokemon: item })}
            activeOpacity={0.7}
          >
            <PokemonCard pokemon={item} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No Pokémon found</Text>
            <Text style={styles.emptySubtext}>
              Try adjusting your filters or search
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1a1a1a",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
    fontWeight: "500",
  },
  filtersSection: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  filterGroup: {
    marginVertical: 8,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333",
    marginHorizontal: 16,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  filterScroll: {
    paddingHorizontal: 16,
  },
  genButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  genButtonActive: {
    backgroundColor: "#ef5350",
    borderColor: "#ef5350",
  },
  genButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
  },
  genButtonTextActive: {
    color: "#fff",
  },
  typeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  typeButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
  clearButton: {
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 8,
    marginBottom: 4,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#ef5350",
  },
  gridContainer: {
    padding: 12,
  },
  cardContainer: {
    margin: 6,
    borderRadius: 16,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
  },
});
