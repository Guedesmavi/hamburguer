import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
} from "react-native";

export default function EntradaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.loginText}>LOGIN</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>MAVI'S BURGERS,</Text>

        <Text style={styles.title}>A MELHOR</Text>

        <Text style={styles.title}>HAMBURGUERIA DE</Text>

        <Text style={styles.title}>VINHEDO E REGIÃO</Text>
      </View>

      <Image
       source={require("../../assets/hamburger.png")}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  loginButton: {
    alignSelf: "flex-end",
    marginBottom: 50,
  },

  loginText: {
    color: "#fff",
    fontSize: 22,
  },

  content: {
    flex: 1,
    justifyContent: "center",
  },

  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textTransform: "uppercase",
  },

  image: {
    width: "100%",
    height: 220,
    marginBottom: 40,
  },
});