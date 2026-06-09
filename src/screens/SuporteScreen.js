import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function SuporteScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>
          SUPORTE
        </Text>

        <Text style={styles.text}>
          Telefone:
        </Text>

        <Text style={styles.text}>
          (19) 99999-9999
        </Text>

        <Text style={styles.text}>
          Instagram:
        </Text>

        <Text style={styles.text}>
          @mavisburgers
        </Text>

        <Text style={styles.text}>
          atendimento@mavis.com.br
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

  titulo:{
    fontSize:20,
    fontWeight:"bold",
    marginBottom:20,
  },

  text:{
    fontSize:16,
    marginBottom:10,
  }
});