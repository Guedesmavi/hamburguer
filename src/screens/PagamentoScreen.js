import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function PagamentoScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.item}>
          PIX
        </Text>

        <Text style={styles.item}>
          Cartão de Crédito
        </Text>

        <Text style={styles.item}>
          Cartão de Débito
        </Text>

        <Text style={styles.item}>
          Dinheiro
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#1d1b20",
    alignItems:"center",
    paddingTop:30,
  },

  card:{
    width:"90%",
    backgroundColor:"#fff",
    borderRadius:10,
    padding:20,
  },

  item:{
    fontSize:18,
    marginBottom:20,
    fontWeight:"bold",
  }
});