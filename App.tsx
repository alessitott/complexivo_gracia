import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import LoginScreen from "./src/screens/LoginScreen";
import TestCataloScreen from "./src/screens/TestCatalogScreen";
import OrderEventScreen from "./src/screens/OrderEventScreen";

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  CatalogTests: undefined;
  EventOrders: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Menú" }} />
        <Stack.Screen name="CatalogTests" component={TestCataloScreen} options={{ title: "Catolo tests" }} />
        <Stack.Screen name="EventOrders" component={OrderEventScreen} options={{ title: "order events" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}