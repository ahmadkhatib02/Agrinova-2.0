import type { NavigationProp } from "@react-navigation/native";

export type RootStackParamList = {
  Home: undefined;
  Plants: undefined;
  PlantDetail: { plantId: string };
  Welcome: undefined;
  // Add all your routes here
};

export type RootNavigationProp = NavigationProp<RootStackParamList>;
