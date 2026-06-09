import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from "react-native";

export default function PesquisarScreen() {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="PESQUISAR"
        placeholderTextColor="#000"
        style={styles.input}
      />

      <View style={styles.resultado}>
        <Text style={styles.title}>
          Nenhum item encontrado
        </Text>

        <Text style={styles.text}>
          Pesquise por itens de acordo
        </Text>

        <Text style={styles.text}>
          com a categoria desejada
        </Text>

        <Text style={styles.text}>
          ou pelo nome.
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
    paddingTop:20,
  },

  input:{
    width:"90%",
    backgroundColor:"#fff",
    borderRadius:20,
    paddingHorizontal:15,
    height:40,
  },

  resultado:{
    width:"90%",
    height:250,
    backgroundColor:"#5a5a5a",
    marginTop:20,
    justifyContent:"center",
    alignItems:"center",
  },

  title:{
    color:"#fff",
    fontWeight:"bold",
    marginBottom:15,
  },

  text:{
    color:"#fff",
  }
});