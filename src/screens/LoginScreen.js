import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from "react-native";

export default function LoginScreen({ navigation }) {
  return (
    <ImageBackground
      source={{
        uri: "https://img.freepik.com/fotos-premium/alface-fresca-tomates-maduros-queijo-derretido-e-carne-suculenta-sao-artisticamente-espalhados-contra-um-fundo-preto-ousado_262708-71381.jpg"
      }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.logo}>MAVI'S BURGERS</Text>

        <View style={styles.card}>
          <Text style={styles.titulo}>LOGIN</Text>

          <Text style={styles.label}>EMAIL</Text>
          <TextInput
            placeholder="Seu email aqui"
            placeholderTextColor="#ccc"
            style={styles.input}
          />

          <Text style={styles.label}>SENHA</Text>
          <TextInput
            placeholder="Sua senha aqui"
            placeholderTextColor="#ccc"
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate("Principal")}
          >
            <Text style={styles.botaoTexto}>ENVIAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
  },

  titulo: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  label: {
    fontSize: 10,
    marginBottom: 5,
  },

  input: {
    backgroundColor: "#1d1b20",
    color: "#fff",
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 45,
    marginBottom: 15,
  },

  botao: {
    backgroundColor: "#4169E1",
    height: 45,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
});