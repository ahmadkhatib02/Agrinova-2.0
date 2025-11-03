import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // hide the dark header
        tabBarStyle: { backgroundColor: "#ffffff" },
        sceneStyle: { backgroundColor: "#F7FAFC" }, // light page bg
      }}
    />
  );
}
