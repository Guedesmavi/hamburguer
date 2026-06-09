import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function EnderecoScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.text}>
          Rua Avenida Benedito Storani 300
        </Text>

        <Text style={styles.text}>
          Cidade: Vinhedo
        </Text>

        <Text style={styles.text}>
          Estado: São Paulo
        </Text>

        <Text style={styles.text}>
          País: Brasil
        </Text>

        <View style={styles.mapa}>
          <Text>MAPA</Text>
        </View>

        <Text style={styles.local}>
          Localização Exata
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

  box:{
    width:"90%",
    backgroundColor:"#5a5a5a",
    padding:15,
  },

  text:{
    color:"#fff",
    marginBottom:5,
  },

  mapa:{
    height:180,
    backgroundColor:"#d9d9d9",
    justifyContent:"center",
    alignItems:"center",
    marginTop:10,
  },

  local:{
    color:"#fff",
    marginTop:10,
  }
});