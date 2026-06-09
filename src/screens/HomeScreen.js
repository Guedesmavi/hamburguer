import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import fundo from "../../assets/hamburger.png";
import { products } from "../Data/Products";

export default function HomeScreen({ navigation }) {
  return (
  <ImageBackground
  source={fundo}
  style={styles.container}
>
      <View style={styles.header}>
        <Text style={styles.logo}>
          MAVI'S BURGERS
        </Text>

        <TouchableOpacity
          style={styles.carrinho}
          onPress={() =>
            navigation.navigate("Carrinho")
          }
        >
          <Text style={styles.carrinhoTxt}>
            CARRINHO
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {products.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() =>
              navigation.navigate("Menu", {
                categoria: item.categoria,
                titulo: item.nome,
              })
            }
          >
           <Image
           source={item.imagem}
           style={styles.img}
         />

            <Text style={styles.nome}>
              {item.nome}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    backgroundColor: "#000",
    height: 70,
    paddingHorizontal: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    color: "#fff",
    fontWeight: "bold",
  },

  carrinho: {
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
  },

  carrinhoTxt: {
    fontWeight: "bold",
    fontSize: 11,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    marginTop: 20,
  },

  card: {
    width: "42%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 8,
    marginBottom: 20,
  },

  img: {
    width: "100%",
    height: 100,
    borderRadius: 10,
  },

  nome: {
    textAlign: "center",
    fontWeight: "bold",
    marginTop: 10,
    fontSize: 12,
  },
});