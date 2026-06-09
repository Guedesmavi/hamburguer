import { View, Text, Image, StyleSheet } from "react-native";

export default function CardProducts({ item }) {
  return (
    <View style={styles.card}>
      <Image source={item.imagem}
       style={styles.img} />
      <Text style={styles.nome}>{item.nome}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    width: 160,
    margin: 10,
    borderRadius: 10,
    padding: 10,
  },

  img: {
    width: "100%",
    height: 100,
    borderRadius: 10,
  },

  nome: {
    textAlign: "center",
    marginTop: 10,
    fontWeight: "bold",
  },
});