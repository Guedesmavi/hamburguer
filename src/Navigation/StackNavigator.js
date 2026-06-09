import { createNativeStackNavigator } from "@react-navigation/native-stack";

import EntradaScreen from "../screens/EntradaScreen";
import LoginScreen from "../screens/LoginScreen";
import DrawerNavigator from "./DrawerNavigator";
import MenuScreen from "../screens/MenuScreen";
import CarrinhoScreen from "../screens/CarrinhoScreen";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Entrada"
        component={EntradaScreen}
      />

      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Principal"
        component={DrawerNavigator}
      />

      <Stack.Screen
        name="Menu"
        component={MenuScreen}
      />

      <Stack.Screen
        name="Carrinho"
        component={CarrinhoScreen}
      />
    </Stack.Navigator>
  );
}