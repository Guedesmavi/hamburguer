import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri:"https://cdn-icons-png.flaticon.com/512/149/149071.png"
        }}
        style={styles.avatar}
      />

      <Text style={styles.nome}>
        NOME: Maria Vitória Guedes
      </Text>

      <Text style={styles.info}>
        País: Brasil
      </Text>

      <Text style={styles.info}>
        Endereço de entrega:
      </Text>

      <Text style={styles.info}>
        Rua Antônio Bonin 80
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#1d1b20",
    alignItems:"center",
    paddingTop:40,
  },

  avatar:{
    width:150,
    height:150,
    marginBottom:20,
  },

  nome:{
    color:"#fff",
    fontWeight:"bold",
    marginBottom:10,
  },

  info:{
    color:"#fff",
    marginBottom:5,
  }
});