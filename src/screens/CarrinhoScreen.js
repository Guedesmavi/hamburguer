import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function CarrinhoScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.title}>
          CARRINHO (0)
        </Text>

        <Text>
          VOLTAR
        </Text>
      </View>

      <View style={styles.box}>
        <Text>
          CARRINHO VAZIO
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1d1b20",
    padding: 15,
  },

  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  title: {
    color: "#fff",
    fontWeight: "bold",
  },

  box: {
    backgroundColor: "#fff",
    height: 250,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});