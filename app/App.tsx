import ComparisonScreen from "@/src/api/api/screens/ComparisonScreen";
import FavoritesScreen from "@/src/api/api/screens/FavoritesScreen";
import HomeScreen from "@/src/api/api/screens/HomeScreen";
import LoginScreen from "@/src/api/api/screens/LoginScreen";
import PokemonDetailScreen from "@/src/api/api/screens/PokemonDetailScreen";
import { FavoritesProvider } from "@/src/context/FavoritesContext";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Details" component={PokemonDetailScreen} />
          <Stack.Screen name="Favorites" component={FavoritesScreen} />
          <Stack.Screen name="Compare" component={ComparisonScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}
