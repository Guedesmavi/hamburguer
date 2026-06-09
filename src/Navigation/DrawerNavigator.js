import { createDrawerNavigator } from "@react-navigation/drawer";
import Ionicons from "@expo/vector-icons/Ionicons";

import TabNavigator from "./TabNavigator";
import EnderecoScreen from "../screens/EnderecoScreen";
import ConfiguracaoScreen from "../screens/ConfiguracaoScreen";
import PagamentoScreen from "../screens/PagamentoScreen";
import SuporteScreen from "../screens/SuporteScreen";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#000",
        },

        headerTintColor: "#fff",

        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 14,
        },

        drawerStyle: {
          backgroundColor: "#1d1b20",
          width: 260,
        },

        drawerLabelStyle: {
          color: "#fff",
          fontSize: 15,
          marginLeft: -15,
        },

        drawerActiveBackgroundColor: "#fff",

        drawerActiveTintColor: "#000",

        drawerInactiveTintColor: "#fff",
      }}
    >
      <Drawer.Screen
        name="Home"
        component={TabNavigator}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="home"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Drawer.Screen
        name="Meus Endereços"
        component={EnderecoScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="location"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Drawer.Screen
        name="Configurações"
        component={ConfiguracaoScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="settings"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Drawer.Screen
        name="Formas de Pagamento"
        component={PagamentoScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="card"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Drawer.Screen
        name="Suporte"
        component={SuporteScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="call"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}