import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  stats: any[];
  primaryColor?: string;
}

const MAX_STAT = 255; // Max base stat in Pokémon

// Stat name abbreviations for cleaner display
const statNames: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SP.ATK",
  "special-defense": "SP.DEF",
  speed: "SPD",
};

const StatsBar: React.FC<Props> = ({ stats, primaryColor = "#ef5350" }) => {
  // Calculate total stats
  const totalStats = stats.reduce((sum, s) => sum + s.base_stat, 0);

  return (
    <View style={styles.container}>
      {stats.map((s) => {
        const statPercent = Math.min((s.base_stat / MAX_STAT) * 100, 100);
        const statName = statNames[s.stat.name] || s.stat.name.toUpperCase();

        // Determine bar color based on stat value
        let barColor = primaryColor;
        if (s.base_stat < 50) {
          barColor = "#ef5350"; // Red for weak
        } else if (s.base_stat < 80) {
          barColor = "#ff9800"; // Orange for medium
        } else if (s.base_stat < 100) {
          barColor = "#66bb6a"; // Green for good
        } else {
          barColor = "#42a5f5"; // Blue for excellent
        }

        return (
          <View key={s.stat.name} style={styles.statRow}>
            <Text style={styles.label}>{statName}</Text>
            <View style={styles.barContainer}>
              <View style={styles.barBackground}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: `${statPercent}%`,
                      backgroundColor: barColor,
                    },
                  ]}
                />
              </View>
              <Text style={styles.value}>{s.base_stat}</Text>
            </View>
          </View>
        );
      })}

      {/* Total Stats */}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>TOTAL</Text>
        <Text style={styles.totalValue}>{totalStats}</Text>
      </View>
    </View>
  );
};

export default StatsBar;

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    width: 80,
    fontSize: 12,
    fontWeight: "700",
    color: "#666",
    letterSpacing: 0.3,
  },
  barContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  barBackground: {
    flex: 1,
    height: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 4,
    overflow: "hidden",
  },
  barFill: {
    height: 8,
    borderRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  value: {
    width: 36,
    fontWeight: "700",
    fontSize: 14,
    color: "#1a1a1a",
    textAlign: "right",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#666",
    letterSpacing: 0.5,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1a1a1a",
  },
});
