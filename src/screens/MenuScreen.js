import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";

const menu = [
  {
    id: "1",
    nome: "Mavi Burger",
    preco: "R$ 29,90",
  },
  {
    id: "2",
    nome: "Bacon Burger",
    preco: "R$ 34,90",
  },
  {
    id: "3",
    nome: "Cheddar Burger",
    preco: "R$ 32,90",
  },
];

export default function MenuScreen({ route }) {
  const { titulo } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {titulo}
      </Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>
              {item.nome}
            </Text>

            <Text style={styles.preco}>
              {item.preco}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1d1b20",
    padding: 15,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  nome: {
    fontWeight: "bold",
  },

  preco: {
    marginTop: 5,
  },
});