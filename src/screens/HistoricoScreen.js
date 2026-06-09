import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function HistoricoScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>
          Não há histórico de compras!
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
    height:250,
    backgroundColor:"#5a5a5a",
    justifyContent:"center",
    alignItems:"center",
  },

  title:{
    color:"#fff",
    fontWeight:"bold",
  }
});