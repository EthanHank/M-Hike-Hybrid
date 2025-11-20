import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import HomeScreen from "../screens/HomeScreen";
import AddHikeScreen from "../screens/AddHikeScreen";
import HikeListScreen from "../screens/HikeListScreen";
import HikeDetailsScreen from "../screens/HikeDetailsScreen";
import EditHikeScreen from "../screens/EditHikeScreen";

// This file defines the navigation structure of the app using React Navigation.

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// A stack navigator for screens related to managing hikes (list, add, edit, details).
const HikesStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Hike List"
      component={HikeListScreen}
      options={{
        headerShown: true,
      }}
    />
    <Stack.Screen name="Add Hike" component={AddHikeScreen} />
    <Stack.Screen
      name="EditHike"
      component={EditHikeScreen}
      options={{ title: "Edit Hike" }}
    />
    <Stack.Screen
      name="HikeDetails"
      component={HikeDetailsScreen}
      options={{ title: "Hike Details" }}
    />
  </Stack.Navigator>
);

// The main app navigator, a bottom tab navigator containing the Home screen and the Hikes stack.
const AppNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color }) => {
        let iconName;
        if (route.name === "Home") iconName = focused ? "home" : "home-outline";
        else if (route.name === "Hikes")
          iconName = focused ? "walk" : "walk-outline";
        return <Ionicons name={iconName} size={28} color={color} />;
      },
      tabBarActiveTintColor: "#3498db",
      tabBarInactiveTintColor: "gray",
      tabBarStyle: {
        height: 90,
        borderTopColor: "#ccc",
        paddingTop: 10,
        paddingBottom: 20,
      },
    })}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{ headerShown: true }}
    />
    <Tab.Screen
      name="Hikes"
      component={HikesStack}
      options={{ headerShown: false }}
    />
  </Tab.Navigator>
);

export default AppNavigator;
